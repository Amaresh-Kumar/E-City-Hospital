import 'package:material_ui/material_ui.dart';

import 'auth_flow.dart';
import 'auth_service.dart';

void main() => runApp(const ECityHospitalApp());

const _navy = Color(0xFF1A2670);
const _teal = Color(0xFFE6338A);
const _muted = Color(0xFF68788A);
const _canvas = Color(0xFFF5F8FA);

class AppointmentPreview {
  const AppointmentPreview({
    required this.doctor,
    required this.specialty,
    required this.visitType,
    required this.date,
    required this.time,
  });

  final String doctor;
  final String specialty;
  final String visitType;
  final DateTime date;
  final String time;

  String get formattedDate =>
      '${_weekday(date.weekday)}, ${date.day} ${_month(date.month)}';
}

String _weekday(int weekday) =>
    const ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][weekday - 1];

String _month(int month) => const [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
][month - 1];

AppointmentPreview _demoAppointment() => AppointmentPreview(
  doctor: 'Dr. Kavya Rao',
  specialty: 'Cardiology',
  visitType: 'In person',
  date: DateTime.now().add(const Duration(days: 3)),
  time: '10:30 AM',
);

class ECityHospitalApp extends StatelessWidget {
  const ECityHospitalApp({this.authRepository, this.demoMode, super.key});

  final AuthRepository? authRepository;
  final bool? demoMode;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'E-City Hospitals',
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: _teal,
          primary: _teal,
          surface: Colors.white,
        ),
        scaffoldBackgroundColor: _canvas,
        inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: Colors.white,
          contentPadding: const EdgeInsets.symmetric(
            horizontal: 16,
            vertical: 15,
          ),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(14),
            borderSide: const BorderSide(color: Color(0xFFE4ECEF)),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(14),
            borderSide: const BorderSide(color: Color(0xFFE4ECEF)),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(14),
            borderSide: const BorderSide(color: _teal, width: 1.5),
          ),
        ),
        filledButtonTheme: FilledButtonThemeData(
          style: FilledButton.styleFrom(
            minimumSize: const Size(44, 48),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(14),
            ),
            textStyle: const TextStyle(fontWeight: FontWeight.w700),
          ),
        ),
        navigationBarTheme: NavigationBarThemeData(
          backgroundColor: Colors.white,
          indicatorColor: const Color(0xFFE4F2F1),
          height: 68,
          labelTextStyle: WidgetStateProperty.resolveWith(
            (states) => TextStyle(
              color: states.contains(WidgetState.selected) ? _navy : _muted,
              fontSize: 11,
              fontWeight: states.contains(WidgetState.selected)
                  ? FontWeight.w700
                  : FontWeight.w500,
            ),
          ),
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: _canvas,
          foregroundColor: _navy,
          surfaceTintColor: Colors.transparent,
        ),
        cardTheme: CardThemeData(
          color: Colors.white,
          elevation: 1,
          shadowColor: const Color(0x1417324D),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(18),
            side: const BorderSide(color: Color(0xFFE9EFF2)),
          ),
        ),
      ),
      home: AuthGate(
        repository:
            authRepository ??
            AuthService(baseUrl: const String.fromEnvironment('API_BASE_URL')),
        showDemoAccess: demoMode ?? const bool.fromEnvironment('DEMO_MODE'),
        patientHomeBuilder: (user, onSignOut) => MainShell(
          user: user,
          onSignOut: onSignOut,
          isDemo: user.isDemo,
          initialAppointment: user.isDemo ? _demoAppointment() : null,
        ),
      ),
    );
  }
}

class MainShell extends StatefulWidget {
  const MainShell({
    this.user,
    this.onSignOut,
    this.isDemo = false,
    this.initialAppointment,
    super.key,
  });

  final AuthUser? user;
  final VoidCallback? onSignOut;
  final bool isDemo;
  final AppointmentPreview? initialAppointment;

  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int _selectedIndex = 0;
  bool _startWithVideo = false;
  late AppointmentPreview? _appointment = widget.initialAppointment;

  void _goTo(int index) {
    setState(() {
      _selectedIndex = index;
      if (index == 1) _startWithVideo = false;
    });
  }

  void _bookVideoConsultation() {
    setState(() {
      _selectedIndex = 1;
      _startWithVideo = true;
    });
  }

