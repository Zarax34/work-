import 'package:flutter/material.dart';
import 'package:firebase_core/firebase_core.dart';
import 'services/notification_service.dart';
import 'services/auth_service.dart';
import 'screens/login_screen.dart';
import 'screens/user_home_screen.dart';
import 'screens/supervisor_home_screen.dart';
import 'screens/alarm_screen.dart';
import 'screens/settings_screen.dart';

// Top-level function for background messaging (FCM)
@pragma('vm:entry-point')
Future<void> _firebaseMessagingBackgroundHandler(dynamic message) async {
  await Firebase.initializeApp();
  print("Handling a background message: ${message.messageId}");
}

final GlobalKey<NavigatorState> navigatorKey = GlobalKey<NavigatorState>();

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // Initialize Firebase (Expects google-services.json to be present)
  // If no file is present, this might fail in a real run,
  // but for the generated code, we assume the user follows instructions.
  try {
    await Firebase.initializeApp();
  } catch (e) {
    print("Firebase init failed: $e. Make sure google-services.json is valid.");
  }

  // Initialize Notifications
  await NotificationService.initialize();

  runApp(const MyApp());
}

class MyApp extends StatefulWidget {
  const MyApp({super.key});

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> {
  @override
  void initState() {
    super.initState();
    NotificationService.setupInteractedMessage(navigatorKey);
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'DailyTask Monitor',
      navigatorKey: navigatorKey,
      theme: ThemeData(
        primarySwatch: Colors.blue,
        useMaterial3: true,
        fontFamily: 'Roboto', // Default Android font
      ),
      initialRoute: '/',
      onGenerateRoute: (settings) {
        // Handle routes
        if (settings.name == '/') {
           // Check auth state
           return MaterialPageRoute(builder: (_) => const AuthCheck());
        } else if (settings.name == '/login') {
          return MaterialPageRoute(builder: (_) => const LoginScreen());
        } else if (settings.name == '/user_home') {
          return MaterialPageRoute(builder: (_) => const UserHomeScreen());
        } else if (settings.name == '/supervisor_home') {
          return MaterialPageRoute(builder: (_) => const SupervisorHomeScreen());
        } else if (settings.name == '/alarm_screen') {
           // Extract arguments
           final args = settings.arguments as Map<String, dynamic>?;
           return MaterialPageRoute(builder: (_) => AlarmScreen(taskId: args?['taskId'] ?? 'unknown'));
        }
        return null;
      },
    );
  }
}

class AuthCheck extends StatelessWidget {
  const AuthCheck({super.key});

  @override
  Widget build(BuildContext context) {
    return StreamBuilder(
      stream: AuthService().authStateChanges,
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return const Scaffold(body: Center(child: CircularProgressIndicator()));
        } else if (snapshot.hasData) {
          // Determine if user or supervisor?
          // For simplicity, we redirect to a 'RoleCheck' or just UserHome
          // and let the UI handle logic. Ideally store role in prefs.
          // We will default to UserHome, which will check DB for role if needed
          // or we can just send to a Role Selector if not set.
          // Here, we'll assume we saved role locally or check DB.
          return const UserHomeScreen(); // Logic to switch to supervisor inside
        } else {
          return const LoginScreen();
        }
      },
    );
  }
}
