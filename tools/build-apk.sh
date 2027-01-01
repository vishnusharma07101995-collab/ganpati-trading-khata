#!/usr/bin/env bash
# Builds the APK with the Debian/Ubuntu Android tools (no Gradle, no downloads beyond apt):
#   sudo apt-get install -y openjdk-17-jdk-headless aapt apksigner zipalign dalvik-exchange android-sdk-platform-23
# Signing: set KEYSTORE and KEYSTORE_PASS to use your own key; otherwise a throwaway key is made.
set -euo pipefail
cd "$(dirname "$0")/.."
ANDROID_JAR="${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}"
VERSION_CODE="${VERSION_CODE:-1}"
OUT=build
rm -rf "$OUT" && mkdir -p "$OUT/res" "$OUT/classes" "$OUT/gen"

aapt2 compile --dir app/res -o "$OUT/res/res.zip"
aapt2 link -o "$OUT/base.apk" -I "$ANDROID_JAR" --manifest app/AndroidManifest.xml \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "$VERSION_CODE" --version-name "1.$VERSION_CODE" \
  -A app/assets --java "$OUT/gen" "$OUT/res/res.zip"
# dx cannot read lambdas, so the sources use anonymous classes and compile to Java 8 bytecode.
javac --release 8 -encoding UTF-8 -classpath "$ANDROID_JAR" -d "$OUT/classes" $(find app/java "$OUT/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output="$OUT/classes.dex" "$OUT/classes"
(cd "$OUT" && zip -q base.apk classes.dex)
zipalign -f -p 4 "$OUT/base.apk" "$OUT/aligned.apk"

if [ -z "${KEYSTORE:-}" ]; then
  KEYSTORE="$OUT/test.keystore"; KEYSTORE_PASS=android
  keytool -genkeypair -keystore "$KEYSTORE" -storepass android -keypass android -alias khata \
    -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Test build" >/dev/null 2>&1
fi
apksigner sign --ks "$KEYSTORE" --ks-pass "pass:$KEYSTORE_PASS" --ks-key-alias khata \
  --out "$OUT/ganpati-khata.apk" "$OUT/aligned.apk"
apksigner verify "$OUT/ganpati-khata.apk"
echo "Built $OUT/ganpati-khata.apk"
