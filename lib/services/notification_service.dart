import 'package:flutter/services.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/material.dart';

class NotificationService {
  static final FlutterLocalNotificationsPlugin _localNotifications = FlutterLocalNotificationsPlugin();
  static const MethodChannel _channel = MethodChannel('com.dailytask.monitor/alarm');

  static Future<void> initialize() async {
    const AndroidInitializationSettings androidSettings = AndroidInitializationSettings('@mipmap/ic_launcher');
    const InitializationSettings settings = InitializationSettings(android: androidSettings);

    await _localNotifications.initialize(settings,
      onDidReceiveNotificationResponse: (details) {
         // Handle local notification tap
      }
    );

    // Request permissions
    await _localNotifications.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()?.requestNotificationsPermission();

    // FCM Setup
    FirebaseMessaging messaging = FirebaseMessaging.instance;
    await messaging.requestPermission(
      alert: true,
      announcement: true,
      badge: true,
      sound: true,
    );

    // Get Token
    String? token = await messaging.getToken();
    print("FCM Token: $token");
    // TODO: Save token to DB in real implementation

    FirebaseMessaging.onMessage.listen((RemoteMessage message) {
      // Handle foreground message
      print("Received message: ${message.data}");

      if (message.data['action'] == 'DENY') {
         // Supervisor Denied: RESTART ALARM IMMEDIATELY
         scheduleAlarm(DateTime.now().millisecondsSinceEpoch ~/ 1000, DateTime.now(), isLoud: true);
      }

      if (message.data['type'] == 'alarm_response') {
         // Supervisor clicked Yes/No
         // We should broadcast this to the UI or Alarm Screen
      }
    });
  }

  static Future<void> setupInteractedMessage(GlobalKey<NavigatorState> navigatorKey) async {
    RemoteMessage? initialMessage = await FirebaseMessaging.instance.getInitialMessage();
    if (initialMessage != null) {
      _handleMessage(initialMessage, navigatorKey);
    }

    FirebaseMessaging.onMessageOpenedApp.listen((RemoteMessage message) {
       _handleMessage(message, navigatorKey);
    });
  }

  static void _handleMessage(RemoteMessage message, GlobalKey<NavigatorState> navigatorKey) {
      // Navigate based on message
      if (message.data['screen'] == 'alarm') {
          navigatorKey.currentState?.pushNamed('/alarm_screen', arguments: {'taskId': message.data['taskId']});
      }
  }

  // Use Native Code for Scheduling Exact Alarms
  static Future<void> scheduleAlarm(int id, DateTime dateTime, {bool isLoud = true}) async {
    try {
      await _channel.invokeMethod('scheduleAlarm', {
        'id': id,
        'timestamp': dateTime.millisecondsSinceEpoch,
        'isLoud': isLoud,
      });
    } on PlatformException catch (e) {
      print("Failed to schedule alarm: ${e.message}");
    }
  }

  static Future<void> stopNativeAlarm() async {
    try {
      await _channel.invokeMethod('stopAlarmService');
    } on PlatformException catch (e) {
      print("Failed to stop alarm: ${e.message}");
    }
  }
}