  @override
  Widget build(BuildContext context) {
    final pages = [
      HomePage(
        onBookAppointment: () {
          if (widget.isDemo) {
            _goTo(1);
          } else {
            _showServicePreview(
              context,
              icon: Icons.calendar_month_outlined,
              title: 'Appointment booking',
              description: 'Appointment booking will be available when E-City Hospital systems are connected.',
            );
          }
        },
        onBookVideo: () {
          if (widget.isDemo) {
            _bookVideoConsultation();
          } else {
            _showServicePreview(
              context,
              icon: Icons.videocam_outlined,
              title: 'Video consultation',
              description: 'Video consultations will be available when E-City Hospital systems are connected.',
            );
          }
        },
        onOpenRecords: () => _goTo(2),
        onOpenProfile: () => _goTo(3),
        appointment: _appointment,
        patientName: widget.user?.fullName,
        isDemo: widget.isDemo,
      ),
      if (widget.isDemo)
        AppointmentsPage(
          key: ValueKey(_startWithVideo),
          initialVisitType: _startWithVideo ? 'Video' : 'In person',
          onBookingSaved: (appointment) {
            setState(() => _appointment = appointment);
          },
        )
      else
        const _ServiceUnavailablePage(
          title: 'Appointments',
          message: 'Appointment availability and booking are not connected to E-City systems yet.',
        ),
      RecordsPage(isDemo: widget.isDemo),
      ProfilePage(
        user: widget.user,
        onSignOut: widget.onSignOut,
        isDemo: widget.isDemo,
      ),
    ];

    return Scaffold(
      body: IndexedStack(index: _selectedIndex, children: pages),
      bottomNavigationBar: SafeArea(
        top: false,
        child: SizedBox(
          height: 68,
          child: Container(
            color: Colors.white,
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 700),
                child: NavigationBar(
                  height: 68,
                  selectedIndex: _selectedIndex,
                  onDestinationSelected: _goTo,
                  destinations: const [
                    NavigationDestination(
                      icon: Icon(Icons.home_outlined),
                      selectedIcon: Icon(Icons.home),
                      label: 'Home',
                    ),
                    NavigationDestination(
                      icon: Icon(Icons.calendar_month_outlined),
                      selectedIcon: Icon(Icons.calendar_month),
                      label: 'Appointments',
                    ),
                    NavigationDestination(
                      icon: Icon(Icons.folder_open_outlined),
                      selectedIcon: Icon(Icons.folder),
                      label: 'Records',
                    ),
                    NavigationDestination(
                      icon: Icon(Icons.person_outline),
                      selectedIcon: Icon(Icons.person),
                      label: 'Profile',
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({
    required this.onBookAppointment,
    required this.onBookVideo,
    required this.onOpenRecords,
    required this.onOpenProfile,
    required this.appointment,
    this.patientName,
    this.isDemo = false,
    super.key,
  });

  final VoidCallback onBookAppointment;
  final VoidCallback onBookVideo;
  final VoidCallback onOpenRecords;
  final VoidCallback onOpenProfile;
  final AppointmentPreview? appointment;
  final String? patientName;
  final bool isDemo;

  static const _services = [
    _Service(
      icon: Icons.calendar_month_outlined,
      title: 'Appointments',
      subtitle: 'Find a doctor',
      tint: Color(0xFFE7F4F4),
      action: _ServiceAction.appointment,
    ),
    _Service(
      icon: Icons.videocam_outlined,
      title: 'Video consult',
      subtitle: 'Talk to a doctor',
      tint: Color(0xFFFFF1E4),
      action: _ServiceAction.video,
    ),
    _Service(
      icon: Icons.science_outlined,
      title: 'Lab reports',
      subtitle: 'View test results',
      tint: Color(0xFFEAF0FF),
      action: _ServiceAction.records,
    ),
    _Service(
      icon: Icons.receipt_long_outlined,
      title: 'Pay bills',
      subtitle: 'OP & IP bills',
      tint: Color(0xFFF4ECFF),
      action: _ServiceAction.bills,
    ),
    _Service(
      icon: Icons.vaccines_outlined,
      title: 'Health packages',
      subtitle: 'Checkups & vaccines',
      tint: Color(0xFFFFECEC),
      action: _ServiceAction.packages,
    ),
    _Service(
      icon: Icons.home_work_outlined,
      title: 'Home care',
      subtitle: 'Care at home',
      tint: Color(0xFFE9F6EC),
      action: _ServiceAction.homeCare,
    ),
  ];

  void _openService(BuildContext context, _ServiceAction action) {
    if (!isDemo) {
      _showServicePreview(
        context,
        icon: _services.firstWhere((service) => service.action == action).icon,
        title: _serviceTitle(action),
        description: 'This service will be available when E-City Hospital systems are connected. No request or payment has been submitted.',
      );
      return;
    }

    switch (action) {
      case _ServiceAction.appointment:
        onBookAppointment();
      case _ServiceAction.records:
        onOpenRecords();
      case _ServiceAction.video:
        onBookVideo();
      case _ServiceAction.bills:
        _showBillsPreview(context);
      case _ServiceAction.packages:
        _showPackages(context);
      case _ServiceAction.homeCare:
        _showHomeCare(context);
    }
  }

  String _serviceTitle(_ServiceAction action) {
    switch (action) {
      case _ServiceAction.appointment:
        return 'Appointment booking';
      case _ServiceAction.video:
        return 'Video consultation';
      case _ServiceAction.records:
        return 'Health records';
      case _ServiceAction.bills:
        return 'Bills & payments';
      case _ServiceAction.packages:
        return 'Health packages';
      case _ServiceAction.homeCare:
        return 'Home care';
    }
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 1200),
          child: CustomScrollView(
            slivers: [
              if (isDemo)
                const SliverPadding(
                  padding: EdgeInsets.fromLTRB(20, 12, 20, 0),
                  sliver: SliverToBoxAdapter(
                    child: _DemoNotice(
                      message: 'CLIENT DEMO • Fictional patient and appointment data',
                    ),
                  ),
                ),
              SliverPadding(
                padding: const EdgeInsets.fromLTRB(20, 12, 20, 18),
                sliver: SliverToBoxAdapter(
                  child: Row(
                    children: [
                      const Expanded(child: ECityBrandLockup(logoSize: 42)),
                      IconButton(
                        tooltip: 'Notifications',
                        onPressed: () => _showServicePreview(
                          context,
                          icon: Icons.notifications_none,
                          title: 'Notifications',
                          description: 'You are all caught up.',
                        ),
                        icon: const Icon(
                          Icons.notifications_none,
                          color: _navy,
                        ),
                      ),
                      Semantics(
                        button: true,
                        label: 'Open profile',
                        child: InkWell(
                          onTap: onOpenProfile,
                          customBorder: const CircleBorder(),
                          child: const CircleAvatar(
                            radius: 21,
                            backgroundColor: Color(0xFFFFEAF3),
                            child: Icon(Icons.person_outline, color: _teal),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              SliverPadding(
                padding: const EdgeInsets.symmetric(horizontal: 20),
                sliver: SliverToBoxAdapter(
                  child: _WelcomeCard(
                    onBookAppointment: onBookAppointment,
                    onBookVideo: onBookVideo,
                    patientName: patientName,
                  ),
                ),
              ),
              SliverPadding(
                padding: const EdgeInsets.fromLTRB(20, 22, 20, 12),
                sliver: SliverToBoxAdapter(
                  child: Row(
                    children: [
                      Expanded(
                        child: Text(
                          'Care services',
                          style: Theme.of(context).textTheme.titleMedium
                              ?.copyWith(
                                color: _navy,
                                fontWeight: FontWeight.w800,
                              ),
                        ),
                      ),
                      const Text(
                        '6 SERVICES',
                        style: TextStyle(
                          color: _muted,
                          fontSize: 10,
                          letterSpacing: 1,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              SliverPadding(
                padding: const EdgeInsets.symmetric(horizontal: 20),
                sliver: SliverLayoutBuilder(
                  builder: (context, constraints) {
                    final columns = constraints.crossAxisExtent >= 900 ? 3 : 2;
                    return SliverGrid(
                      delegate: SliverChildBuilderDelegate((context, index) {
                        final service = _services[index];
                        return _ServiceCard(
                          service: service,
                          compact: columns == 2,
                          onTap: () => _openService(context, service.action),
                        );
                      }, childCount: _services.length),
                      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: columns,
                        mainAxisSpacing: 12,
                        crossAxisSpacing: 12,
                        mainAxisExtent: columns == 2 ? 136 : 128,
                      ),
                    );
                  },
                ),
              ),
              const SliverPadding(
                padding: EdgeInsets.fromLTRB(20, 24, 20, 0),
                sliver: SliverToBoxAdapter(child: _HospitalPhotoCard()),
              ),
              const SliverPadding(
                padding: EdgeInsets.fromLTRB(20, 12, 20, 0),
                sliver: SliverToBoxAdapter(child: _HospitalHighlights()),
              ),
              SliverPadding(
                padding: const EdgeInsets.fromLTRB(20, 24, 20, 24),
                sliver: SliverToBoxAdapter(
                  child: appointment == null
                      ? _UpcomingAppointmentEmpty(
                          onBookAppointment: onBookAppointment,
                        )
                      : _UpcomingAppointmentCard(appointment: appointment!),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _UpcomingAppointmentEmpty extends StatelessWidget {
  const _UpcomingAppointmentEmpty({required this.onBookAppointment});

  final VoidCallback onBookAppointment;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(18),
        child: Row(
          children: [
            Container(
              width: 44,
              height: 44,
              decoration: BoxDecoration(
                color: const Color(0xFFE7F4F4),
                borderRadius: BorderRadius.circular(14),
              ),
              child: const Icon(Icons.event_available, color: _teal),
            ),
            const SizedBox(width: 14),
            const Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Your next visit',
                    style: TextStyle(color: _navy, fontWeight: FontWeight.w700),
                  ),
                  SizedBox(height: 4),
                  Text(
                    'Your appointments will appear here.',
                    style: TextStyle(color: _muted, fontSize: 12),
                  ),
                ],
              ),
            ),
            IconButton(
              tooltip: 'Book an appointment',
              onPressed: onBookAppointment,
              icon: const Icon(Icons.arrow_forward, color: _teal),
            ),
          ],
        ),
      ),
    );
  }
}

class _UpcomingAppointmentCard extends StatelessWidget {
  const _UpcomingAppointmentCard({required this.appointment});

  final AppointmentPreview appointment;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: _navy,
        borderRadius: BorderRadius.circular(20),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Row(
            children: [
              Icon(Icons.event_available, color: Colors.white70, size: 18),
              SizedBox(width: 8),
              Text(
                'BOOKING PREVIEW',
                style: TextStyle(
                  color: Colors.white70,
                  fontSize: 10,
                  letterSpacing: 1,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Text(
            appointment.doctor,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 17,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            '${appointment.specialty} • ${appointment.visitType}',
            style: const TextStyle(color: Colors.white70, fontSize: 12),
          ),
          const SizedBox(height: 12),
          Text(
            '${appointment.formattedDate} • ${appointment.time}',
            style: const TextStyle(
              color: Colors.white,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 12),
          const Text(
            'Saved on this device only — not sent to the hospital.',
            style: TextStyle(color: Colors.white70, fontSize: 11),
          ),
        ],
      ),
    );
  }
}

class _WelcomeCard extends StatelessWidget {
  const _WelcomeCard({
    required this.onBookAppointment,
    required this.onBookVideo,
    this.patientName,
  });

  final VoidCallback onBookAppointment;
  final VoidCallback onBookVideo;
  final String? patientName;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(borderRadius: BorderRadius.circular(24)),
      child: Stack(
        children: [
          Positioned.fill(
            child: Image.asset(
              'assets/images/hospital-hero.jpg',
              fit: BoxFit.cover,
              alignment: Alignment.centerRight,
              semanticLabel: 'Doctors at E-City Hospitals',
            ),
          ),
          Positioned.fill(
            child: DecoratedBox(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  colors: [
                    _navy,
                    const Color(0xFF7E1D70).withValues(alpha: 0.94),
                    const Color(0xFFA1135A).withValues(alpha: 0.72),
                    const Color(0xFFE6338A).withValues(alpha: 0.18),
                  ],
                  stops: const [0, 0.43, 0.72, 1],
                  begin: Alignment.centerLeft,
                  end: Alignment.centerRight,
                ),
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(22),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 520),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (patientName != null) ...[
                    Text(
                      'Welcome, $patientName',
                      style: const TextStyle(
                        color: Colors.white,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const SizedBox(height: 10),
                  ],
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 5,
                    ),
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.16),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: const Text(
                      'OPEN 24 HOURS  ·  ELECTRONIC CITY',
                      style: TextStyle(
                        color: Colors.white,
                        fontSize: 9,
                        letterSpacing: 0.8,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                  ),
                  const SizedBox(height: 14),
                  Text(
                    'Advanced care,\nclose to home.',
                    style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                      color: Colors.white,
                      fontWeight: FontWeight.w800,
                      height: 1.12,
                    ),
                  ),
                  const SizedBox(height: 10),
                  const Text(
                    'Trusted multi-speciality care, close to home.',
                    style: TextStyle(color: Colors.white70, height: 1.4),
                  ),
                  const SizedBox(height: 18),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      _BrandActionButton(
                        onPressed: onBookAppointment,
                        icon: Icons.calendar_month_outlined,
                        label: 'Book Appointment',
                      ),
                      OutlinedButton.icon(
                        onPressed: onBookVideo,
                        icon: const Icon(Icons.videocam_outlined, size: 18),
                        label: const Text('Video Consult'),
                        style: OutlinedButton.styleFrom(
                          foregroundColor: Colors.white,
                          side: const BorderSide(color: Colors.white70),
                          padding: const EdgeInsets.symmetric(
                            horizontal: 14,
                            vertical: 12,
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _BrandActionButton extends StatelessWidget {
  const _BrandActionButton({
    required this.onPressed,
    required this.icon,
    required this.label,
  });

  final VoidCallback onPressed;
  final IconData icon;
  final String label;

  @override
  Widget build(BuildContext context) {
    final borderRadius = BorderRadius.circular(24);
    return DecoratedBox(
      decoration: BoxDecoration(
        gradient: const LinearGradient(colors: [_teal, Color(0xFFA1135A)]),
        borderRadius: borderRadius,
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onPressed,
          borderRadius: borderRadius,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(icon, size: 18, color: Colors.white),
                const SizedBox(width: 8),
                Text(
                  label,
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _HospitalPhotoCard extends StatelessWidget {
  const _HospitalPhotoCard();

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final image = Image.asset(
          'assets/images/diagnostic-lab.jpg',
          fit: BoxFit.cover,
          semanticLabel: 'E-City Hospitals diagnostic laboratory',
        );
        final copy = Padding(
          padding: const EdgeInsets.all(18),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'E-CITY HOSPITALS',
                style: TextStyle(
                  color: _teal,
                  fontSize: 10,
                  letterSpacing: 1,
                  fontWeight: FontWeight.w800,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Care, close to home',
                style: Theme.of(context).textTheme.titleMedium
                    ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 6),
              const Text(
                'A look inside our diagnostic facilities in Electronic City.',
                style: TextStyle(color: _muted, height: 1.35),
              ),
            ],
          ),
        );

        return Card(
          clipBehavior: Clip.antiAlias,
          child: constraints.maxWidth < 520
              ? Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    SizedBox(height: 144, child: image),
                    copy,
                  ],
                )
              : SizedBox(
                  height: 184,
                  child: Row(
                    children: [
                      Expanded(flex: 5, child: image),
                      Expanded(flex: 6, child: copy),
                    ],
                  ),
                ),
        );
      },
    );
  }
}

class _HospitalHighlights extends StatelessWidget {
  const _HospitalHighlights();

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Here when you need us',
              style: Theme.of(context).textTheme.titleSmall
                  ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 12),
            const Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                _HospitalFeature(
                  icon: Icons.emergency_outlined,
                  label: '24/7 emergency',
                ),
                _HospitalFeature(
                  icon: Icons.medical_services_outlined,
                  label: 'Multi-speciality care',
                ),
                _HospitalFeature(
                  icon: Icons.location_on_outlined,
                  label: 'Electronic City',
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _HospitalFeature extends StatelessWidget {
  const _HospitalFeature({required this.icon, required this.label});

  final IconData icon;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
      decoration: BoxDecoration(
        color: const Color(0xFFF3F4FC),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 16, color: _teal),
          const SizedBox(width: 6),
          Text(
            label,
            style: const TextStyle(
              color: _navy,
              fontSize: 11,
              fontWeight: FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }
}

class _Service {
  const _Service({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.tint,
    required this.action,
  });

  final IconData icon;
  final String title;
  final String subtitle;
  final Color tint;
  final _ServiceAction action;
}

enum _ServiceAction { appointment, video, records, bills, packages, homeCare }

class _ServiceCard extends StatelessWidget {
  const _ServiceCard({
    required this.service,
    required this.compact,
    required this.onTap,
  });

  final _Service service;
  final bool compact;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      key: ValueKey('service-card-${service.title}'),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: compact
              ? Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        _ServiceIcon(service: service, size: 40),
                        const Spacer(),
                        const Icon(
                          Icons.arrow_forward,
                          color: _muted,
                          size: 16,
                        ),
                      ],
                    ),
                    const Spacer(),
                    Text(
                      service.title,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        color: _navy,
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const SizedBox(height: 3),
                    Text(
                      service.subtitle,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(color: _muted, fontSize: 10),
                    ),
                  ],
                )
              : Row(
                  children: [
                    _ServiceIcon(service: service, size: 44),
                    const SizedBox(width: 11),
                    Expanded(
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            service.title,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(
                              color: _navy,
                              fontSize: 13,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            service.subtitle,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(color: _muted, fontSize: 10),
                          ),
                        ],
                      ),
                    ),
                    const Icon(Icons.chevron_right, color: _muted, size: 18),
                  ],
                ),
        ),
      ),
    );
  }
}

class _ServiceIcon extends StatelessWidget {
  const _ServiceIcon({required this.service, required this.size});

  final _Service service;
  final double size;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        color: service.tint,
        borderRadius: BorderRadius.circular(13),
      ),
      child: Icon(service.icon, color: _navy, size: 22),
    );
  }
}

class _Doctor {
  const _Doctor({
    required this.name,
    required this.specialty,
    required this.experience,
    required this.initials,
  });

  final String name;
  final String specialty;
  final String experience;
  final String initials;
}

class AppointmentsPage extends StatefulWidget {
  const AppointmentsPage({
    required this.onBookingSaved,
    this.initialVisitType = 'In person',
    super.key,
  });

  final ValueChanged<AppointmentPreview> onBookingSaved;
  final String initialVisitType;

  @override
  State<AppointmentsPage> createState() => _AppointmentsPageState();
}

class _AppointmentsPageState extends State<AppointmentsPage> {
  static const _doctors = [
    _Doctor(
      name: 'Dr. Kavya Rao',
      specialty: 'Cardiology',
      experience: '12 years experience',
      initials: 'KR',
    ),
    _Doctor(
      name: 'Dr. Arun Menon',
      specialty: 'Orthopaedics',
      experience: '10 years experience',
      initials: 'AM',
    ),
    _Doctor(
      name: 'Dr. Priya Shah',
      specialty: 'General Medicine',
      experience: '8 years experience',
      initials: 'PS',
    ),
    _Doctor(
      name: 'Dr. Neha Iyer',
      specialty: 'Paediatrics',
      experience: '9 years experience',
      initials: 'NI',
    ),
  ];

  static const _specialties = [
    'All',
    'Cardiology',
    'Orthopaedics',
    'General Medicine',
    'Paediatrics',
  ];
  static const _timeSlots = ['10:30 AM', '12:00 PM', '2:15 PM', '4:00 PM'];

  String _selectedSpecialty = 'All';
  String _searchQuery = '';
  _Doctor? _selectedDoctor;
  String? _selectedTime;
  late String _visitType;
  DateTime _selectedDate = DateUtils.dateOnly(
    DateTime.now().add(const Duration(days: 1)),
  );
  AppointmentPreview? _savedAppointment;

  @override
  void initState() {
    super.initState();
    _visitType = widget.initialVisitType;
  }

  List<_Doctor> get _filteredDoctors => _doctors.where((doctor) {
    final matchesSpecialty =
        _selectedSpecialty == 'All' || doctor.specialty == _selectedSpecialty;
    final query = _searchQuery.trim().toLowerCase();
    final matchesQuery =
        query.isEmpty ||
        doctor.name.toLowerCase().contains(query) ||
        doctor.specialty.toLowerCase().contains(query);
    return matchesSpecialty && matchesQuery;
  }).toList();

  Future<void> _reviewBooking() async {
    final doctor = _selectedDoctor;
    final time = _selectedTime;
    if (doctor == null || time == null) return;

    final saved = await showModalBottomSheet<AppointmentPreview>(
      context: context,
      isScrollControlled: true,
      showDragHandle: true,
      builder: (context) => _BookingPreviewSheet(
        doctor: doctor,
        time: time,
        date: _selectedDate,
        visitType: _visitType,
      ),
    );
    if (saved != null && mounted) {
      setState(() => _savedAppointment = saved);
      widget.onBookingSaved(saved);
    }
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.fromLTRB(20, 18, 20, 24),
        children: [
          Text(
            'Appointments',
            style: Theme.of(context).textTheme.headlineSmall
                ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 5),
          const Text(
            'Choose a doctor and a convenient time.',
            style: TextStyle(color: _muted),
          ),
          const SizedBox(height: 8),
          const _DemoNotice(
            message: 'Sample availability only. Booking previews are saved on this device and are not sent to E-City Hospital.',
          ),
          const SizedBox(height: 20),
          if (_savedAppointment != null) ...[
            _UpcomingAppointmentCard(appointment: _savedAppointment!),
            const SizedBox(height: 16),
          ],
          TextField(
            decoration: InputDecoration(
              hintText: 'Search doctors or specialties',
              prefixIcon: const Icon(Icons.search),
              filled: true,
              fillColor: Colors.white,
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(14),
                borderSide: const BorderSide(color: Color(0xFFE9EFF2)),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(14),
                borderSide: const BorderSide(color: Color(0xFFE9EFF2)),
              ),
            ),
            onChanged: (value) => setState(() => _searchQuery = value),
          ),
          const SizedBox(height: 18),
          const Text(
            'Visit type',
            style: TextStyle(
              color: _navy,
              fontSize: 14,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            children: [
              for (final type in const ['In person', 'Video'])
                ChoiceChip(
                  key: ValueKey('visit-type-$type'),
                  label: Text(type),
                  selected: type == _visitType,
                  onSelected: (_) => setState(() => _visitType = type),
                ),
            ],
          ),
          const SizedBox(height: 18),
          const Text(
            'Specialty',
            style: TextStyle(
              color: _navy,
              fontSize: 14,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 8),
          SizedBox(
            height: 42,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              itemCount: _specialties.length,
              separatorBuilder: (_, _) => const SizedBox(width: 8),
              itemBuilder: (context, index) {
                final specialty = _specialties[index];
                return ChoiceChip(
                  label: Text(specialty),
                  selected: specialty == _selectedSpecialty,
                  onSelected: (_) => setState(() {
                    _selectedSpecialty = specialty;
                    _selectedDoctor = null;
                  }),
                );
              },
            ),
          ),
          const SizedBox(height: 20),
          const Row(
            children: [
              Expanded(
                child: Text(
                  'Available doctors',
                  style: TextStyle(
                    color: _navy,
                    fontSize: 16,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
              _SampleTag(),
            ],
          ),
          const SizedBox(height: 10),
          if (_filteredDoctors.isEmpty)
            const _EmptyState(
              icon: Icons.search_off,
              title: 'No doctors found',
              message: 'Try another doctor name or specialty.',
            )
          else
            for (final doctor in _filteredDoctors)
              _DoctorCard(
                doctor: doctor,
                selected: doctor == _selectedDoctor,
                onTap: () => setState(() {
                  _selectedDoctor = doctor;
                  _selectedTime = null;
                }),
              ),
          if (_selectedDoctor != null) ...[
            const SizedBox(height: 16),
            const Text(
              'Choose a day',
              style: TextStyle(
                color: _navy,
                fontSize: 16,
                fontWeight: FontWeight.w800,
              ),
            ),
            const SizedBox(height: 10),
            SizedBox(
              height: 74,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                itemCount: 6,
                separatorBuilder: (_, _) => const SizedBox(width: 8),
                itemBuilder: (context, index) {
                  final date = DateUtils.dateOnly(
                    DateTime.now().add(Duration(days: index + 1)),
                  );
                  final selected = DateUtils.isSameDay(date, _selectedDate);
                  return _DateOption(
                    date: date,
                    selected: selected,
                    onTap: () => setState(() {
                      _selectedDate = date;
                      _selectedTime = null;
                    }),
                  );
                },
              ),
            ),
            const SizedBox(height: 18),
            const Text(
              'Choose a time',
              style: TextStyle(
                color: _navy,
                fontSize: 16,
                fontWeight: FontWeight.w800,
              ),
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                for (final time in _timeSlots)
                  ChoiceChip(
                    label: Text(time),
                    selected: time == _selectedTime,
                    onSelected: (_) => setState(() => _selectedTime = time),
                  ),
              ],
            ),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: _selectedTime == null ? null : _reviewBooking,
                child: const Text('Continue to review'),
              ),
            ),
          ],
        ],
      ),
    );
  }
}

class _DoctorCard extends StatelessWidget {
  const _DoctorCard({
    required this.doctor,
    required this.selected,
    required this.onTap,
  });

  final _Doctor doctor;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 9),
      child: ListTile(
        onTap: onTap,
        leading: CircleAvatar(
          backgroundColor: const Color(0xFFE7F4F4),
          child: Text(
            doctor.initials,
            style: const TextStyle(
              color: _navy,
              fontSize: 12,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
        title: Text(
          doctor.name,
          style: const TextStyle(color: _navy, fontWeight: FontWeight.w700),
        ),
        subtitle: Text('${doctor.specialty} • ${doctor.experience}'),
        trailing: Icon(
          selected ? Icons.check_circle : Icons.chevron_right,
          color: selected ? _teal : _muted,
        ),
      ),
    );
  }
}

class _DateOption extends StatelessWidget {
  const _DateOption({
    required this.date,
    required this.selected,
    required this.onTap,
  });

  final DateTime date;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: selected ? _navy : Colors.white,
      borderRadius: BorderRadius.circular(14),
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: onTap,
        child: Container(
          width: 66,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(14),
            border: Border.all(
              color: selected ? _navy : const Color(0xFFE5ECEF),
            ),
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                _weekday(date.weekday),
                style: TextStyle(
                  color: selected ? Colors.white70 : _muted,
                  fontSize: 11,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                '${date.day}',
                style: TextStyle(
                  color: selected ? Colors.white : _navy,
                  fontSize: 17,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _EmptyState extends StatelessWidget {
  const _EmptyState({
    required this.icon,
    required this.title,
    required this.message,
  });

  final IconData icon;
  final String title;
  final String message;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 28),
      child: Column(
        children: [
          Icon(icon, size: 32, color: _muted),
          const SizedBox(height: 10),
          Text(
            title,
            style: const TextStyle(color: _navy, fontWeight: FontWeight.w700),
          ),
          const SizedBox(height: 4),
          Text(
            message,
            textAlign: TextAlign.center,
            style: const TextStyle(color: _muted, fontSize: 12),
          ),
        ],
      ),
    );
  }
}

class _BookingPreviewSheet extends StatelessWidget {
  const _BookingPreviewSheet({
    required this.doctor,
    required this.time,
    required this.date,
    required this.visitType,
  });

  final _Doctor doctor;
  final String time;
  final DateTime date;
  final String visitType;

  @override
  Widget build(BuildContext context) {
    final formattedDate = AppointmentPreview(
      doctor: doctor.name,
      specialty: doctor.specialty,
      visitType: visitType,
      date: date,
      time: time,
    ).formattedDate;

    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(24, 8, 24, 24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Review your visit',
              style: Theme.of(context).textTheme.titleLarge
                  ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 18),
            ListTile(
              contentPadding: EdgeInsets.zero,
              leading: const CircleAvatar(
                backgroundColor: Color(0xFFE7F4F4),
                child: Icon(Icons.medical_services_outlined, color: _teal),
              ),
              title: Text(doctor.name),
              subtitle: Text('${doctor.specialty} • $formattedDate • $time'),
            ),
            const SizedBox(height: 8),
            const _DemoNotice(
              message: 'Prototype preview only. This will not book a real appointment.',
            ),
            const SizedBox(height: 18),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: () => Navigator.pop(
                  context,
                  AppointmentPreview(
                    doctor: doctor.name,
                    specialty: doctor.specialty,
                    visitType: visitType,
                    date: date,
                    time: time,
                  ),
                ),
                child: const Text('Save appointment preview'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _HealthRecord {
  const _HealthRecord({
    required this.title,
    required this.subtitle,
    required this.date,
    required this.type,
    required this.icon,
  });

  final String title;
  final String subtitle;
  final String date;
  final String type;
  final IconData icon;
}

class _ServiceUnavailablePage extends StatelessWidget {
  const _ServiceUnavailablePage({required this.title, required this.message});

  final String title;
  final String message;

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 440),
            child: Card(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Icon(
                      Icons.sync_problem_outlined,
                      size: 48,
                      color: _muted,
                    ),
                    const SizedBox(height: 14),
                    Text(
                      title,
                      style: Theme.of(context).textTheme.titleLarge
                          ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      message,
                      textAlign: TextAlign.center,
                      style: const TextStyle(color: _muted, height: 1.4),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class RecordsPage extends StatefulWidget {
  const RecordsPage({this.isDemo = false, super.key});

  final bool isDemo;

  @override
  State<RecordsPage> createState() => _RecordsPageState();
}

class _RecordsPageState extends State<RecordsPage> {
  static const _filters = ['All', 'Lab reports', 'Prescriptions', 'Visits'];
  static const _records = [
    _HealthRecord(
      title: 'Complete blood count',
      subtitle: 'Laboratory report',
      date: '28 Nov 2026',
      type: 'Lab reports',
      icon: Icons.science_outlined,
    ),
    _HealthRecord(
      title: 'Cardiology prescription',
      subtitle: 'Dr. Kavya Rao',
      date: '26 Nov 2026',
      type: 'Prescriptions',
      icon: Icons.medication_outlined,
    ),
    _HealthRecord(
      title: 'Outpatient consultation',
      subtitle: 'Visit summary',
      date: '14 Nov 2026',
      type: 'Visits',
      icon: Icons.description_outlined,
    ),
    _HealthRecord(
      title: 'Thyroid function panel',
      subtitle: 'Laboratory report',
      date: '21 Nov 2026',
      type: 'Lab reports',
      icon: Icons.science_outlined,
    ),
    _HealthRecord(
      title: 'General medicine prescription',
      subtitle: 'Dr. Sample Provider',
      date: '19 Nov 2026',
      type: 'Prescriptions',
      icon: Icons.medication_outlined,
    ),
    _HealthRecord(
      title: 'Follow-up consultation',
      subtitle: 'Visit summary',
      date: '08 Nov 2026',
      type: 'Visits',
      icon: Icons.description_outlined,
    ),
  ];

  String _selectedFilter = 'All';

  List<_HealthRecord> get _visibleRecords => _selectedFilter == 'All'
      ? _records
      : _records.where((record) => record.type == _selectedFilter).toList();

  @override
  Widget build(BuildContext context) {
    if (!widget.isDemo) {
      return const _ServiceUnavailablePage(
        title: 'Health records',
        message: 'Medical records will appear here after E-City records integration is complete.',
      );
    }

    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.fromLTRB(20, 18, 20, 24),
        children: [
          Text(
            'Health records',
            style: Theme.of(context).textTheme.headlineSmall
                ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 5),
          const Text(
            'Reports, prescriptions and visit summaries.',
            style: TextStyle(color: _muted),
          ),
          const SizedBox(height: 16),
          const _DemoNotice(
            message: 'Illustrative samples only. Connect an authenticated patient account to load real records.',
          ),
          const SizedBox(height: 16),
          SizedBox(
            height: 40,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              itemCount: _filters.length,
              separatorBuilder: (_, _) => const SizedBox(width: 8),
              itemBuilder: (context, index) {
                final filter = _filters[index];
                return ChoiceChip(
                  label: Text(filter),
                  selected: filter == _selectedFilter,
                  onSelected: (_) => setState(() => _selectedFilter = filter),
                );
              },
            ),
          ),
          const SizedBox(height: 8),
          if (_visibleRecords.isEmpty)
            const _EmptyState(
              icon: Icons.folder_open_outlined,
              title: 'No records in this category',
              message: 'Choose another filter to see sample records.',
            )
          else
            for (final record in _visibleRecords)
              Card(
                margin: const EdgeInsets.only(bottom: 10),
                child: ListTile(
                  onTap: () => _showRecordPreview(context, record),
                  contentPadding: const EdgeInsets.symmetric(
                    horizontal: 14,
                    vertical: 6,
                  ),
                  leading: Container(
                    width: 46,
                    height: 46,
                    decoration: BoxDecoration(
                      color: const Color(0xFFE7F4F4),
                      borderRadius: BorderRadius.circular(13),
                    ),
                    child: Icon(record.icon, color: _teal),
                  ),
                  title: Text(
                    record.title,
                    style: const TextStyle(
                      color: _navy,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  subtitle: Text('${record.subtitle} • ${record.date}'),
                  trailing: const Icon(Icons.chevron_right, color: _muted),
                ),
              ),
        ],
      ),
    );
  }
}

class ProfilePage extends StatefulWidget {
  const ProfilePage({
    this.user,
    this.onSignOut,
    this.isDemo = false,
    super.key,
  });

  final AuthUser? user;
  final VoidCallback? onSignOut;
  final bool isDemo;

  @override
  State<ProfilePage> createState() => _ProfilePageState();
}

class _ProfilePageState extends State<ProfilePage> {
  String? _displayName;
  final List<String> _familyMembers = [];

  Future<void> _editProfile() async {
    var enteredName = _displayName ?? '';
    final name = await showDialog<String>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Your profile'),
        content: TextFormField(
          initialValue: enteredName,
          autofocus: true,
          textCapitalization: TextCapitalization.words,
          decoration: const InputDecoration(
            labelText: 'Name',
            hintText: 'Enter your name',
          ),
          onChanged: (value) => enteredName = value,
          onFieldSubmitted: (value) => Navigator.pop(context, value.trim()),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, enteredName.trim()),
            child: const Text('Save on this device'),
          ),
        ],
      ),
    );
    if (name != null && name.trim().isNotEmpty && mounted) {
      setState(() => _displayName = name.trim());
    }
  }

  Future<void> _addFamilyMember() async {
    var enteredName = '';
    final name = await showDialog<String>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Add a family member'),
        content: TextFormField(
          autofocus: true,
          textCapitalization: TextCapitalization.words,
          decoration: const InputDecoration(
            labelText: 'Full name',
            hintText: 'Family member name',
          ),
          onChanged: (value) => enteredName = value,
          onFieldSubmitted: (value) => Navigator.pop(context, value.trim()),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, enteredName.trim()),
            child: const Text('Add'),
          ),
        ],
      ),
    );
    if (name != null && name.trim().isNotEmpty && mounted) {
      setState(() => _familyMembers.add(name.trim()));
    }
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.fromLTRB(20, 18, 20, 24),
        children: [
          Text(
            'My profile',
            style: Theme.of(context).textTheme.headlineSmall
                ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 20),
          Card(
            clipBehavior: Clip.antiAlias,
            child: InkWell(
              onTap: widget.user == null ? _editProfile : null,
              child: Padding(
                padding: const EdgeInsets.all(18),
                child: Row(
                  children: [
                    CircleAvatar(
                      radius: 29,
                      backgroundColor: _navy,
                      child: Text(
                        (widget.user?.fullName ?? _displayName) == null
                            ? 'EC'
                            : (widget.user?.fullName ?? _displayName)!
                                  .split(RegExp(r'\s+'))
                                  .take(2)
                                  .map((part) => part.isEmpty ? '' : part[0])
                                  .join()
                                  .toUpperCase(),
                        style: const TextStyle(
                          color: Colors.white,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            widget.user?.fullName ??
                                _displayName ??
                                'Guest profile',
                            style: const TextStyle(
                              color: _navy,
                              fontSize: 16,
                              fontWeight: FontWeight.w800,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            widget.user?.phone ??
                                'Tap to edit your local demo profile',
                            style: const TextStyle(color: _muted, fontSize: 12),
                          ),
                        ],
                      ),
                    ),
                    if (widget.user == null)
                      const Icon(Icons.chevron_right, color: _muted),
                  ],
                ),
              ),
            ),
          ),
          if (widget.onSignOut != null) ...[
            const SizedBox(height: 10),
            _ProfileAction(
              icon: Icons.logout,
              title: 'Sign out',
              onTap: widget.onSignOut!,
            ),
          ],
          const SizedBox(height: 18),
          if (widget.user == null || widget.isDemo)
            _ProfileAction(
              icon: Icons.people_outline,
              title: _familyMembers.isEmpty
                  ? 'Add family members'
                  : 'Family members (${_familyMembers.length})',
              onTap: _addFamilyMember,
            )
          else
            _ProfileAction(
              icon: Icons.people_outline,
              title: 'Family accounts',
              onTap: () => _showServicePreview(
                context,
                icon: Icons.people_outline,
                title: 'Family accounts',
                description: 'Secure family profiles will be available after E-City account integration.',
              ),
            ),
          _ProfileAction(
            icon: Icons.security_outlined,
            title: 'Privacy & security',
            onTap: () => _showServicePreview(
              context,
              icon: Icons.security_outlined,
              title: 'Privacy & security',
              description: 'Your account is protected with mobile OTP. Medical records are not yet connected to hospital systems.',
            ),
          ),
          _ProfileAction(
            icon: Icons.help_outline,
            title: 'Help & support',
            onTap: () => _showServicePreview(
              context,
              icon: Icons.help_outline,
              title: 'Help & support',
              description: 'Contact details for E-City Hospital support can be added here.',
            ),
          ),
          const SizedBox(height: 18),
          _DemoNotice(
            message: widget.user == null
                ? 'Profile changes stay in this session only. Sign-in and personal medical records are not connected.'
                : 'Sample records and demo content are illustrative only; they are not linked to this account.',
          ),
        ],
      ),
    );
  }
}

class _ProfileAction extends StatelessWidget {
  const _ProfileAction({
    required this.icon,
    required this.title,
    required this.onTap,
  });

  final IconData icon;
  final String title;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        onTap: onTap,
        leading: Icon(icon, color: _teal),
        title: Text(
          title,
          style: const TextStyle(color: _navy, fontWeight: FontWeight.w600),
        ),
        trailing: const Icon(Icons.chevron_right, color: _muted),
      ),
    );
  }
}

class _SampleTag extends StatelessWidget {
  const _SampleTag();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF1E4),
        borderRadius: BorderRadius.circular(20),
      ),
      child: const Text(
        'SAMPLE',
        style: TextStyle(
          color: Color(0xFF8A4B08),
          fontSize: 9,
          fontWeight: FontWeight.w800,
          letterSpacing: 0.6,
        ),
      ),
    );
  }
}

