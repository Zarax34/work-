package com.dailytask.monitor

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.PowerManager
import android.util.Log

class AlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == "com.dailytask.monitor.ALARM_TRIGGER" || intent.action == Intent.ACTION_BOOT_COMPLETED) {
            Log.d("AlarmReceiver", "Alarm Triggered!")

            // Acquire a temporary WakeLock to ensure service starts
            val powerManager = context.getSystemService(Context.POWER_SERVICE) as PowerManager
            val wakeLock = powerManager.newWakeLock(
                PowerManager.PARTIAL_WAKE_LOCK,
                "DailyTaskMonitor::AlarmWakeLock"
            )
            wakeLock.acquire(10 * 1000L) // 10 seconds

            // Start the Foreground Service
            val isLoud = intent.getBooleanExtra("IS_LOUD", true)
            val serviceIntent = Intent(context, AlarmService::class.java).apply {
                putExtra("ALARM_ID", intent.getIntExtra("ALARM_ID", 0))
                putExtra("IS_LOUD", isLoud)
            }

            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
                context.startForegroundService(serviceIntent)
            } else {
                context.startService(serviceIntent)
            }

            wakeLock.release()
        }
    }
}
