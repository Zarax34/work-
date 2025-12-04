import 'package:flutter/material.dart';
import 'package:dailytask_monitor/services/notification_service.dart';

class AlarmScreen extends StatefulWidget {
  final String taskId;
  const AlarmScreen({super.key, required this.taskId});

  @override
  State<AlarmScreen> createState() => _AlarmScreenState();
}

class _AlarmScreenState extends State<AlarmScreen> with WidgetsBindingObserver {
  bool _waitingForApproval = false;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  // Prevent back button
  Future<bool> _onWillPop() async {
    return false;
  }

  void _markDone() {
    setState(() {
      _waitingForApproval = true;
    });
    // Send FCM to supervisor (Mocked here, real app sends HTTP request or writes to DB to trigger Cloud Function)
    print("Sending approval request for task ${widget.taskId}");

    // Stop sound TEMPORARILY while waiting?
    // "Alarm ... does not stop... only after supervisor confirmation"
    // User requested "If denied, restart immediately".
    // This implies we can pause while waiting.
    NotificationService.stopNativeAlarm();
  }

  @override
  Widget build(BuildContext context) {
    return WillPopScope(
      onWillPop: _onWillPop,
      child: Scaffold(
        backgroundColor: Colors.redAccent,
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.alarm, size: 100, color: Colors.white),
              const SizedBox(height: 20),
              Text("TASK TIME!", style: Theme.of(context).textTheme.headlineLarge?.copyWith(color: Colors.white)),
              const SizedBox(height: 20),
              if (_waitingForApproval)
                const Column(
                  children: [
                    CircularProgressIndicator(color: Colors.white),
                    SizedBox(height: 10),
                    Text("Waiting for Supervisor Approval...", style: TextStyle(color: Colors.white, fontSize: 18))
                  ],
                )
              else
                ElevatedButton(
                  onPressed: _markDone,
                  style: ElevatedButton.styleFrom(
                    padding: const EdgeInsets.symmetric(horizontal: 50, vertical: 20),
                  ),
                  child: const Text("I HAVE COMPLETED THE TASK", style: TextStyle(fontSize: 18)),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
