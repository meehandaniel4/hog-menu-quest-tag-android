#!/bin/sh
# Run Hog Menu from a Mac to a Quest connected by USB.
# Copies the current menu files in this folder to the Quest, then starts the
# on-device launcher. No unzip step is needed on the Quest.

set -u

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" 2>/dev/null && pwd)
DEVICE_DIR="/storage/emulated/0/Download/hog-menu-quest-tag-android"
DEFAULT_ADB="$HOME/Library/Application Support/MoltenVR/bin/platform-tools/adb"

usage() {
    cat <<'EOF'
Usage: sh run-from-mac.sh [options]

Copies the menu files in this folder to a Quest connected by USB, then runs
the on-device launcher. The Quest needs USB debugging on and the
"Allow USB debugging?" prompt accepted.

Options:
  --foreground       Keep the injector attached and show logs; Ctrl-C unloads the menu
  --force            Inject even if the launcher already recorded the current process
  --runtime NAME     Frida JavaScript runtime: qjs or v8 (default: qjs)
  --target PACKAGE   Android process/package name (default: com.AnotherAxiom.GorillaTag)
  -h, --help         Show this help

Set ADB to use a different adb binary.
Set ANDROID_SERIAL to pick the Quest when more than one device is connected.
EOF
}

FOREGROUND=0
ARGS=""
for arg in "$@"; do
    case "$arg" in
        -h|--help)
            usage
            exit 0
            ;;
        --foreground)
            FOREGROUND=1
            ;;
    esac
    case "$arg" in
        *[!A-Za-z0-9._/-]*)
            echo "[!] Unsupported characters in option: $arg" >&2
            exit 2
            ;;
    esac
    ARGS="$ARGS $arg"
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

for file in run-android.sh android/run-on-device.sh android/agent.js \
    android/vendor/frida-inject android/vendor/frida-inject.sha256; do
    if [ ! -f "$ROOT_DIR/$file" ]; then
        echo "[!] Missing $file. Run this script from the full menu folder." >&2
        exit 1
    fi
done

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

if ! "$ADB_BIN" shell "su -c id" 2>/dev/null | grep -q 'uid=0'; then
    echo "[!] Root is required on the Quest, and 'su -c id' did not return uid=0." >&2
    exit 1
fi

echo "[*] Removing old menu files on the Quest..."
"$ADB_BIN" shell "rm -rf '$DEVICE_DIR'" || exit 1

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

REMOTE="su -c \"sh '$DEVICE_DIR/run-android.sh'$ARGS\""
if [ "$FOREGROUND" -eq 1 ]; then
    exec "$ADB_BIN" shell -t "$REMOTE"
fi
exec "$ADB_BIN" shell "$REMOTE"