class _DemoNotice extends StatelessWidget {
  const _DemoNotice({required this.message});

  final String message;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF7E8),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFFF4E4C5)),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Icon(Icons.info_outline, color: Color(0xFF8A5A10), size: 18),
          const SizedBox(width: 9),
          Expanded(
            child: Text(
              message,
              style: const TextStyle(
                color: Color(0xFF684B1B),
                fontSize: 12,
                height: 1.4,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

void _showServicePreview(
  BuildContext context, {
  required IconData icon,
  required String title,
  required String description,
  List<String> details = const [],
}) {
  showModalBottomSheet<void>(
    context: context,
    showDragHandle: true,
    builder: (context) => SafeArea(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(24, 8, 24, 24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                CircleAvatar(
                  backgroundColor: const Color(0xFFE7F4F4),
                  child: Icon(icon, color: _teal),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    title,
                    style: Theme.of(context).textTheme.titleLarge
                        ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 14),
            Text(
              description,
              style: const TextStyle(color: _muted, height: 1.4),
            ),
            if (details.isNotEmpty) ...[
              const SizedBox(height: 14),
              for (final detail in details)
                Padding(
                  padding: const EdgeInsets.only(bottom: 9),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Icon(
                        Icons.check_circle_outline,
                        color: _teal,
                        size: 18,
                      ),
                      const SizedBox(width: 9),
                      Expanded(
                        child: Text(
                          detail,
                          style: const TextStyle(color: _navy, fontSize: 13),
                        ),
                      ),
                    ],
                  ),
                ),
            ],
            const SizedBox(height: 12),
            const _DemoNotice(
              message: 'This prototype does not connect to hospital systems. No requests or payments are processed.',
            ),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: OutlinedButton(
                onPressed: () => Navigator.pop(context),
                child: const Text('Close'),
              ),
            ),
          ],
        ),
      ),
    ),
  );
}

