import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:e_city_hospital/auth_service.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';

void main() {
  test('patient sign-up sends the phone and name to the sign-up API', () async {
    http.Request? captured;
    final service = AuthService(
      baseUrl: 'https://auth.example.test/',
      client: MockClient((request) async {
        captured = request;
        return http.Response(
          jsonEncode({'challengeId': 'challenge-1'}),
          202,
          headers: {'content-type': 'application/json'},
        );
      }),
    );

    final challengeId = await service.requestOtp(
      phone: '9876543210',
      fullName: 'Sample Patient',
    );

    expect(challengeId, 'challenge-1');
    expect(captured?.url.path, '/api/auth/patient/signup/request-otp');
    expect(jsonDecode(captured!.body), {
      'phone': '9876543210',
      'fullName': 'Sample Patient',
    });
  });

  test('patient sign-in calls the login endpoint without a password', () async {
    http.Request? captured;
    final service = AuthService(
      baseUrl: 'https://auth.example.test',
      client: MockClient((request) async {
        captured = request;
        return http.Response(
          jsonEncode({'challengeId': 'challenge-2'}),
          202,
          headers: {'content-type': 'application/json'},
        );
      }),
    );

    await service.requestOtp(phone: '9876543210');

    expect(captured?.url.path, '/api/auth/patient/login/request-otp');
    expect(jsonDecode(captured!.body), {'phone': '9876543210'});
  });

  test('authentication cannot be used without a configured API URL', () async {
    final service = AuthService(baseUrl: '');

    expect(service.isConfigured, isFalse);
    await expectLater(
      service.requestOtp(phone: '9876543210'),
      throwsA(isA<AuthException>()),
    );
  });
}
