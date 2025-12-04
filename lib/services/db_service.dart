import 'package:firebase_database/firebase_database.dart';
import 'package:uuid/uuid.dart';

class DatabaseService {
  final DatabaseReference _db = FirebaseDatabase.instance.ref();
  final Uuid _uuid = const Uuid();

  Future<void> addTask(String userId, String title, String time, String description, String urgency) async {
    String taskId = _uuid.v4();
    await _db.child('users/$userId/tasks/$taskId').set({
      'title': title,
      'time': time,
      'description': description,
      'urgency': urgency,
      'status': 'pending',
      'createdAt': ServerValue.timestamp,
    });
  }

  Future<void> setStartTime(String userId, String time) async {
    await _db.child('users/$userId/startTime').set(time);
  }

  Future<void> linkSupervisor(String supervisorId, String userId) async {
    await _db.child('supervisors/$supervisorId/linkedUserId').set(userId);
  }

  Future<void> logEvent(String userId, String taskId, String eventType) async {
    String date = DateTime.now().toIso8601String().split('T')[0];
    await _db.child('users/$userId/logs/$date/$taskId').push().set({
      'event': eventType,
      'timestamp': ServerValue.timestamp,
    });
  }

  Future<void> updateTaskStatus(String userId, String taskId, String status) async {
    await _db.child('users/$userId/tasks/$taskId/status').set(status);
  }
}
