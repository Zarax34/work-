import 'package:flutter/material.dart';
import 'package:qr_flutter/qr_flutter.dart';
import 'package:dailytask_monitor/services/auth_service.dart';
import 'package:dailytask_monitor/services/db_service.dart';
import 'package:dailytask_monitor/services/notification_service.dart';
import 'package:dailytask_monitor/screens/settings_screen.dart';

class UserHomeScreen extends StatefulWidget {
  const UserHomeScreen({super.key});

  @override
  State<UserHomeScreen> createState() => _UserHomeScreenState();
}

class _UserHomeScreenState extends State<UserHomeScreen> {
  final AuthService _auth = AuthService();
  final DatabaseService _db = DatabaseService();
  final TextEditingController _taskController = TextEditingController();
  final TextEditingController _startTimeController = TextEditingController();
  TimeOfDay _selectedTime = TimeOfDay.now();

  @override
  Widget build(BuildContext context) {
    final userId = _auth.currentUser?.uid ?? '';

    return Scaffold(
      appBar: AppBar(
        title: const Text("My Tasks"),
        actions: [
          IconButton(
            icon: const Icon(Icons.qr_code),
            onPressed: () => _showQRCode(userId),
          ),
          IconButton(
            icon: const Icon(Icons.settings),
            onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const SettingsScreen())),
          ),
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: () => _auth.signOut().then((_) => Navigator.pushReplacementNamed(context, '/login')),
          )
        ],
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(8.0),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _startTimeController,
                    readOnly: true,
                    decoration: const InputDecoration(labelText: "Start of Day (6:00 AM)"),
                    onTap: () async {
                      TimeOfDay? t = await showTimePicker(context: context, initialTime: const TimeOfDay(hour: 6, minute: 0));
                      if (t != null) {
                        _startTimeController.text = t.format(context);
                        _db.setStartTime(userId, t.format(context));

                        // Schedule Start of Day (Silent Alarm, ID: 1001)
                        final now = DateTime.now();
                        var dt = DateTime(now.year, now.month, now.day, t.hour, t.minute);
                        if (dt.isBefore(now)) dt = dt.add(const Duration(days: 1));

                        NotificationService.scheduleAlarm(1001, dt, isLoud: false);
                      }
                    },
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: StreamBuilder(
               // We would listen to Firebase Database here.
               // For source code generation, we show placeholder UI.
               stream: null,
               builder: (context, snapshot) {
                 return const Center(child: Text("Tasks will load here"));
               },
            ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => _addTaskDialog(userId),
        child: const Icon(Icons.add),
      ),
    );
  }

  void _showQRCode(String userId) {
    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        content: SizedBox(
          width: 200, height: 200,
          child: QrImageView(data: userId),
        ),
      )
    );
  }

  void _addTaskDialog(String userId) {
    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        title: const Text("Add Task"),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
             TextField(controller: _taskController, decoration: const InputDecoration(labelText: "Task Title")),
             ElevatedButton(
               onPressed: () async {
                 TimeOfDay? t = await showTimePicker(context: context, initialTime: TimeOfDay.now());
                 if (t != null) setState(() => _selectedTime = t);
               },
               child: Text("Time: ${_selectedTime.format(context)}")
             )
          ],
        ),
        actions: [
          TextButton(
            onPressed: () {
              // Create Task
              // Convert TimeOfDay to DateTime for alarm scheduling
              final now = DateTime.now();
              final dt = DateTime(now.year, now.month, now.day, _selectedTime.hour, _selectedTime.minute);

              _db.addTask(userId, _taskController.text, dt.toIso8601String(), "", "high");

              // Schedule Alarm via Native (Loud)
              // We use a simplified ID mechanism (hashcode of time for now, ideally unique int from DB)
              NotificationService.scheduleAlarm(dt.millisecondsSinceEpoch ~/ 1000, dt, isLoud: true);

              Navigator.pop(context);
            },
            child: const Text("Save")
          )
        ],
      )
    );
  }
}
