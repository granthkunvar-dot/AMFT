// APK Analysis dummy data - mirrors backend ApkAnalysisResponse shape
export const apkKpiData = [
  { id: 1, title: 'Risk Score', value: '78/100', icon: 'security', iconColor: 'text-error', detail: 'High Risk' },
  { id: 2, title: 'Permissions', value: '8', icon: 'key', iconColor: 'text-primary', detail: '6 dangerous' },
  { id: 3, title: 'Activities', value: '3', icon: 'widgets', iconColor: 'text-secondary', detail: '2 exported' },
  { id: 4, title: 'Services', value: '2', icon: 'miscellaneous_services', iconColor: 'text-error', detail: 'Suspicious' },
  { id: 5, title: 'Receivers', value: '2', icon: 'cell_tower', iconColor: 'text-[#F59E0B]', detail: 'Boot + SMS' },
  { id: 6, title: 'Native Libs', value: '2', icon: 'memory', iconColor: 'text-[#8B5CF6]', detail: 'libhook.so' },
];

export const apkPermissionCategories = [
  { id: 'dangerous', label: 'Dangerous', color: 'text-error', bgColor: 'bg-error/10', borderColor: 'border-error/20', icon: 'dangerous' },
  { id: 'normal', label: 'Normal', color: 'text-secondary', bgColor: 'bg-secondary/10', borderColor: 'border-secondary/20', icon: 'check_circle' },
  { id: 'signature', label: 'Signature', color: 'text-primary', bgColor: 'bg-primary/10', borderColor: 'border-primary/20', icon: 'verified_user' },
];

export const manifestSample = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.suspiciousapp"
    android:versionCode="314"
    android:versionName="3.1.4">

    <uses-sdk android:minSdkVersion="21" android:targetSdkVersion="33" />

    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.READ_SMS" />
    <uses-permission android:name="android.permission.SEND_SMS" />

    <application android:label="System Update Service" android:icon="@mipmap/ic_launcher">
        <activity android:name=".MainActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
        <service android:name=".DataExfilService" android:exported="false" />
        <service android:name=".KeyloggerService" android:exported="false" />
        <receiver android:name=".BootReceiver" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
            </intent-filter>
        </receiver>
    </application>
</manifest>`;
