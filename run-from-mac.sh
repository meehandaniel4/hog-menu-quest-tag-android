#!/bin/sh
# Start Hog Menu on a Quest connected by USB.
# This script only runs the launcher that is already on the Quest. Copy the
# menu files first with install-from-mac.sh. Open Gorilla Tag before running.

set -u

DEVICE_DIR="/storage/emulated/0/Download/hog-menu-quest-tag-android"
DEFAULT_ADB="$HOME/Library/Application Support/MoltenVR/bin/platform-tools/adb"

usage() {
    cat <<'EOF'
Usage: sh run-from-mac.sh [options]

Runs the Hog Menu launcher on a Quest connected by USB, while Gorilla Tag is
open. The menu files must already be on the Quest: copy them first with
sh install-from-mac.sh.

The Quest needs USB debugging on, the "Allow USB debugging?" prompt accepted,
and root.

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

TARGET="com.AnotherAxiom.GorillaTag"
NEED_TARGET=0
for arg in "$@"; do
    if [ "$NEED_TARGET" -eq 1 ]; then
        TARGET="$arg"
        NEED_TARGET=0
    elif [ "$arg" = "--target" ]; then
        NEED_TARGET=1
    fi
done
if [ "$NEED_TARGET" -eq 1 ]; then
    echo "[!] --target needs a value." >&2
    exit 2
fi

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

if ! "$ADB_BIN" shell "su -c id" 2>/dev/null | grep -q 'uid=0'; then
    echo "[!] Root is required on the Quest, and 'su -c id' did not return uid=0." >&2
    exit 1
fi

if ! "$ADB_BIN" shell "test -f '$DEVICE_DIR/run-android.sh'" >/dev/null 2>&1; then
    echo "[!] The menu is not on the Quest yet. Copy it first:" >&2
    echo "    sh install-from-mac.sh" >&2
    exit 1
fi

if ! "$ADB_BIN" shell "su -c 'pidof $TARGET'" 2>/dev/null | tr -d '\r' | grep -Eq '^[0-9]+( [0-9]+)*$'; then
    echo "[!] $TARGET is not running on the Quest." >&2
    echo "    Open Gorilla Tag, wait until it finishes loading, then run this script again." >&2
    exit 1
fi

REMOTE="su -c \"sh '$DEVICE_DIR/run-android.sh'$ARGS\""
if [ "$FOREGROUND" -eq 1 ]; then
    exec "$ADB_BIN" shell -t "$REMOTE"
fi
exec "$ADB_BIN" shell "$REMOTE"
