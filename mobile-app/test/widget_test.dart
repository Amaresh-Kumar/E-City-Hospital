import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:e_city_hospital/auth_service.dart';
import 'package:e_city_hospital/main.dart';

void main() {
  testWidgets('Desktop home keeps service cards compact and centered', (
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(1680, 1100);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await _pumpHome(tester);

    final serviceCard = tester.getSize(
      find.byKey(const ValueKey('service-card-Video consult')),
    );
    expect(serviceCard.height, lessThanOrEqualTo(136));
    expect(serviceCard.width, lessThan(410));
  });

  testWidgets('Home uses E-City branding and real hospital facility photos', (
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await _pumpHome(tester);

    expect(find.text('Healing Hands Caring Hearts'), findsOneWidget);
    expect(
      find.image(const AssetImage('assets/images/hospital-hero.jpg')),
      findsOneWidget,
    );

    await tester.scrollUntilVisible(find.text('Care, close to home'), 250);
    expect(
      find.image(const AssetImage('assets/images/diagnostic-lab.jpg')),
      findsOneWidget,
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('Home shows the main E-City care services', (
    WidgetTester tester,
  ) async {
    await _pumpHome(tester);

    expect(find.text('E-City Hospitals'), findsOneWidget);
    expect(find.text('Care services'), findsOneWidget);
    expect(find.textContaining('Advanced care,'), findsOneWidget);
    await tester.scrollUntilVisible(find.text('Video consult'), 250);
    expect(find.text('Video consult'), findsOneWidget);
    await tester.scrollUntilVisible(find.text('Health packages'), 250);
    expect(find.text('Health packages'), findsOneWidget);
    expect(find.text('Home care'), findsOneWidget);
  });

  testWidgets('Doctor search opens a selectable booking flow', (
    WidgetTester tester,
  ) async {
    await _pumpHome(tester);

    await tester.tap(find.text('Book Appointment').first);
    await tester.pumpAndSettle();

    expect(find.text('Available doctors'), findsOneWidget);
    expect(find.text('Dr. Kavya Rao'), findsOneWidget);
    await tester.enterText(find.byType(TextField).first, 'paediatrics');
    await tester.pumpAndSettle();
    expect(find.text('Dr. Neha Iyer'), findsOneWidget);
    expect(find.text('Dr. Kavya Rao'), findsNothing);
  });

  testWidgets('Video consult opens appointments with video selected', (
    WidgetTester tester,
  ) async {
    await _pumpHome(tester);
    await tester.scrollUntilVisible(
      find.text('Video consult'),
      250,
      scrollable: find
          .descendant(
            of: find.byType(HomePage),
            matching: find.byType(Scrollable),
          )
          .first,
    );
    await tester.ensureVisible(find.text('Video consult'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Video consult'));
    await tester.pumpAndSettle();

    expect(
      tester
          .widget<ChoiceChip>(find.byKey(const ValueKey('visit-type-Video')))
          .selected,
      isTrue,
    );
  });

  testWidgets('Appointment preview can be selected and shown on Home', (
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(800, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await _pumpHome(tester);
    await tester.tap(
      find.descendant(
        of: find.byType(NavigationBar),
        matching: find.text('Appointments'),
      ),
    );
    await tester.pumpAndSettle();

    await tester.tap(find.text('Dr. Kavya Rao'));
    await tester.pumpAndSettle();
    expect(find.text('Choose a day'), findsOneWidget);
    await tester.tap(find.text('10:30 AM').first);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Continue to review'));
    await tester.pumpAndSettle();

    expect(find.text('Review your visit'), findsOneWidget);
    expect(
      find.text(
        'Prototype preview only. This will not book a real appointment.',
      ),
      findsOneWidget,
    );
    await tester.tap(find.text('Save appointment preview'));
    await tester.pumpAndSettle();
    expect(find.text('BOOKING PREVIEW'), findsOneWidget);

    await tester.tap(
      find.descendant(
        of: find.byType(NavigationBar),
        matching: find.text('Home'),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('BOOKING PREVIEW'), findsOneWidget);
    expect(find.text('Dr. Kavya Rao'), findsOneWidget);
  });

  testWidgets('Records filters show only the selected category', (
    WidgetTester tester,
  ) async {
    await _pumpHome(tester);
    await tester.tap(
      find.descendant(
        of: find.byType(NavigationBar),
        matching: find.text('Records'),
      ),
    );
    await tester.pumpAndSettle();

    expect(find.text('Complete blood count'), findsOneWidget);
    expect(find.text('Cardiology prescription'), findsOneWidget);
    await tester.tap(find.text('Prescriptions'));
    await tester.pumpAndSettle();

    expect(find.text('Cardiology prescription'), findsOneWidget);
    expect(find.text('Complete blood count'), findsNothing);
  });

  testWidgets('Bill demo clearly confirms that no payment was made', (
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(800, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await _pumpHome(tester);
    await tester.scrollUntilVisible(
      find.text('Pay bills'),
      250,
      scrollable: find
          .descendant(
            of: find.byType(HomePage),
            matching: find.byType(Scrollable),
          )
          .first,
    );
    await tester.tap(find.text('Pay bills'));
    await tester.pumpAndSettle();

    expect(find.text('Bills & payments'), findsOneWidget);
    await tester.tap(find.text('Try demo payment'));
    await tester.pumpAndSettle();
    expect(find.text('Demo complete — no charge made'), findsOneWidget);
  });

  testWidgets('Health package enquiry validates and shows a local preview', (
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(800, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await _pumpHome(tester);
    await tester.tap(find.text('Health packages'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Request information'));
    await tester.pumpAndSettle();
    expect(find.text('Enter a valid 10-digit mobile number'), findsOneWidget);

    await tester.enterText(find.byType(TextFormField).first, '9876543210');
    await tester.tap(find.text('Request information'));
    await tester.pumpAndSettle();
    expect(find.textContaining('enquiry preview is ready'), findsOneWidget);
  });

  testWidgets('Home care request validates required contact details', (
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(800, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await _pumpHome(tester);
    await tester.tap(find.text('Home care'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Review care request'));
    await tester.pumpAndSettle();
    expect(find.text('Enter your area or PIN code'), findsOneWidget);
    expect(find.text('Enter a valid 10-digit mobile number'), findsOneWidget);

    await tester.enterText(find.byType(TextFormField).first, 'Electronic City');
    await tester.enterText(find.byType(TextFormField).last, '9876543210');
    await tester.tap(find.text('Review care request'));
    await tester.pumpAndSettle();
    expect(
      find.textContaining('request for Electronic City is ready'),
      findsOneWidget,
    );
  });

  testWidgets('Profile name can be changed locally', (
    WidgetTester tester,
  ) async {
    await _pumpHome(tester);
    await tester.tap(
      find.descendant(
        of: find.byType(NavigationBar),
        matching: find.text('Profile'),
      ),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Guest profile'));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField), 'Alex Patient');
    await tester.tap(find.text('Save on this device'));
    await tester.pumpAndSettle();

    expect(find.text('Alex Patient'), findsOneWidget);
    await tester.tap(find.text('Add family members'));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextFormField), 'Sam Patient');
    await tester.tap(find.text('Add'));
    await tester.pumpAndSettle();
    expect(find.text('Family members (1)'), findsOneWidget);
  });

  testWidgets('Customer sign-up verifies OTP before opening the patient app', (
    WidgetTester tester,
  ) async {
    final repository = _FakeAuthRepository(
      isConfigured: true,
      verifiedUser: const AuthUser(
        id: 'patient-1',
        phone: '+919876543210',
        fullName: 'Sample Patient',
        role: 'patient',
      ),
    );
    await tester.pumpWidget(ECityHospitalApp(authRepository: repository));
    await tester.pumpAndSettle();

    expect(find.text('Healing Hands Caring Hearts'), findsOneWidget);
    expect(find.text('OPEN 24 HOURS  ·  ELECTRONIC CITY'), findsOneWidget);
    expect(find.text('Welcome back'), findsOneWidget);
    expect(find.text('Staff access'), findsNothing);
    await tester.tap(find.text('New to E-City? Create account'));
    await tester.pumpAndSettle();
    await tester.enterText(
      find.byKey(const ValueKey('signup-name')),
      'Sample Patient',
    );
    await tester.enterText(
      find.byKey(const ValueKey('patient-phone')),
      '9876543210',
    );
    await tester.tap(find.text('Continue with OTP'));
    await tester.pumpAndSettle();

    expect(find.text('Verify your mobile'), findsOneWidget);
    expect(repository.requestedFullName, 'Sample Patient');
    expect(repository.requestedPhone, '9876543210');
    await tester.enterText(find.byKey(const ValueKey('login-otp')), '123456');
    await tester.tap(find.text('Verify & continue'));
    await tester.pumpAndSettle();

    expect(find.byType(NavigationBar), findsOneWidget);
    expect(find.text('Welcome, Sample Patient'), findsOneWidget);
  });

  testWidgets(
    'Staff role is resolved by the server, not a patient-facing option',
    (WidgetTester tester) async {
      final repository = _FakeAuthRepository(
        isConfigured: true,
        verifiedUser: const AuthUser(
          id: 'staff-1',
          phone: '+919876543210',
          fullName: 'Hospital Staff',
          role: 'staff',
        ),
      );
      await tester.pumpWidget(ECityHospitalApp(authRepository: repository));
      await tester.pumpAndSettle();

      expect(find.text('Admin'), findsNothing);
      expect(find.text('Staff access'), findsNothing);
      await tester.enterText(
        find.byKey(const ValueKey('patient-phone')),
        '9876543210',
      );
      await tester.tap(find.text('Continue with OTP'));
      await tester.pumpAndSettle();
      await tester.enterText(find.byKey(const ValueKey('login-otp')), '123456');
      await tester.tap(find.text('Verify & continue'));
      await tester.pumpAndSettle();

      expect(find.text('Staff access'), findsOneWidget);
      expect(find.textContaining('Hospital Staff'), findsOneWidget);
      expect(find.byType(NavigationBar), findsNothing);
    },
  );

  testWidgets(
    'Client demo is clearly marked and does not require credentials',
    (WidgetTester tester) async {
      tester.view.physicalSize = const Size(800, 1000);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);

      final repository = _FakeAuthRepository(isConfigured: false);
      await tester.pumpWidget(
        ECityHospitalApp(authRepository: repository, demoMode: true),
      );
      await tester.pumpAndSettle();

      expect(find.text('Explore client demo'), findsOneWidget);
      await tester.tap(find.text('Explore client demo'));
      await tester.pumpAndSettle();

      expect(find.textContaining('CLIENT DEMO'), findsOneWidget);
      expect(find.text('Welcome, Demo Patient'), findsOneWidget);
      await tester.scrollUntilVisible(find.text('BOOKING PREVIEW'), 250);
      expect(find.text('BOOKING PREVIEW'), findsOneWidget);
      expect(find.text('Dr. Kavya Rao'), findsOneWidget);
    },
  );

  testWidgets('Real patient sessions never see demo records or doctor data', (
    WidgetTester tester,
  ) async {
    final repository = _FakeAuthRepository(
      initialUser: const AuthUser(
        id: 'real-user',
        phone: '+919876543210',
        fullName: 'Patient Account',
        role: 'patient',
      ),
    );
    await tester.pumpWidget(ECityHospitalApp(authRepository: repository));
    await tester.pumpAndSettle();

    await tester.tap(
      find.descendant(
        of: find.byType(NavigationBar),
        matching: find.text('Records'),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Complete blood count'), findsNothing);
    expect(
      find.textContaining('Medical records will appear here'),
      findsOneWidget,
    );

    await tester.tap(
      find.descendant(
        of: find.byType(NavigationBar),
        matching: find.text('Appointments'),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Available doctors'), findsNothing);
    expect(
      find.textContaining('Appointment availability and booking'),
      findsOneWidget,
    );
  });
}

Future<void> _pumpHome(WidgetTester tester) async {
  await tester.pumpWidget(const MaterialApp(home: MainShell(isDemo: true)));
  await tester.pumpAndSettle();
}

class _FakeAuthRepository implements AuthRepository {
  _FakeAuthRepository({
    this.isConfigured = true,
    this.initialUser,
    this.verifiedUser = const AuthUser(
      id: 'patient-1',
      phone: '+919876543210',
      fullName: 'Sample Patient',
      role: 'patient',
    ),
  });

  @override
  final bool isConfigured;
  final AuthUser? initialUser;
  final AuthUser verifiedUser;
  String? requestedPhone;
  String? requestedFullName;

  @override
  Future<AuthUser?> restoreSession() async => initialUser;

  @override
  Future<String> requestOtp({required String phone, String? fullName}) async {
    requestedPhone = phone;
    requestedFullName = fullName;
    return 'challenge-id';
  }

  @override
  Future<AuthUser> verifyOtp({
    required String challengeId,
    required String otp,
  }) async => verifiedUser;

  @override
  Future<void> signOut() async {}
}
