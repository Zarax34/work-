import 'package:flutter/material.dart';
import 'package:permission_handler/permission_handler.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  Future<void> _requestPermission(Permission permission, BuildContext context) async {
    final status = await permission.request();
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text("Status: $status")));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Settings & Permissions")),
      body: ListView(
        children: [
          ListTile(
            title: const Text("Request Notification Permission"),
            onTap: () => _requestPermission(Permission.notification, context),
          ),
          ListTile(
            title: const Text("Request Schedule Exact Alarm"),
            onTap: () => _requestPermission(Permission.scheduleExactAlarm, context),
          ),
          ListTile(
            title: const Text("Request Ignore Battery Optimization"),
            onTap: () => _requestPermission(Permission.ignoreBatteryOptimizations, context),
          ),
          ListTile(
            title: const Text("Request System Alert Window (Overlay)"),
            onTap: () => _requestPermission(Permission.systemAlertWindow, context),
          ),
        ],
      ),
    );
  }
}
