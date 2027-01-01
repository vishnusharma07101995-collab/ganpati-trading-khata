# गणपति खाता — Ganpati Trading Company

Offline khata book for Android 7.0+. Hindi and English.

- Customers: add, edit, delete (recycle bin), search
- Credit and payment entries with date, note and bill photo
- Automatic SMS on each entry; one-tap WhatsApp message and reminder
- UPI payment QR for any amount, shared to WhatsApp
- PDF statement, PIN lock, backup and restore
- No internet permission: records stay on the phone

## Build
See `tools/build-apk.sh`. Tests: `node --test test/*.test.js`.

GitHub Actions builds a **test APK** signed with a throwaway key. It cannot update an app
installed from a release APK. For updates, sign with the owner's release key:

    KEYSTORE=/path/ganpati-release.keystore KEYSTORE_PASS=... VERSION_CODE=2 ./tools/build-apk.sh

Never commit the keystore or its password.

QR library: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase, MIT.
