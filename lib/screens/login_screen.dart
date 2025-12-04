import 'package:flutter/material.dart';
import 'package:dailytask_monitor/services/auth_service.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final AuthService _auth = AuthService();
  final TextEditingController _emailController = TextEditingController();
  final TextEditingController _passController = TextEditingController();
  bool _isSupervisor = false;

  void _login() async {
    try {
      await _auth.signIn(_emailController.text, _passController.text);
      if (mounted) {
        Navigator.pushReplacementNamed(context, _isSupervisor ? '/supervisor_home' : '/user_home');
      }
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text("Login Failed: $e")));
    }
  }

  void _register() async {
     try {
      await _auth.register(_emailController.text, _passController.text, _isSupervisor ? 'supervisor' : 'user');
      if (mounted) {
        Navigator.pushReplacementNamed(context, _isSupervisor ? '/supervisor_home' : '/user_home');
      }
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text("Register Failed: $e")));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("DailyTask Monitor")),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            TextField(controller: _emailController, decoration: const InputDecoration(labelText: "Email")),
            TextField(controller: _passController, decoration: const InputDecoration(labelText: "Password"), obscureText: true),
            Row(
              children: [
                const Text("Login as Supervisor"),
                Switch(value: _isSupervisor, onChanged: (v) => setState(() => _isSupervisor = v)),
              ],
            ),
            const SizedBox(height: 20),
            ElevatedButton(onPressed: _login, child: const Text("Login")),
            TextButton(onPressed: _register, child: const Text("Register")),
          ],
        ),
      ),
    );
  }
}
