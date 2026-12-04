import 'dart:async';
import 'dart:convert';

import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter/services.dart';
import 'package:http/http.dart' as http;

class AuthUser {
  const AuthUser({
    required this.id,
    required this.phone,
    required this.fullName,
    required this.role,
    this.isDemo = false,
  });

  final String id;
  final String phone;
  final String fullName;
  final String role;
  final bool isDemo;

  bool get isStaff => role == 'staff';

  factory AuthUser.fromJson(Map<String, dynamic> json) {
    final role = json['role'];
    if (role != 'patient' && role != 'staff') {
      throw const AuthException('The account role could not be verified.');
    }

    return AuthUser(
      id: _requiredString(json, 'id'),
      phone: _requiredString(json, 'phone'),
      fullName: _requiredString(json, 'fullName'),
      role: role as String,
    );
  }
}

abstract interface class AuthRepository {
  bool get isConfigured;

  Future<AuthUser?> restoreSession();

  Future<String> requestOtp({required String phone, String? fullName});

  Future<AuthUser> verifyOtp({
    required String challengeId,
    required String otp,
  });

  Future<void> signOut();
}

class AuthException implements Exception {
  const AuthException(this.message);

  final String message;

  @override
  String toString() => message;
}

class AuthService implements AuthRepository {
  AuthService({
    required String baseUrl,
    http.Client? client,
    FlutterSecureStorage? storage,
  }) : _baseUrl = baseUrl.trim().replaceFirst(RegExp(r'/+$'), ''),
       _client = client ?? http.Client(),
       _storage = storage ?? const FlutterSecureStorage();

  static const _tokenKey = 'ecity_auth_access_token';

  final String _baseUrl;
  final http.Client _client;
  final FlutterSecureStorage _storage;
  String? _accessToken;

  @override
  bool get isConfigured {
    final uri = Uri.tryParse(_baseUrl);
    if (uri == null || uri.host.isEmpty) return false;
    return uri.scheme == 'https' ||
        (uri.scheme == 'http' &&
            (uri.host == 'localhost' || uri.host == '127.0.0.1'));
  }

  @override
  Future<AuthUser?> restoreSession() async {
    try {
      _accessToken = await _storage.read(key: _tokenKey);
    } on PlatformException {
      throw const AuthException(
        'Secure sign-in storage is unavailable on this device.',
      );
    }
    if (_accessToken == null) return null;

    _ensureConfigured();
    final response = await _send('GET', '/api/auth/me', authenticated: true);
    if (response.statusCode == 401) {
      await _clearToken();
      return null;
    }
    _checkResponse(response);
    return AuthUser.fromJson(_asObject(_object(response.body)['user']));
  }

  @override
  Future<String> requestOtp({required String phone, String? fullName}) async {
    _ensureConfigured();
    final isSignup = fullName != null;
    final response = await _send(
      'POST',
      isSignup
          ? '/api/auth/patient/signup/request-otp'
          : '/api/auth/patient/login/request-otp',
      body: {'phone': phone, if (isSignup) 'fullName': fullName},
    );
    _checkResponse(response);
    return _requiredString(_object(response.body), 'challengeId');
  }

  @override
  Future<AuthUser> verifyOtp({
    required String challengeId,
    required String otp,
  }) async {
    _ensureConfigured();
    final response = await _send(
      'POST',
      '/api/auth/otp/verify',
      body: {'challengeId': challengeId, 'otp': otp},
    );
    _checkResponse(response);
    final payload = _object(response.body);
    final token = _requiredString(payload, 'accessToken');
    final user = AuthUser.fromJson(_asObject(payload['user']));
    try {
      await _storage.write(key: _tokenKey, value: token);
    } on PlatformException {
      throw const AuthException(
        'Could not securely save your session on this device.',
      );
    }
    _accessToken = token;
    return user;
  }

  @override
  Future<void> signOut() async {
    try {
      if (_accessToken != null && isConfigured) {
        final response = await _send(
          'POST',
          '/api/auth/logout',
          authenticated: true,
        );
        if (response.statusCode != 204) _checkResponse(response);
      }
    } finally {
      await _clearToken();
    }
  }

  void _ensureConfigured() {
    if (!isConfigured) {
      throw const AuthException(
        'Secure sign-in is not connected. Configure the E-City authentication API for this app.',
      );
    }
  }

  Future<http.Response> _send(
    String method,
    String path, {
    Map<String, Object?>? body,
    bool authenticated = false,
  }) async {
    final uri = Uri.parse('$_baseUrl$path');
    final headers = <String, String>{'Accept': 'application/json'};
    if (body != null) headers['Content-Type'] = 'application/json';
    if (authenticated && _accessToken != null) {
      headers['Authorization'] = 'Bearer $_accessToken';
    }

    try {
      final response = switch (method) {
        'GET' =>
          await _client
              .get(uri, headers: headers)
              .timeout(const Duration(seconds: 20)),
        'POST' =>
          await _client
              .post(uri, headers: headers, body: jsonEncode(body ?? {}))
              .timeout(const Duration(seconds: 20)),
        _ => throw const AuthException('Unsupported authentication request.'),
      };
      return response;
    } on AuthException {
      rethrow;
    } on TimeoutException {
      throw const AuthException(
        'The E-City sign-in service took too long to respond. Please try again.',
      );
    } on http.ClientException {
      throw const AuthException(
        'Could not reach the E-City sign-in service. Check your connection and try again.',
      );
    }
  }

  void _checkResponse(http.Response response) {
    if (response.statusCode >= 200 && response.statusCode < 300) return;

    try {
      final error = _asObject(_object(response.body)['error']);
      final message = error['message'];
      if (message is String && message.isNotEmpty) {
        throw AuthException(message);
      }
    } on AuthException {
      rethrow;
    } on FormatException {
      // Use the generic service error below for malformed error payloads.
    }
    throw const AuthException(
      'Sign-in could not be completed. Please try again.',
    );
  }

  Future<void> _clearToken() async {
    _accessToken = null;
    try {
      await _storage.delete(key: _tokenKey);
    } on PlatformException {
      throw const AuthException(
        'Could not clear the secure session on this device.',
      );
    }
  }
}

Map<String, dynamic> _object(String responseBody) {
  dynamic decoded;
  try {
    decoded = jsonDecode(responseBody);
  } on FormatException {
    throw const AuthException(
      'The sign-in service returned an invalid response.',
    );
  }
  if (decoded is Map<String, dynamic>) return decoded;
  throw const AuthException(
    'The sign-in service returned an invalid response.',
  );
}

Map<String, dynamic> _asObject(dynamic value) {
  if (value is Map<String, dynamic>) return value;
  throw const AuthException(
    'The sign-in service returned an invalid response.',
  );
}

String _requiredString(Map<String, dynamic> json, String key) {
  final value = json[key];
  if (value is String && value.isNotEmpty) return value;
  throw const AuthException(
    'The sign-in service returned an invalid response.',
  );
}
