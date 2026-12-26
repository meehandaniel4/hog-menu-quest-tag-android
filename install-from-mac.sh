#!/bin/sh
# Copy the Hog Menu files from this folder to a Quest connected by USB.
# This script only copies the files. Use run-from-mac.sh to start the menu.

set -u

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" 2>/dev/null && pwd)
DEVICE_DIR="/storage/emulated/0/Download/hog-menu-quest-tag-android"
DEFAULT_ADB="$HOME/Library/Application Support/MoltenVR/bin/platform-tools/adb"

usage() {
    cat <<'EOF'
Usage: sh install-from-mac.sh

Copies the menu files in this folder to a Quest connected by USB. It deletes
the old menu folder on the Quest first, so old files cannot mix with the new
copy. The Quest needs USB debugging on and the "Allow USB debugging?" prompt
accepted.

This script only copies files and does not need root. Open Gorilla Tag, then
run run-from-mac.sh to start the menu.

Set ADB to use a different adb binary.
Set ANDROID_SERIAL to pick the Quest when more than one device is connected.
EOF
}

case "${1:-}" in
    -h|--help)
        usage
        exit 0
        ;;
    "")
        ;;
    *)
        echo "[!] This script takes no options. Use -h for help." >&2
        exit 2
        ;;
esac

for file in run-android.sh android/run-on-device.sh android/agent.js \
    android/vendor/frida-inject android/vendor/frida-inject.sha256; do
    if [ ! -f "$ROOT_DIR/$file" ]; then
        echo "[!] Missing $file. Run this script from the full menu folder." >&2
        exit 1
    fi
done

if [ -n "${ADB:-}" ]; then
    ADB_BIN="$ADB"
elif [ -x "$DEFAULT_ADB" ]; then
    ADB_BIN="$DEFAULT_ADB"
elif command -v adb >/dev/null 2>&1; then
    ADB_BIN=$(command -v adb)
else
    echo "[!] adb was not found. Install Android platform-tools or set ADB=/path/to/adb." >&2
    exit 1
fi

LIST=$("$ADB_BIN" devices 2>/dev/null | awk 'NR>1 && NF>=2')
if [ -z "$LIST" ]; then
    echo "[!] No Quest found." >&2
    echo "    Connect the Quest by USB, turn on USB debugging, and accept" >&2
    echo "    'Allow USB debugging?' in the headset." >&2
    exit 1
fi

READY=$(printf '%s\n' "$LIST" | awk '$2=="device"' | wc -l | tr -d ' ')
if [ "$READY" -eq 0 ]; then
    echo "[!] The Quest is connected but not ready:" >&2
    printf '%s\n' "$LIST" >&2
    echo "    Put on the headset and accept 'Allow USB debugging?'." >&2
    exit 1
fi
if [ "$READY" -gt 1 ] && [ -z "${ANDROID_SERIAL:-}" ]; then
    echo "[!] More than one Android device is connected. Set ANDROID_SERIAL to the Quest serial:" >&2
    printf '%s\n' "$LIST" >&2
    exit 1
fi

echo "[*] Removing old menu files on the Quest..."
"$ADB_BIN" shell "rm -rf '$DEVICE_DIR'" || exit 1

if "$ADB_BIN" shell "test -e '$DEVICE_DIR'" >/dev/null 2>&1; then
    echo "[!] The old menu folder is still at $DEVICE_DIR on the Quest. Nothing was copied." >&2
    exit 1
fi

echo "[*] Copying menu files to the Quest..."
"$ADB_BIN" shell "mkdir -p '$DEVICE_DIR/android/vendor'" || exit 1

copy_file() {
    if ! "$ADB_BIN" push "$ROOT_DIR/$1" "$DEVICE_DIR/$1" >/dev/null; then
        echo "[!] Could not copy $1 to the Quest." >&2
        exit 1
    fi
}

copy_file run-android.sh
copy_file android/run-on-device.sh
copy_file android/agent.js
copy_file android/vendor/frida-inject
copy_file android/vendor/frida-inject.sha256

if ! "$ADB_BIN" shell "test -f '$DEVICE_DIR/run-android.sh'" >/dev/null 2>&1; then
    echo "[!] Copy finished, but run-android.sh is not at $DEVICE_DIR/run-android.sh on the Quest. Try again." >&2
    exit 1
fi

echo "[+] Copied. The menu is at $DEVICE_DIR on the Quest."
echo "[*] Open Gorilla Tag, then run: sh run-from-mac.sh"
