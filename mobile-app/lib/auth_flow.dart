import 'package:material_ui/material_ui.dart';

import 'auth_service.dart';

const _authNavy = Color(0xFF1A2670);
const _authMuted = Color(0xFF68788A);

class AuthGate extends StatefulWidget {
  const AuthGate({
    required this.repository,
    required this.patientHomeBuilder,
    this.showDemoAccess = false,
    super.key,
  });

  final AuthRepository repository;
  final Widget Function(AuthUser user, VoidCallback onSignOut)
  patientHomeBuilder;
  final bool showDemoAccess;

  @override
  State<AuthGate> createState() => _AuthGateState();
}

class _AuthGateState extends State<AuthGate> {
  AuthUser? _user;
  String? _error;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _restoreSession();
  }

  Future<void> _restoreSession() async {
    try {
      _user = await widget.repository.restoreSession();
      _error = null;
    } on AuthException catch (error) {
      _error = error.message;
    }
    if (mounted) setState(() => _loading = false);
  }

  Future<String> _requestOtp({required String phone, String? fullName}) {
    return widget.repository.requestOtp(phone: phone, fullName: fullName);
  }

  Future<void> _acceptOtp({
    required String challengeId,
    required String otp,
  }) async {
    final user = await widget.repository.verifyOtp(
      challengeId: challengeId,
      otp: otp,
    );
    if (mounted) setState(() => _user = user);
  }

  Future<void> _signOut() async {
    if (_user?.isDemo ?? false) {
      if (mounted) setState(() => _user = null);
      return;
    }

    String? error;
    try {
      await widget.repository.signOut();
    } on AuthException catch (exception) {
      error = exception.message;
    }
    if (!mounted) return;
    setState(() {
      _user = null;
      _error = error;
    });
  }

  void _enterDemo() {
    setState(
      () => _user = const AuthUser(
        id: 'local-demo-patient',
        phone: 'Demo account',
        fullName: 'Demo Patient',
        role: 'patient',
        isDemo: true,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    final user = _user;
    if (user != null) {
      if (user.isStaff) {
        return StaffAccessPage(user: user, onSignOut: _signOut);
      }
      return widget.patientHomeBuilder(user, _signOut);
    }

    return AuthScreen(
      isConfigured: widget.repository.isConfigured,
      initialMessage: _error,
      onRequestOtp: _requestOtp,
      onVerifyOtp: _acceptOtp,
      showDemoAccess: widget.showDemoAccess,
      onExploreDemo: _enterDemo,
    );
  }
}

class AuthScreen extends StatefulWidget {
  const AuthScreen({
    required this.isConfigured,
    required this.onRequestOtp,
    required this.onVerifyOtp,
    required this.showDemoAccess,
    required this.onExploreDemo,
    this.initialMessage,
    super.key,
  });

  final bool isConfigured;
  final String? initialMessage;
  final Future<String> Function({required String phone, String? fullName})
  onRequestOtp;
  final Future<void> Function({
    required String challengeId,
    required String otp,
  })
  onVerifyOtp;
  final bool showDemoAccess;
  final VoidCallback onExploreDemo;

  @override
  State<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends State<AuthScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _phoneController = TextEditingController();
  final _otpController = TextEditingController();
  bool _isSignup = false;
  bool _busy = false;
  String? _challengeId;
  String? _error;

  @override
  void initState() {
    super.initState();
    _error = widget.initialMessage;
  }

  @override
  void dispose() {
    _nameController.dispose();
    _phoneController.dispose();
    _otpController.dispose();
    super.dispose();
  }

  Future<void> _sendOtp() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      final phone = _phoneController.text.replaceAll(RegExp(r'\D'), '');
      final challengeId = await widget.onRequestOtp(
        phone: phone,
        fullName: _isSignup ? _nameController.text.trim() : null,
      );
      if (!mounted) return;
      setState(() => _challengeId = challengeId);
    } on AuthException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _verifyOtp() async {
    final otp = _otpController.text.trim();
    if (!RegExp(r'^\d{6}$').hasMatch(otp)) {
      setState(() => _error = 'Enter the 6-digit OTP sent to your mobile.');
      return;
    }
    final challengeId = _challengeId;
    if (challengeId == null) return;

    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      await widget.onVerifyOtp(challengeId: challengeId, otp: otp);
    } on AuthException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final isVerifying = _challengeId != null;

    return Scaffold(
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 440),
              child: Card(
                child: Padding(
                  padding: const EdgeInsets.all(24),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Center(
                        child: Image.asset(
                          'assets/images/ecity-hospital-logo.png',
                          width: 68,
                          height: 68,
                          semanticLabel: 'E-City Hospitals logo',
                        ),
                      ),
                      const SizedBox(height: 16),
                      Text(
                        isVerifying
                            ? 'Verify your mobile'
                            : _isSignup
                            ? 'Create your account'
                            : 'Welcome back',
                        textAlign: TextAlign.center,
                        style: Theme.of(context).textTheme.headlineSmall
                            ?.copyWith(
                              color: _authNavy,
                              fontWeight: FontWeight.w800,
                            ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        isVerifying
                            ? 'Enter the OTP sent to +91 ${_phoneController.text}'
                            : 'Secure access to E-City Hospitals patient services.',
                        textAlign: TextAlign.center,
                        style: const TextStyle(color: _authMuted, height: 1.4),
                      ),
                      const SizedBox(height: 24),
                      if (!widget.isConfigured)
                        const _AuthNotice(
                          message: 'Sign-in is unavailable until the E-City authentication API is configured for this app.',
                        ),
                      if (_error != null) ...[
                        const SizedBox(height: 12),
                        _AuthNotice(message: _error!, isError: true),
                      ],
                      const SizedBox(height: 16),
                      if (isVerifying) _buildOtpForm() else _buildPhoneForm(),
                      if (!isVerifying) ...[
                        const SizedBox(height: 16),
                        TextButton(
                          onPressed: _busy
                              ? null
                              : () => setState(() {
                                  _isSignup = !_isSignup;
                                  _error = null;
                                }),
                          child: Text(
                            _isSignup
                                ? 'Already have an account? Sign in'
                                : 'New to E-City? Create account',
                          ),
                        ),
                      ],
                      if (widget.showDemoAccess && !isVerifying) ...[
                        const Divider(height: 28),
                        OutlinedButton.icon(
                          onPressed: _busy ? null : widget.onExploreDemo,
                          icon: const Icon(Icons.visibility_outlined),
                          label: const Text('Explore client demo'),
                        ),
                        const SizedBox(height: 8),
                        const Text(
                          'Fictional sample account only. Demo mode cannot access patient or staff systems.',
                          textAlign: TextAlign.center,
                          style: TextStyle(color: _authMuted, fontSize: 11),
                        ),
                      ],
                      const SizedBox(height: 8),
                      const Text(
                        'By continuing, you agree to E-City Hospitals verifying your mobile number.',
                        textAlign: TextAlign.center,
                        style: TextStyle(color: _authMuted, fontSize: 11),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildPhoneForm() {
    return Form(
      key: _formKey,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (_isSignup) ...[
            TextFormField(
              key: const ValueKey('signup-name'),
              controller: _nameController,
              textCapitalization: TextCapitalization.words,
              autofillHints: const [AutofillHints.name],
              decoration: const InputDecoration(
                labelText: 'Full name',
                prefixIcon: Icon(Icons.person_outline),
              ),
              validator: (value) => (value?.trim().length ?? 0) < 2
                  ? 'Enter your full name'
                  : null,
            ),
            const SizedBox(height: 14),
          ],
          TextFormField(
            key: const ValueKey('patient-phone'),
            controller: _phoneController,
            keyboardType: TextInputType.phone,
            autofillHints: const [AutofillHints.telephoneNumberNational],
            maxLength: 10,
            decoration: const InputDecoration(
              labelText: 'Mobile number',
              prefixText: '+91  ',
              prefixIcon: Icon(Icons.phone_outlined),
              counterText: '',
            ),
            validator: (value) =>
                RegExp(r'^[6-9]\d{9}$')
                    .hasMatch((value ?? '').replaceAll(RegExp(r'\D'), ''))
                ? null
                : 'Enter a valid 10-digit mobile number',
          ),
          const SizedBox(height: 20),
          FilledButton(
            onPressed: widget.isConfigured && !_busy ? _sendOtp : null,
            child: _busy
                ? const SizedBox(
                    width: 20,
                    height: 20,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : const Text('Continue with OTP'),
          ),
        ],
      ),
    );
  }

  Widget _buildOtpForm() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        TextField(
          key: const ValueKey('login-otp'),
          controller: _otpController,
          keyboardType: TextInputType.number,
          autofillHints: const [AutofillHints.oneTimeCode],
          maxLength: 6,
          textAlign: TextAlign.center,
          style: const TextStyle(
            color: _authNavy,
            fontSize: 24,
            letterSpacing: 8,
            fontWeight: FontWeight.w700,
          ),
          decoration: const InputDecoration(
            labelText: '6-digit OTP',
            counterText: '',
          ),
        ),
        const SizedBox(height: 20),
        FilledButton(
          onPressed: _busy ? null : _verifyOtp,
          child: _busy
              ? const SizedBox(
                  width: 20,
                  height: 20,
                  child: CircularProgressIndicator(strokeWidth: 2),
                )
              : const Text('Verify & continue'),
        ),
        TextButton(
          onPressed: _busy
              ? null
              : () => setState(() {
                  _challengeId = null;
                  _otpController.clear();
                  _error = null;
                }),
          child: const Text('Change mobile number'),
        ),
      ],
    );
  }
}

