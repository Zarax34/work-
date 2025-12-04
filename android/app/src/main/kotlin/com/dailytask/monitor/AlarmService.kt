package com.dailytask.monitor

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.res.AssetFileDescriptor
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import java.io.File
import java.io.FileInputStream

class AlarmService : Service() {
    private var mediaPlayer: MediaPlayer? = null
    private val CHANNEL_ID = "ALARM_SERVICE_CHANNEL"

    override fun onCreate() {
        super.onCreate()
        createNotificationChannel()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val alarmId = intent?.getIntExtra("ALARM_ID", 0) ?: 0
        val isLoud = intent?.getBooleanExtra("IS_LOUD", true) ?: true

        // 1. Launch Full Screen Activity
        launchFullScreenActivity(alarmId)

        // 2. Play Sound (Looping) if Loud
        if (isLoud) {
            playSound()
        }

        // 3. Show Foreground Notification
        val notification = createNotification(alarmId, isLoud)
        startForeground(1, notification)

        // START_STICKY ensures service restarts if killed
        return START_STICKY
    }

    private fun launchFullScreenActivity(alarmId: Int) {
        val activityIntent = Intent(this, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
            putExtra("route", "alarm_screen")
            putExtra("alarmId", alarmId)
        }
        startActivity(activityIntent)
    }

    private fun playSound() {
        if (mediaPlayer != null && mediaPlayer!!.isPlaying) return

        try {
            mediaPlayer = MediaPlayer()
            val audioAttributes = AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ALARM)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build()

            mediaPlayer?.setAudioAttributes(audioAttributes)
            mediaPlayer?.isLooping = true

            // Load from assets
            val assetManager = applicationContext.assets
            // Flutter assets are under "flutter_assets/" inside the APK assets
            val afd = assetManager.openFd("flutter_assets/assets/audio/alarm_default.wav")
            mediaPlayer?.setDataSource(afd.fileDescriptor, afd.startOffset, afd.length)

            mediaPlayer?.prepare()
            mediaPlayer?.start()
        } catch (e: Exception) {
            e.printStackTrace()
            // Fallback to system alarm sound
            try {
                mediaPlayer?.reset()
                val alert = android.provider.Settings.System.DEFAULT_ALARM_ALERT_URI
                mediaPlayer?.setDataSource(applicationContext, alert)
                mediaPlayer?.prepare()
                mediaPlayer?.start()
            } catch (e2: Exception) {
                e2.printStackTrace()
            }
        }
    }

    private fun createNotification(alarmId: Int, isLoud: Boolean): Notification {
        val notificationIntent = Intent(this, MainActivity::class.java).apply {
             flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
             putExtra("route", "alarm_screen")
             putExtra("alarmId", alarmId)
        }

        val pendingIntent = PendingIntent.getActivity(
            this, 0, notificationIntent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )

        val title = if (isLoud) "TASK ALARM TRIGGERED" else "Start of Day"
        val text = if (isLoud) "Complete your task now! Approval required." else "Please enter your tasks for the day."

        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle(title)
            .setContentText(text)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setFullScreenIntent(pendingIntent, true)
            .setOngoing(true)
            .build()
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val serviceChannel = NotificationChannel(
                CHANNEL_ID,
                "Alarm Service Channel",
                NotificationManager.IMPORTANCE_HIGH
            )
            serviceChannel.setSound(null, null) // Sound played by MediaPlayer
            val manager = getSystemService(NotificationManager::class.java)
            manager.createNotificationChannel(serviceChannel)
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        mediaPlayer?.stop()
        mediaPlayer?.release()
        mediaPlayer = null
    }

    override fun onBind(intent: Intent?): IBinder? {
        return null
    }
}
