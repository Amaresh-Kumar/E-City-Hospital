# E-City Hospitals Patient App

Flutter patient app with an OTP authentication API foundation for Android, iOS,
and web. It uses E-City branding and does not reuse Manipal assets or identity.

## App features

- Uses the E-City website's logo mark, tagline, pink-purple palette, and hero
  photography for a consistent experience across web and mobile.
- Home dashboard with appointment, video consultation, lab report, bill,
  health package, and home-care entry points
- Searchable doctor and specialty selection, visit type, date and time selection,
  plus an appointment preview
- Clearly marked illustrative lab reports, prescriptions, and visit summaries
- Record filters and sample record details
- Patient account profile and sign-out
- Validated health-package and home-care enquiry forms
- A clearly labelled bill-payment simulation
- Patient sign-up and sign-in using mobile OTP
- Staff accounts provisioned outside public sign-up; the app displays staff
  access only after the backend verifies the account role

The E-City logo and facility photographs are bundled from the hospital website
so they remain available without a network connection.

## Authentication API

The Node.js API is in [`backend/`](./backend). It sends and verifies OTPs via
MSG91, stores patient and staff roles in PostgreSQL, issues revocable opaque
session tokens, and denies patient access to staff-only routes. The Flutter app
stores its session token with `flutter_secure_storage`; it never contains MSG91
credentials or an admin password.

The API source is not deployed or connected to a live MSG91 account yet. Before
real sign-in can work, E-City must configure a MSG91 account and approved OTP
template, a PostgreSQL database, and the API's server-side environment
variables. See [`backend/README.md`](./backend/README.md). Never commit `.env`
files or send provider secrets through chat.

### Run the app

Set `API_BASE_URL` to the deployed authentication API:

```sh
flutter pub get
flutter run -d chrome --dart-define=API_BASE_URL=https://YOUR-AUTH-API.onrender.com
```

For a client presentation, enable the explicitly labelled local sample
experience in a demo-only build:

```sh
flutter run -d chrome --dart-define=DEMO_MODE=true
```

Demo access is disabled by default, creates no real session, and must not be
enabled in a production build. It shows fictional sample patient and appointment
data. Patient records, doctor profiles, appointments, video calls, and payments
remain illustrative or unconnected until E-City's corresponding systems are
integrated. No real appointment is booked and no payment is taken.

## Run locally

```sh
flutter pub get
flutter run -d chrome
```

Run checks with:

```sh
flutter analyze
flutter test
```

Android builds require the Android SDK. iOS builds require macOS and Xcode.
