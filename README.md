# Hog Menu — Rooted Android On-Device Edition

This package adapts the **Hog Menu** Frida project so it can be launched **directly from a rooted ARM64 Android/Meta Quest device**. After copying the package to the device, you do not need a PC, an ADB-over-Wi-Fi connection, a Python Frida client, or a running `frida-server`.

Hog Menu uses a modified build of [frida-il2cpp-bridge](https://github.com/vfsfitvnm/frida-il2cpp-bridge).

> **Important:** This package does not root a device or bypass firmware restrictions. It assumes the device is already rooted and that `su` works in Termux. Use it only on hardware and software you are authorized to modify. Game modifications can cause crashes, data loss, or account sanctions. The included menu is old and may not match the latest Gorilla Tag classes or methods.

## What changed

The original `run.bat` launches a Frida client on a Windows computer and connects to the headset. This edition adds:

- `run-android.sh`, an on-device launcher for Termux or another Android shell;
- an official **Frida 17.18.0 Android ARM64 `frida-inject`** binary;
- `android/agent.js`, which combines the IL2CPP bridge and transpiled TypeScript menu in the required load order;
- process, root, architecture, integrity, and duplicate-injection checks;
- an optional foreground diagnostics mode;
- reproducible build and static-check scripts.

## Requirements

| Requirement | Details |
|---|---|
| Device | ARM64 Android device or Meta Quest headset |
| Root | A working `su` command available to the shell |
| Terminal | Termux is recommended; use a current F-Droid or GitHub build rather than the obsolete Play Store build |
| Game | Gorilla Tag installed as `com.AnotherAxiom.GorillaTag` |
| External computer | Needed only to transfer the ZIP if you cannot download it directly on the device |

## Install on the device

1. Put `hog-menu-quest-tag-android.zip` in the device's **Downloads** folder.
2. Open Termux and grant shared-storage access if you have not done so:

   ```sh
   termux-setup-storage
   ```

3. Install `unzip` and extract the package in the device's **Download** folder:

   ```sh
   pkg update
   pkg install unzip
   cd /storage/emulated/0/Download
   unzip hog-menu-quest-tag-android.zip
   ```

   This creates the folder `/storage/emulated/0/Download/hog-menu-quest-tag-android`.

4. Verify that Termux can obtain root:

   ```sh
   su -c id
   ```

   The output must contain `uid=0`. If it does not, fix root access before continuing.

## Run completely on-device

1. Start Gorilla Tag and wait until the game has finished loading.
2. Return to Termux without closing the game.
3. Run the launcher with the full path:

   ```sh
   su -c "sh '/storage/emulated/0/Download/hog-menu-quest-tag-android/run-android.sh'"
   ```

A successful launch ends with:

```text
[+] Injection complete. The menu remains loaded until Gorilla Tag exits.
```

The launcher copies the executable and combined agent to `/data/local/tmp/hog-menu-quest-tag`, attaches to the running Gorilla Tag process, eternalizes the agent, and exits. **Do not start `frida-server` for this launch method.**

You must run the launcher again each time Gorilla Tag starts a new process.

## Run from a Mac with USB

If the Quest is connected to a Mac by USB, you do not need Termux or the unzip step. Two scripts do the two steps: one copies the menu files, and one starts the menu.

1. Connect the Quest by USB and accept **Allow USB debugging?** in the headset.
2. In a terminal in this folder, copy the menu files to the Quest:

   ```sh
   sh install-from-mac.sh
   ```

   This script deletes the old menu folder `/storage/emulated/0/Download/hog-menu-quest-tag-android` on the Quest first, so old files cannot mix with the new copy. It only copies files. It does not start the menu and does not need root.
3. Open Gorilla Tag on the Quest and wait until the game has finished loading.
4. Start the menu from the Mac:

   ```sh
   sh run-from-mac.sh
   ```

   This script only runs the launcher that is already on the Quest. It does not copy files. It checks that the Quest has root, that the menu files are on the Quest, and that Gorilla Tag is open.

All options of `android/run-on-device.sh` work, for example:

```sh
sh run-from-mac.sh --foreground
```

Both scripts use `adb` from the MoltenVR platform-tools folder if it exists, or `adb` from `PATH`. Set `ADB=/path/to/adb` to use a different one. Set `ANDROID_SERIAL` if more than one device is connected.

## Mac app (Hog Menu Helper)

`mac-app/Hog Menu Helper.app` is a simple Mac app for the same USB steps, with buttons. It works with any menu, not only this one:

1. **Connect your Quest.** Connect by USB, accept **Allow USB debugging?**, then press **Refresh**. The app shows the headset, root state, and whether Gorilla Tag is running.
2. **Root the Quest (one time).** Press **Install Tiramisu (root tool)**. The app downloads the Tiramisu APK from its GitHub releases and installs it on the Quest. Then open Tiramisu in the headset (**Unknown Sources**), press **Root**, and allow superuser for shell in SukiSU Nova. Tiramisu is a kernel root tool from another project. It changes your headset, so use it at your own risk. Press **Refresh** when root works.
3. **Choose your menu.** Press **Choose ZIP...** or **Choose Folder...**. The app sets **Name on Quest** and **Script to run** from the files. Change them if you want another name or script.
4. **Copy to Quest.** The app deletes the old folder with that name on the Quest first, so old files cannot mix with the new copy. Then the files go to `/storage/emulated/0/Download/<name>`.
5. **Run it.** Open Gorilla Tag, then press **Inject over USB**. This runs `su -c "sh '/storage/emulated/0/Download/<name>/<script>'"` on the Quest. **Copy Command** copies that command so you can paste it in Termux instead.

Extras in **Extra options** are added to the command, for example `--foreground` for this launcher. To rebuild the app from its source, run `sh mac-app/build.sh`.

## Diagnostics and options

Keep the injector attached so logs stay visible:

```sh
su -c "sh '/storage/emulated/0/Download/hog-menu-quest-tag-android/run-android.sh' --foreground"
```

In foreground mode, pressing **Ctrl+C** detaches and unloads the injected script. Closing or restarting Gorilla Tag also unloads it.

If QuickJS reports a script-runtime issue, retry after restarting the game with V8:

```sh
su -c "sh '/storage/emulated/0/Download/hog-menu-quest-tag-android/run-android.sh' --runtime v8"
```

Other options:

```text
--target PACKAGE   Override the target package/process name
--force            Bypass this launcher's duplicate-process guard
-h, --help         Show command help
```

Avoid `--force` unless the previous attempt failed before loading the agent. Hooking the same game methods twice may crash the process.

## Troubleshooting

| Symptom | Action |
|---|---|
| `Root is required` | Run `su -c id`. The result must show `uid=0`; grant Termux root permission in the device's root manager if applicable. |
| `Gorilla Tag is not running` | Launch the game, wait for it to finish loading, and retry. Confirm the process with `su -c 'pidof com.AnotherAxiom.GorillaTag'`. |
| `Permission denied` when starting the shell script | Invoke it with `sh` exactly as shown. Android shared storage is commonly mounted `noexec`. |
| `Unable to load SELinux policy` or an attach denial | The active root solution or firmware is blocking `ptrace`. This package cannot repair the root method or device policy. |
| JavaScript/IL2CPP class or method error | The menu no longer matches the installed game version. The on-device launcher is working, but `gtag.ts` needs to be updated for that game build. |
| Game closes during injection | Restart the game and try `--foreground` to capture the first error. Do not use `--force` on an already-hooked process. |
| Wrong CPU architecture | This package contains only the ARM64 Android injector used by Quest 3/3S-class devices. |

## Rebuild the combined agent on a computer

Rebuilding is only necessary after editing `gtag.ts` or `frida-il2cpp-bridge.js`. It is not required on the Android device.

```sh
npm install
npm run check
```

`npm run check` rebuilds `android/agent.js`, checks its JavaScript syntax, validates the Android shell scripts, confirms that the bundled injector is ARM64, and verifies its SHA-256 digest.

## Files

| Path | Purpose |
|---|---|
| `run-android.sh` | Convenient on-device entry point |
| `install-from-mac.sh` | Copies the menu files to the Quest over USB and deletes the old menu folder first |
| `run-from-mac.sh` | Runs the on-device launcher on the Quest over USB while Gorilla Tag is open |
| `mac-app/HogHelper.swift` | Source of the Mac helper app (root, copy and inject with buttons) |
| `mac-app/build.sh` | Builds `mac-app/Hog Menu Helper.app` |
| `android/run-on-device.sh` | Rooted Android launcher and checks |
| `android/agent.js` | Generated single-file Frida agent |
| `android/vendor/frida-inject` | Official Frida 17.18.0 Android ARM64 injector |
| `gtag.ts` | Original editable menu source |
| `frida-il2cpp-bridge.js` | Existing bundled IL2CPP bridge |
| `scripts/build-agent.sh` | Rebuilds the generated agent |
| `scripts/check.sh` | Runs static validation |
| `run.bat` | Preserved original Windows/host launch method |

Frida binary provenance, hashes, and licensing are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
