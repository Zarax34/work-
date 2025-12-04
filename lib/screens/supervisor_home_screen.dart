import 'package:flutter/material.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:dailytask_monitor/services/auth_service.dart';
import 'package:dailytask_monitor/services/db_service.dart';

class SupervisorHomeScreen extends StatefulWidget {
  const SupervisorHomeScreen({super.key});

  @override
  State<SupervisorHomeScreen> createState() => _SupervisorHomeScreenState();
}

class _SupervisorHomeScreenState extends State<SupervisorHomeScreen> {
  final AuthService _auth = AuthService();
  final DatabaseService _db = DatabaseService();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text("Supervisor Dashboard"),
        actions: [
          IconButton(
            icon: const Icon(Icons.qr_code_scanner),
            onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const QRScanScreen())),
          )
        ],
      ),
      body: const Center(
        child: Text("Linked User Tasks will appear here."),
      ),
    );
  }
}

class QRScanScreen extends StatelessWidget {
  const QRScanScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final DatabaseService db = DatabaseService();
    final AuthService auth = AuthService();

    return Scaffold(
      appBar: AppBar(title: const Text("Scan User QR")),
      body: MobileScanner(
        onDetect: (capture) {
          final List<Barcode> barcodes = capture.barcodes;
          for (final barcode in barcodes) {
             if (barcode.rawValue != null) {
                db.linkSupervisor(auth.currentUser!.uid, barcode.rawValue!);
                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Linked Successfully!")));
                Navigator.pop(context);
                break;
             }
          }
        },
      ),
    );
  }
}