void _showBillsPreview(BuildContext context) {
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    showDragHandle: true,
    builder: (context) => const _BillsSheet(),
  );
}

class _BillsSheet extends StatefulWidget {
  const _BillsSheet();

  @override
  State<_BillsSheet> createState() => _BillsSheetState();
}

class _BillsSheetState extends State<_BillsSheet> {
  bool _demoPaid = false;

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(24, 8, 24, 24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Bills & payments',
              style: Theme.of(context).textTheme.titleLarge
                  ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 6),
            const Text(
              'Outpatient and inpatient bills',
              style: TextStyle(color: _muted),
            ),
            const SizedBox(height: 18),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: const Color(0xFFF7F9FA),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: const Color(0xFFE7ECEF)),
              ),
              child: Row(
                children: [
                  const CircleAvatar(
                    backgroundColor: Color(0xFFE7F4F4),
                    child: Icon(Icons.receipt_long_outlined, color: _teal),
                  ),
                  const SizedBox(width: 12),
                  const Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Sample OP bill',
                          style: TextStyle(
                            color: _navy,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                        SizedBox(height: 3),
                        Text('Prototype data', style: TextStyle(color: _muted)),
                      ],
                    ),
                  ),
                  Text(
                    _demoPaid ? 'DEMO PAID' : 'SAMPLE',
                    style: TextStyle(
                      color: _demoPaid ? _teal : _muted,
                      fontSize: 10,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 16),
            const _DemoNotice(
              message: 'This is not a real bill. The demo action below does not charge money or update hospital records.',
            ),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: _demoPaid
                    ? null
                    : () => setState(() => _demoPaid = true),
                child: Text(
                  _demoPaid
                      ? 'Demo complete — no charge made'
                      : 'Try demo payment',
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

void _showPackages(BuildContext context) {
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    showDragHandle: true,
    builder: (context) => const _PackagesSheet(),
  );
}

class _PackagesSheet extends StatefulWidget {
  const _PackagesSheet();

  @override
  State<_PackagesSheet> createState() => _PackagesSheetState();
}

class _PackagesSheetState extends State<_PackagesSheet> {
  final _formKey = GlobalKey<FormState>();
  final _mobileController = TextEditingController();
  String _selectedPackage = 'Preventive health check';
  bool _submitted = false;

  static const _packages = [
    ('Preventive health check', Icons.health_and_safety_outlined),
    ('Lab test package', Icons.biotech_outlined),
    ('Vaccination enquiry', Icons.vaccines_outlined),
  ];

  @override
  void dispose() {
    _mobileController.dispose();
    super.dispose();
  }

  void _submit() {
    if (!_formKey.currentState!.validate()) return;
    setState(() => _submitted = true);
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: SingleChildScrollView(
        padding: EdgeInsets.fromLTRB(
          22,
          8,
          22,
          24 + MediaQuery.viewInsetsOf(context).bottom,
        ),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Health & vaccination',
                style: Theme.of(context).textTheme.titleLarge
                    ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 5),
              const Text(
                'Choose a service to ask E-City about.',
                style: TextStyle(color: _muted),
              ),
              const SizedBox(height: 16),
              RadioGroup<String>(
                groupValue: _selectedPackage,
                onChanged: (value) {
                  if (value == null) return;
                  setState(() {
                    _selectedPackage = value;
                    _submitted = false;
                  });
                },
                child: Column(
                  children: [
                    for (final item in _packages)
                      RadioListTile<String>(
                        contentPadding: EdgeInsets.zero,
                        value: item.$1,
                        secondary: Icon(item.$2, color: _teal),
                        title: Text(
                          item.$1,
                          style: const TextStyle(
                            color: _navy,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ),
                  ],
                ),
              ),
              const SizedBox(height: 10),
              TextFormField(
                controller: _mobileController,
                keyboardType: TextInputType.phone,
                maxLength: 10,
                decoration: const InputDecoration(
                  labelText: 'Mobile number',
                  hintText: '10-digit number',
                  prefixIcon: Icon(Icons.phone_outlined),
                  counterText: '',
                ),
                onChanged: (_) {
                  if (_submitted) setState(() => _submitted = false);
                },
                validator: (value) {
                  if (value == null ||
                      !RegExp(r'^[6-9]\d{9}$').hasMatch(value)) {
                    return 'Enter a valid 10-digit mobile number';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 12),
              if (_submitted)
                _DemoNotice(
                  message:
                      '$_selectedPackage enquiry preview is ready. Nothing has been sent to E-City.',
                ),
              const SizedBox(height: 12),
              SizedBox(
                width: double.infinity,
                child: FilledButton(
                  onPressed: _submitted
                      ? () => Navigator.pop(context)
                      : _submit,
                  child: Text(_submitted ? 'Done' : 'Request information'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

void _showHomeCare(BuildContext context) {
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    showDragHandle: true,
    builder: (context) => const _HomeCareSheet(),
  );
}

class _HomeCareSheet extends StatefulWidget {
  const _HomeCareSheet();

  @override
  State<_HomeCareSheet> createState() => _HomeCareSheetState();
}

class _HomeCareSheetState extends State<_HomeCareSheet> {
  final _formKey = GlobalKey<FormState>();
  final _mobileController = TextEditingController();
  final _areaController = TextEditingController();
  String _service = 'Nursing care';
  bool _submitted = false;

  @override
  void dispose() {
    _mobileController.dispose();
    _areaController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: SingleChildScrollView(
        padding: EdgeInsets.fromLTRB(
          22,
          8,
          22,
          24 + MediaQuery.viewInsetsOf(context).bottom,
        ),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Home healthcare',
                style: Theme.of(context).textTheme.titleLarge
                    ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 5),
              const Text(
                'Tell us what kind of care you are looking for.',
                style: TextStyle(color: _muted),
              ),
              const SizedBox(height: 18),
              DropdownButtonFormField<String>(
                initialValue: _service,
                decoration: const InputDecoration(
                  labelText: 'Service',
                  prefixIcon: Icon(Icons.home_work_outlined),
                ),
                items: const [
                  DropdownMenuItem(
                    value: 'Nursing care',
                    child: Text('Nursing care'),
                  ),
                  DropdownMenuItem(
                    value: 'Home sample collection',
                    child: Text('Home sample collection'),
                  ),
                  DropdownMenuItem(
                    value: 'Physiotherapy',
                    child: Text('Physiotherapy'),
                  ),
                  DropdownMenuItem(
                    value: 'Post-hospital care',
                    child: Text('Post-hospital care'),
                  ),
                ],
                onChanged: (value) => setState(() {
                  _service = value!;
                  _submitted = false;
                }),
              ),
              const SizedBox(height: 14),
              TextFormField(
                controller: _areaController,
                textCapitalization: TextCapitalization.words,
                decoration: const InputDecoration(
                  labelText: 'Area or PIN code',
                  prefixIcon: Icon(Icons.location_on_outlined),
                ),
                onChanged: (_) {
                  if (_submitted) setState(() => _submitted = false);
                },
                validator: (value) => value == null || value.trim().length < 3
                    ? 'Enter your area or PIN code'
                    : null,
              ),
              const SizedBox(height: 14),
              TextFormField(
                controller: _mobileController,
                keyboardType: TextInputType.phone,
                maxLength: 10,
                decoration: const InputDecoration(
                  labelText: 'Contact mobile number',
                  prefixIcon: Icon(Icons.phone_outlined),
                  counterText: '',
                ),
                onChanged: (_) {
                  if (_submitted) setState(() => _submitted = false);
                },
                validator: (value) {
                  if (value == null ||
                      !RegExp(r'^[6-9]\d{9}$').hasMatch(value)) {
                    return 'Enter a valid 10-digit mobile number';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 12),
              if (_submitted)
                _DemoNotice(
                  message:
                      '$_service request for ${_areaController.text.trim()} is ready. It has not been sent to E-City.',
                ),
              const SizedBox(height: 12),
              SizedBox(
                width: double.infinity,
                child: FilledButton(
                  onPressed: _submitted
                      ? () => Navigator.pop(context)
                      : () {
                          if (!_formKey.currentState!.validate()) return;
                          setState(() => _submitted = true);
                        },
                  child: Text(_submitted ? 'Done' : 'Review care request'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

void _showRecordPreview(BuildContext context, _HealthRecord record) {
  showModalBottomSheet<void>(
    context: context,
    showDragHandle: true,
    builder: (context) => SafeArea(
      child: Padding(
        padding: const EdgeInsets.fromLTRB(24, 8, 24, 24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              record.title,
              style: Theme.of(context).textTheme.titleLarge
                  ?.copyWith(color: _navy, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 6),
            Text(
              '${record.subtitle} • ${record.date}',
              style: const TextStyle(color: _muted),
            ),
            const SizedBox(height: 18),
            const _DemoNotice(
              message: 'This sample record has no real clinical content. Connect the E-City patient-record system to load verified results and prescriptions.',
            ),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: OutlinedButton(
                onPressed: () => Navigator.pop(context),
                child: const Text('Close'),
              ),
            ),
          ],
        ),
      ),
    ),
  );
}
