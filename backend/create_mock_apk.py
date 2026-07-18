import zipfile
from pathlib import Path

out_apk = Path("d:/DF Dashboard/mock_app.apk")

with zipfile.ZipFile(out_apk, 'w') as z:
    # Create mock AXML strings encoded in UTF-16
    axml_strings = [
        "com.example.suspiciousapp",
        "MainActivity",
        "DataExfilService",
        "BootReceiver",
        "android.permission.INTERNET",
        "android.permission.READ_SMS",
        "android.permission.SEND_SMS",
        "android.permission.CAMERA",
        "android.permission.RECORD_AUDIO",
        "android.permission.ACCESS_FINE_LOCATION"
    ]
    axml_content = "\x00".join(axml_strings).encode('utf-16')
    z.writestr("AndroidManifest.xml", axml_content)
    z.writestr("META-INF/CERT.RSA", b"MOCK_CERTIFICATE_SIGNING_DATA")

print("Generated mock APK at", out_apk)
