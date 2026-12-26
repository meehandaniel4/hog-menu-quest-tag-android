#!/bin/sh
# Build the "Hog Menu Helper.app" Mac app from HogHelper.swift.
# Needs the macOS Command Line Tools (swiftc and codesign).

set -eu

HERE=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
APP="$HERE/Hog Menu Helper.app"

rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"

cat > "$APP/Contents/Info.plist" <<'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleName</key><string>Hog Menu Helper</string>
    <key>CFBundleDisplayName</key><string>Hog Menu Helper</string>
    <key>CFBundleIdentifier</key><string>com.iidk.hog-menu-helper</string>
    <key>CFBundleExecutable</key><string>HogMenuHelper</string>
    <key>CFBundlePackageType</key><string>APPL</string>
    <key>CFBundleShortVersionString</key><string>1.0</string>
    <key>CFBundleVersion</key><string>1</string>
    <key>LSMinimumSystemVersion</key><string>13.0</string>
    <key>NSHighResolutionCapable</key><true/>
    <key>NSPrincipalClass</key><string>NSApplication</string>
</dict>
</plist>
EOF

xcrun swiftc -O -parse-as-library -swift-version 5 -target arm64-apple-macos13.0 \
    -framework SwiftUI -framework AppKit -framework UniformTypeIdentifiers \
    "$HERE/HogHelper.swift" -o "$APP/Contents/MacOS/HogMenuHelper"

codesign --force --sign - "$APP"
echo "Built: $APP"