class _AuthNotice extends StatelessWidget {
  const _AuthNotice({required this.message, this.isError = false});

  final String message;
  final bool isError;

  @override
  Widget build(BuildContext context) {
    final color = isError ? const Color(0xFF9E2B31) : _authNavy;
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: isError ? const Color(0xFFFFEEEE) : const Color(0xFFEFF1FF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(message, style: TextStyle(color: color, height: 1.35)),
    );
  }
}

class StaffAccessPage extends StatelessWidget {
  const StaffAccessPage({
    required this.user,
    required this.onSignOut,
    super.key,
  });

  final AuthUser user;
  final VoidCallback onSignOut;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Center(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 460),
              child: Card(
                child: Padding(
                  padding: const EdgeInsets.all(28),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(
                        Icons.admin_panel_settings_outlined,
                        size: 56,
                        color: _authNavy,
                      ),
                      const SizedBox(height: 16),
                      Text(
                        'Staff access',
                        style: Theme.of(context).textTheme.headlineSmall
                            ?.copyWith(
                              color: _authNavy,
                              fontWeight: FontWeight.w800,
                            ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        'Signed in as ${user.fullName}',
                        textAlign: TextAlign.center,
                        style: const TextStyle(color: _authMuted),
                      ),
                      const SizedBox(height: 24),
                      const Text(
                        'Your staff role was verified by E-City Hospitals. Staff tools can be enabled here as they are connected to hospital systems.',
                        textAlign: TextAlign.center,
                        style: TextStyle(color: _authMuted, height: 1.4),
                      ),
                      const SizedBox(height: 24),
                      OutlinedButton.icon(
                        onPressed: onSignOut,
                        icon: const Icon(Icons.logout),
                        label: const Text('Sign out'),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
