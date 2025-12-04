# DailyTask Monitor (Android)

## Overview
A strict Daily Task Monitor application built with Flutter and Native Android (Kotlin). This app features an "unstoppable" alarm system that requires supervisor approval to dismiss.

**Note:** This project relies on native Android components (`AlarmManager`, `ForegroundService`, `BroadcastReceiver`) to ensure alarms trigger even when the app is killed or in Doze mode.

## Prerequisites
*   **Android Studio** (Latest version recommended)
*   **Flutter SDK**
*   **Firebase Account**

## Setup Instructions

### 1. Firebase Configuration (Critical)
Since this app relies on Firebase Auth, Database, and Messaging, you must link it to your own Firebase project.

1.  Go to [Firebase Console](https://console.firebase.google.com/).
2.  Create a new project.
3.  Add an Android app with the package name: `com.dailytask.monitor`.
4.  Download the `google-services.json` file.
5.  Place the `google-services.json` file in `android/app/`.
6.  **Realtime Database Rules:**
    ```json
    {
      "rules": {
        ".read": true,
        ".write": true
      }
    }
    ```
    *(Note: Secure these rules in production)*.

### 2. Audio Setup
A default alarm sound is generated at `assets/audio/alarm_default.wav`. You can replace this file with any `.mp3` or `.wav` file, but keep the name `alarm_default.wav` or update the code in `AlarmService.kt`.

### 3. Permissions (Android 12/13/14)
The app requests sensitive permissions. On the first launch, or via the Settings screen (to be implemented fully in UI), ensure you grant:
*   **Draw over other apps** (System Alert Window)
*   **Alarms & Reminders** (Schedule Exact Alarm)
*   **Notifications**
*   **Ignore Battery Optimizations** (if prompted)

### 4. Build & Run
1.  Open the project folder in terminal.
2.  Run `flutter pub get`.
3.  Connect an Android device.
4.  Run `flutter run`.

To build an APK:
```bash
flutter build apk --release
```

### 5. Technical Notes & Limitations
*   **Unstoppable Alarm:** The alarm runs in a Foreground Service with `START_STICKY`. The only way to stop it programmatically is via the Supervisor's confirmation.
*   **Force Stop:** If the user goes to Android Settings -> Apps -> Force Stop, the OS **will** kill the service. This is an Android security feature that cannot be bypassed by any app. The README acknowledges this limitation.
*   **Lock Screen:** The `AlarmService` launches a Full-Screen Intent. On Android 10+, this requires `USE_FULL_SCREEN_INTENT` permission and proper setup in `AndroidManifest.xml`, which is included.

### 6. Troubleshooting
*   **Sound not playing:** Check `AlarmService.kt` logs. Ensure the file exists in assets.
*   **Notification not showing:** Verify Notification permissions are granted for the app.
