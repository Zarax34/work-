import 'package:firebase_auth/firebase_auth.dart';
import 'package:firebase_database/firebase_database.dart';

class AuthService {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final DatabaseReference _db = FirebaseDatabase.instance.ref();

  Stream<User?> get authStateChanges => _auth.authStateChanges();

  User? get currentUser => _auth.currentUser;

  Future<UserCredential> signIn(String email, String password) async {
    return await _auth.signInWithEmailAndPassword(email: email, password: password);
  }

  Future<UserCredential> register(String email, String password, String role) async {
    UserCredential cred = await _auth.createUserWithEmailAndPassword(email: email, password: password);
    // Save role
    if (cred.user != null) {
      await _db.child('users_roles/${cred.user!.uid}').set(role);

      if (role == 'supervisor') {
        await _db.child('supervisors/${cred.user!.uid}/email').set(email);
      } else {
        await _db.child('users/${cred.user!.uid}/email').set(email);
      }
    }
    return cred;
  }

  Future<void> signOut() async {
    await _auth.signOut();
  }
}
