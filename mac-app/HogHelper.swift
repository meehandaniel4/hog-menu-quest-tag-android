import SwiftUI
import AppKit
import UniformTypeIdentifiers

let deviceDownloadDir = "/storage/emulated/0/Download"
let gorillaPackage = "com.AnotherAxiom.GorillaTag"
let tiramisuReleasesAPI = "https://api.github.com/repos/justbytee/tiramisu/releases?per_page=5"

struct ProcResult {
    let status: Int32
    let output: String
}

final class AppState: ObservableObject {
    @Published var adbText = "adb: checking..."
    @Published var deviceText = "Checking..."
    @Published var rootText = "Checking..."
    @Published var gameText = "Checking..."
    @Published var log = ""
    @Published var busy = false
    @Published var running = false
    @Published var sourceLabel = "No ZIP or folder selected yet"
    @Published var folderName = ""
    @Published var scriptName = ""
    @Published var extraOptions = ""
    @Published var hasSource = false

    private var adbPath: String?
    private var serial: String?
    private(set) var ready = false
    private(set) var rooted = false
    private var stagingDir: String?
    private var activeProcess: Process?
    let fm = FileManager.default

    private let nameAllowed = CharacterSet(charactersIn: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ._-")
    private let scriptAllowed = CharacterSet(charactersIn: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ._/-")
    private let extraAllowed = CharacterSet(charactersIn: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ._/=:-")

    // MARK: - Basics

    func ui(_ block: @escaping () -> Void) {
        DispatchQueue.main.async(execute: block)
    }

    func logLine(_ line: String) {
        ui { self.log += line + "\n" }
    }

    func clearLog() {
        log = ""
    }

    func workDir() -> String {
        let dir = NSTemporaryDirectory() + "HogMenuHelper"
        try? fm.createDirectory(atPath: dir, withIntermediateDirectories: true)
        return dir
    }

    func findAdb() -> String? {
        let env = ProcessInfo.processInfo.environment
        var candidates: [String] = []
        if let custom = env["ADB"], !custom.isEmpty { candidates.append(custom) }
        candidates.append(NSHomeDirectory() + "/Library/Application Support/MoltenVR/bin/platform-tools/adb")
        candidates.append("/opt/homebrew/bin/adb")
        candidates.append("/usr/local/bin/adb")
        candidates.append("/usr/bin/adb")
        for c in candidates where fm.isExecutableFile(atPath: c) { return c }
        return nil
    }

    func runProc(_ path: String, _ args: [String], onOutput: ((String) -> Void)? = nil) -> ProcResult {
        let p = Process()
        p.executableURL = URL(fileURLWithPath: path)
        p.arguments = args
        let outPipe = Pipe()
        let errPipe = Pipe()
        p.standardOutput = outPipe
        p.standardError = errPipe
        let lock = NSLock()
        var data = Data()
        let handle: (FileHandle) -> Void = { h in
            let d = h.availableData
            if d.isEmpty { return }
            lock.lock()
            data.append(d)
            lock.unlock()
            if let onOutput, let s = String(data: d, encoding: .utf8) { onOutput(s) }
        }
        outPipe.fileHandleForReading.readabilityHandler = handle
        errPipe.fileHandleForReading.readabilityHandler = handle
        do {
            try p.run()
        } catch {
            outPipe.fileHandleForReading.readabilityHandler = nil
            errPipe.fileHandleForReading.readabilityHandler = nil
            return ProcResult(status: -1, output: "Could not start \(path): \(error.localizedDescription)")
        }
        p.waitUntilExit()
        outPipe.fileHandleForReading.readabilityHandler = nil
        errPipe.fileHandleForReading.readabilityHandler = nil
        for pipe in [outPipe, errPipe] {
            let d = pipe.fileHandleForReading.readDataToEndOfFile()
            if !d.isEmpty {
                lock.lock()
                data.append(d)
                lock.unlock()
            }
        }
        return ProcResult(status: p.terminationStatus, output: String(data: data, encoding: .utf8) ?? "")
    }

    private func runAdb(_ args: [String], onOutput: ((String) -> Void)? = nil) -> ProcResult {
        guard let adbPath else { return ProcResult(status: -1, output: "adb not found") }
        var full = args
        if let serial, !args.isEmpty, !args.contains("-s") { full = ["-s", serial] + args }
        return runProc(adbPath, full, onOutput: onOutput)
    }

    private func startJob(_ body: @escaping (AppState) -> Void) {
        ui { self.busy = true }
        DispatchQueue.global(qos: .userInitiated).async {
            body(self)
            self.ui { self.busy = false }
        }
    }

    // MARK: - Device status

    func refresh() {
        if busy || running { return }
        startJob { state in
            state.ui {
                state.deviceText = "Checking..."
                state.rootText = "Checking..."
                state.gameText = "Checking..."
            }
            guard let adbBin = state.findAdb() else {
                state.adbPath = nil
                state.serial = nil
                state.ready = false
                state.rooted = false
                state.ui {
                    state.adbText = "adb: not found"
                    state.deviceText = "adb was not found. Install Android platform-tools, or set ADB=/path/to/adb."
                    state.rootText = "-"
                    state.gameText = "-"
                }
                return
            }
            state.adbPath = adbBin
            let devs = state.runProc(adbBin, ["devices"])
            var readySerials: [String] = []
            var unauthorized = false
            for line in devs.output.split(separator: "\n").dropFirst() {
                let parts = line.split(whereSeparator: { $0 == " " || $0 == "\t" }).map(String.init)
                guard parts.count >= 2 else { continue }
                if parts[1] == "device" {
                    readySerials.append(parts[0])
                } else if parts[1] == "unauthorized" {
                    unauthorized = true
                }
            }
            let envSerial = ProcessInfo.processInfo.environment["ANDROID_SERIAL"] ?? ""
            var chosen: String?
            if !envSerial.isEmpty, readySerials.contains(envSerial) {
                chosen = envSerial
            } else {
                chosen = readySerials.first
            }
            guard let chosen else {
                state.serial = nil
                state.ready = false
                state.rooted = false
                let msg = unauthorized
                    ? "Quest found, but USB debugging is not allowed. Put on the headset and tap Allow."
                    : "No Quest connected. Connect by USB and accept 'Allow USB debugging?'."
                state.ui {
                    state.adbText = "adb: \(adbBin)"
                    state.deviceText = msg
                    state.rootText = "-"
                    state.gameText = "-"
                }
                return
            }
            state.serial = chosen
            state.ready = true
            let model = state.runAdb(["shell", "getprop ro.product.model"]).output.trimmingCharacters(in: .whitespacesAndNewlines)
            let release = state.runAdb(["shell", "getprop ro.build.version.release"]).output.trimmingCharacters(in: .whitespacesAndNewlines)
            let isRoot = state.runAdb(["shell", "su -c id"]).output.contains("uid=0")
            state.rooted = isRoot
            let pid = state.runAdb(["shell", "pidof \(gorillaPackage)"]).output.trimmingCharacters(in: .whitespacesAndNewlines)
            let gameOn = !pid.isEmpty && Int(pid.split(separator: " ").first ?? "") != nil
            let devText = model.isEmpty
                ? "Quest connected (\(chosen))"
                : "\(model), Android \(release) (\(chosen))"
            state.ui {
                state.adbText = "adb: \(adbBin)"
                state.deviceText = devText
                state.rootText = isRoot ? "Yes, root works" : "No. Use step 2 to root the Quest."
                state.gameText = gameOn ? "Running" : "Not running. Open Gorilla Tag first."
            }
            if readySerials.count > 1 {
                state.logLine("[*] More than one device is connected. Using \(chosen). Set ANDROID_SERIAL to pick another.")
            }
        }
    }

    // MARK: - Root (Tiramisu)

    func installTiramisu() {
        if busy || running { return }
        startJob { state in
            guard state.serial != nil else {
                state.logLine("[!] No Quest connected. Connect it and press Refresh.")
                return
            }
            state.logLine("[*] Looking up the latest Tiramisu release...")
            let api = state.runProc("/usr/bin/curl", ["-fsSL", tiramisuReleasesAPI])
            guard api.status == 0,
                  let json = try? JSONSerialization.jsonObject(with: Data(api.output.utf8)) as? [[String: Any]] else {
                state.logLine("[!] Could not read the Tiramisu release list from GitHub.")
                return
            }
            var downloadURL: String?
            outer: for rel in json {
                guard let assets = rel["assets"] as? [[String: Any]] else { continue }
                for asset in assets {
                    let name = (asset["name"] as? String ?? "").lowercased()
                    if name.hasSuffix(".apk"), let url = asset["browser_download_url"] as? String {
                        downloadURL = url
                        break outer
                    }
                }
            }
            guard let downloadURL else {
                state.logLine("[!] No Tiramisu APK was found in the GitHub releases.")
                return
            }
            let dest = state.workDir() + "/tiramisu.apk"
            state.logLine("[*] Downloading Tiramisu (about 130 MB). This can take a few minutes...")
            let dl = state.runProc("/usr/bin/curl", ["-fL", "-sS", "--retry", "2", "-o", dest, downloadURL])
            guard dl.status == 0, state.fm.fileExists(atPath: dest) else {
                state.logLine("[!] Download failed: \(dl.output.trimmingCharacters(in: .whitespacesAndNewlines))")
                return
            }
            state.installApk(dest)
        }
    }

    func pickTiramisuAPK() {
        if busy || running { return }
        let panel = NSOpenPanel()
        panel.title = "Choose the Tiramisu APK"
        panel.allowsMultipleSelection = false
        guard panel.runModal() == .OK, let url = panel.url else { return }
        startJob { state in
            guard state.serial != nil else {
                state.logLine("[!] No Quest connected. Connect it and press Refresh.")
                return
            }
            state.installApk(url.path)
        }
    }

    func installApk(_ path: String) {
        logLine("[*] Installing Tiramisu on the Quest...")
        let before = packages()
        let res = runAdb(["install", "-r", path])
        let out = res.output.trimmingCharacters(in: .whitespacesAndNewlines)
        guard res.status == 0, out.contains("Success") else {
            logLine("[!] Install failed: \(out)")
            return
        }
        logLine("[*] Tiramisu is installed.")
        let after = packages()
        let newPackages = after.subtracting(before)
        var pkg = newPackages.first(where: { $0.lowercased().contains("tira") }) ?? newPackages.sorted().first
        if pkg == nil {
            pkg = after.first(where: { $0.lowercased().contains("tiramisu") })
        }
        if let pkg {
            let launch = runAdb(["shell", "monkey -p \(pkg) -c android.intent.category.LAUNCHER 1"])
            if launch.status == 0, !launch.output.contains("aborted") {
                logLine("[*] Opened \(pkg) in the headset.")
            } else {
                logLine("[*] Open Tiramisu from Unknown Sources in the headset.")
            }
        } else {
            logLine("[*] Open Tiramisu from Unknown Sources in the headset.")
        }
        logLine("")
        logLine("Finish root in the headset:")
        logLine("1. In Tiramisu, pair with the headset as the app shows.")
        logLine("2. Open the Root tab and press Root. The headset can restart for this.")
        logLine("3. When SukiSU Nova asks, allow superuser for shell.")
        logLine("4. Come back here and press Refresh. Root should say Yes.")
    }

    private func packages() -> Set<String> {
        let res = runAdb(["shell", "pm list packages -3"])
        var set = Set<String>()
        for line in res.output.split(separator: "\n") {
            let s = line.trimmingCharacters(in: .whitespacesAndNewlines)
            if s.hasPrefix("package:") { set.insert(String(s.dropFirst("package:".count))) }
        }
        return set
    }

    // MARK: - Menu source

    func chooseZip() {
        if busy || running { return }
        let panel = NSOpenPanel()
        panel.title = "Choose a menu ZIP file"
        panel.allowedContentTypes = [UTType.zip]
        panel.allowsMultipleSelection = false
        guard panel.runModal() == .OK, let url = panel.url else { return }
        startJob { state in
            state.loadZip(url)
        }
    }

    func chooseFolder() {
        if busy || running { return }
        let panel = NSOpenPanel()
        panel.title = "Choose a menu folder"
        panel.canChooseDirectories = true
        panel.canChooseFiles = false
        panel.allowsMultipleSelection = false
        guard panel.runModal() == .OK, let url = panel.url else { return }
        startJob { state in
            state.loadFolder(url)
        }
    }

    private func cleanName(_ name: String) -> String {
        var out = ""
        for s in name.unicodeScalars {
            if nameAllowed.contains(s) {
                out.unicodeScalars.append(s)
            } else {
                out.append("_")
            }
        }
        let trimmed = out.trimmingCharacters(in: .whitespaces)
        return trimmed.isEmpty ? "menu" : trimmed
    }

    func loadZip(_ url: URL) {
        let dir = workDir() + "/extract-" + UUID().uuidString
        let res = runProc("/usr/bin/unzip", ["-q", "-o", url.path, "-d", dir])
        guard res.status == 0 else {
            logLine("[!] Could not unzip \(url.lastPathComponent): \(res.output.trimmingCharacters(in: .whitespacesAndNewlines))")
            return
        }
        var sourceDir = dir
        let items = ((try? fm.contentsOfDirectory(atPath: dir)) ?? []).filter { $0 != "__MACOSX" && !$0.hasPrefix(".") }
        if items.count == 1 {
            var isDir: ObjCBool = false
            let only = dir + "/" + items[0]
            if fm.fileExists(atPath: only, isDirectory: &isDir), isDir.boolValue {
                sourceDir = only
            }
        }
        let base = cleanName(url.deletingPathExtension().lastPathComponent)
        applySource(sourceDir: sourceDir, baseName: base)
    }

    func loadFolder(_ url: URL) {
        let base = cleanName(url.lastPathComponent)
        applySource(sourceDir: url.path, baseName: base)
    }

    private func applySource(sourceDir: String, baseName: String) {
        let script = detectScript(in: sourceDir)
        let count = ((try? fm.subpathsOfDirectory(atPath: sourceDir)) ?? []).count
        ui {
            if let old = self.stagingDir, old != sourceDir, old.contains("/extract-") {
                try? self.fm.removeItem(atPath: old)
            }
            self.stagingDir = sourceDir
            self.hasSource = true
            self.sourceLabel = "\(baseName) (\(count) files)"
            self.folderName = baseName
            self.scriptName = script
        }
        if script.isEmpty {
            logLine("[*] Selected \(baseName). No .sh script was found at the top of it. Type the script name below.")
        } else {
            logLine("[*] Selected \(baseName). Script to run: \(script)")
        }
    }

    private func detectScript(in dir: String) -> String {
        let preferred = ["run-android.sh", "run.sh", "start.sh", "launch.sh", "inject.sh"]
        for c in preferred where fm.fileExists(atPath: dir + "/" + c) { return c }
        let items = (try? fm.contentsOfDirectory(atPath: dir)) ?? []
        let shs = items.filter { $0.hasSuffix(".sh") && !$0.hasPrefix(".") }.sorted()
        if let first = shs.first { return first }
        if fm.fileExists(atPath: dir + "/android/run-on-device.sh") { return "android/run-on-device.sh" }
        return ""
    }

    // MARK: - Command

    var trimmedFolder: String { folderName.trimmingCharacters(in: .whitespaces) }
    var trimmedScript: String { scriptName.trimmingCharacters(in: .whitespaces) }
    var trimmedExtra: String { extraOptions.trimmingCharacters(in: .whitespaces) }

    var folderError: String? {
        let name = trimmedFolder
        if name.isEmpty { return "Type a folder name." }
        if name == "." || name == ".." { return "Bad folder name." }
        if name.unicodeScalars.contains(where: { !nameAllowed.contains($0) }) {
            return "Use only letters, numbers, space, dot, _ and - in the folder name."
        }
        return nil
    }

    var scriptError: String? {
        let s = trimmedScript
        if s.isEmpty { return "Type the script name to run, for example run-android.sh." }
        if s.hasPrefix("/") || s.contains("..") { return "Script name must be a path inside the folder, like android/run.sh." }
        if s.unicodeScalars.contains(where: { !scriptAllowed.contains($0) }) {
            return "Use only letters, numbers, space, dot, _, - and / in the script name."
        }
        return nil
    }

    var extraError: String? {
        let e = trimmedExtra
        if e.isEmpty { return nil }
        if e.unicodeScalars.contains(where: { !extraAllowed.contains($0) }) {
            return "Extra options can use only letters, numbers, space and . _ / = : -"
        }
        return nil
    }

    var deviceDir: String {
        "\(deviceDownloadDir)/\(trimmedFolder)"
    }

    var previewCommand: String {
        let name = trimmedFolder.isEmpty ? "<folder name>" : trimmedFolder
        let script = trimmedScript.isEmpty ? "<script name>" : trimmedScript
        let extra = trimmedExtra.isEmpty ? "" : " " + trimmedExtra
        return "su -c \"sh '\(deviceDownloadDir)/\(name)/\(script)'\(extra)\""
    }

    var canPush: Bool { ready && hasSource && folderError == nil && scriptError == nil && extraError == nil }
    var canInject: Bool { ready && rooted && folderError == nil && scriptError == nil && extraError == nil }

    // MARK: - Copy to Quest

    func copyToQuest() {
        if busy || running { return }
        guard let source = stagingDir else {
            logLine("[!] Choose a ZIP or folder first.")
            return
        }
        if let err = folderError { logLine("[!] \(err)"); return }
        if let err = scriptError { logLine("[!] \(err)"); return }
        if let err = extraError { logLine("[!] \(err)"); return }
        let script = trimmedScript
        if !fm.fileExists(atPath: source + "/" + script) {
            logLine("[!] \(script) is not in the selected folder. Check the script name.")
            return
        }
        let folder = trimmedFolder
        let target = deviceDir
        startJob { state in
            guard state.serial != nil else {
                state.logLine("[!] No Quest connected. Connect it and press Refresh.")
                return
            }
            state.logLine("[*] Copying \(folder) to the Quest...")
            state.logLine("[*] Removing any old copy at \(target) first...")
            let rm = state.runAdb(["shell", "rm -rf '\(target)'"])
            if rm.status != 0 {
                state.logLine("[!] Could not delete the old copy at \(target): \(rm.output.trimmingCharacters(in: .whitespacesAndNewlines))")
                return
            }
            if state.runAdb(["shell", "test -e '\(target)'"]).status == 0 {
                state.logLine("[!] The old copy at \(target) is still on the Quest. Nothing was copied.")
                return
            }
            let push = state.runAdb(["push", source, target])
            if push.status != 0 {
                state.logLine("[!] Copy failed: \(push.output.trimmingCharacters(in: .whitespacesAndNewlines))")
                return
            }
            let check = state.runAdb(["shell", "test -f '\(target)/\(script)'"])
            if check.status != 0 {
                state.logLine("[!] Files were copied, but \(script) was not found at \(target)/\(script). Check the script name.")
                return
            }
            state.logLine("[*] Copied. The menu is at \(target) on the Quest.")
            state.logLine("[*] Open Gorilla Tag, then press Inject over USB. Or press Copy Command and run it in Termux.")
        }
    }

    // MARK: - Inject

    func inject() {
        if running || busy { return }
        if let err = folderError { logLine("[!] \(err)"); return }
        if let err = scriptError { logLine("[!] \(err)"); return }
        if let err = extraError { logLine("[!] \(err)"); return }
        guard let adbBin = adbPath, let serial else {
            logLine("[!] No Quest connected. Connect it and press Refresh.")
            return
        }
        guard rooted else {
            logLine("[!] The Quest is not rooted yet. Do step 2, then press Refresh.")
            return
        }
        let remote = previewCommand
        let p = Process()
        p.executableURL = URL(fileURLWithPath: adbBin)
        p.arguments = ["-s", serial, "shell", remote]
        let pipe = Pipe()
        p.standardOutput = pipe
        p.standardError = pipe
        pipe.fileHandleForReading.readabilityHandler = { h in
            let d = h.availableData
            if d.isEmpty { return }
            if let s = String(data: d, encoding: .utf8) {
                DispatchQueue.main.async { self.log += s }
            }
        }
        p.terminationHandler = { proc in
            pipe.fileHandleForReading.readabilityHandler = nil
            DispatchQueue.main.async {
                self.running = false
                self.activeProcess = nil
                self.log += "\n[*] Inject command ended (exit \(proc.terminationStatus)).\n"
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { self.refresh() }
        }
        do {
            try p.run()
            activeProcess = p
            running = true
            log += "\n[*] Running on the Quest: \(remote)\n"
        } catch {
            log += "[!] Could not run adb: \(error.localizedDescription)\n"
        }
    }

    func stopInject() {
        guard let p = activeProcess, p.isRunning else { return }
        p.terminate()
        log += "[*] Stopping...\n"
    }

    func copyCommand() {
        let pb = NSPasteboard.general
        pb.clearContents()
        pb.setString(previewCommand, forType: .string)
        logLine("[*] Command copied to the clipboard.")
    }
}

struct ContentView: View {
    @EnvironmentObject var state: AppState

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            header
            statusBox
            rootBox
            sourceBox
            commandBox
            logBox
        }
        .padding(16)
        .frame(minWidth: 760, minHeight: 780)
        .onAppear { state.refresh() }
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text("Hog Menu Helper").font(.title2).bold()
            Text("Root your Quest, copy any menu to it, and run it over USB.")
                .font(.callout).foregroundStyle(.secondary)
        }
    }

    private var statusBox: some View {
        GroupBox(label: Text("1. Connect your Quest").bold()) {
            VStack(alignment: .leading, spacing: 4) {
                statusRow("Headset:", state.deviceText)
                statusRow("Root:", state.rootText)
                statusRow("Gorilla Tag:", state.gameText)
                HStack(spacing: 8) {
                    Text(state.adbText)
                        .font(.caption).foregroundStyle(.secondary)
                        .lineLimit(1).truncationMode(.middle)
                    Spacer()
                    Button("Refresh") { state.refresh() }
                        .disabled(state.busy || state.running)
                }
            }
            .padding(4)
        }
    }

    private func statusRow(_ label: String, _ value: String) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 8) {
            Text(label).bold().frame(width: 92, alignment: .leading)
            Text(value).fixedSize(horizontal: false, vertical: true)
        }
    }

    private var rootBox: some View {
        GroupBox(label: Text("2. Root the Quest (one time)").bold()) {
            VStack(alignment: .leading, spacing: 6) {
                HStack(spacing: 8) {
                    Button("Install Tiramisu (root tool)") { state.installTiramisu() }
                        .disabled(state.busy || state.running || !state.ready || state.rooted)
                    Button("Choose Tiramisu APK...") { state.pickTiramisuAPK() }
                        .disabled(state.busy || state.running || !state.ready)
                }
                Text("Downloads the Tiramisu root tool from its GitHub releases and installs it on the Quest. Then open Tiramisu in the headset (Unknown Sources), press Root, and allow superuser for shell in SukiSU Nova. Tiramisu comes from another project; root changes your headset, so use it at your own risk. Press Refresh when root works.")
                    .font(.caption).foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(4)
        }
    }

    private var sourceBox: some View {
        GroupBox(label: Text("3. Choose your menu (ZIP or folder)").bold()) {
            VStack(alignment: .leading, spacing: 6) {
                HStack(spacing: 8) {
                    Button("Choose ZIP...") { state.chooseZip() }
                    Button("Choose Folder...") { state.chooseFolder() }
                    Text(state.sourceLabel)
                        .font(.callout).foregroundStyle(.secondary)
                        .lineLimit(1).truncationMode(.middle)
                }
                .disabled(state.busy || state.running)
                fieldRow("Name on Quest:", placeholder: "my-menu", text: $state.folderName)
                fieldRow("Script to run:", placeholder: "run-android.sh", text: $state.scriptName)
                fieldRow("Extra options:", placeholder: "optional, for example --foreground", text: $state.extraOptions)
                if let err = firstError {
                    Text(err).font(.caption).foregroundStyle(.red)
                }
                HStack(spacing: 8) {
                    Button("Copy to Quest") { state.copyToQuest() }
                        .disabled(state.busy || state.running || !state.canPush)
                    Text("Files go to \(state.deviceDir)")
                        .font(.caption).foregroundStyle(.secondary)
                        .lineLimit(1).truncationMode(.middle)
                }
            }
            .padding(4)
        }
    }

    private var firstError: String? {
        if !state.trimmedFolder.isEmpty, let err = state.folderError { return err }
        if !state.trimmedScript.isEmpty, let err = state.scriptError { return err }
        if let err = state.extraError { return err }
        return nil
    }

    private func fieldRow(_ label: String, placeholder: String, text: Binding<String>) -> some View {
        HStack(spacing: 8) {
            Text(label).frame(width: 110, alignment: .trailing)
            TextField(placeholder, text: text)
                .textFieldStyle(.roundedBorder)
                .disabled(state.busy || state.running)
        }
    }

    private var commandBox: some View {
        GroupBox(label: Text("4. Run it in Gorilla Tag").bold()) {
            VStack(alignment: .leading, spacing: 8) {
                Text(state.previewCommand)
                    .font(.system(.body, design: .monospaced))
                    .textSelection(.enabled)
                    .padding(8)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(RoundedRectangle(cornerRadius: 6).fill(Color(nsColor: .textBackgroundColor)))
                    .overlay(RoundedRectangle(cornerRadius: 6).stroke(Color.gray.opacity(0.35)))
                HStack(spacing: 8) {
                    Button("Inject over USB") { state.inject() }
                        .keyboardShortcut(.defaultAction)
                        .disabled(state.busy || state.running || !state.canInject)
                    if state.running {
                        Button("Stop") { state.stopInject() }
                    }
                    Button("Copy Command") { state.copyCommand() }
                    Spacer()
                    if state.running {
                        Text("Running...").font(.caption).foregroundStyle(.secondary)
                    } else if state.ready && !state.rooted {
                        Text("Needs root (step 2)").font(.caption).foregroundStyle(.secondary)
                    }
                }
                Text("Open Gorilla Tag first. 'Inject over USB' runs the command above on the Quest. 'Copy Command' puts it on the clipboard so you can paste it in Termux on the Quest.")
                    .font(.caption).foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(4)
        }
    }

    private var logBox: some View {
        GroupBox(label: Text("Log").bold()) {
            VStack(alignment: .leading, spacing: 4) {
                ScrollView {
                    Text(state.log.isEmpty ? "Nothing yet." : state.log)
                        .font(.system(.caption, design: .monospaced))
                        .textSelection(.enabled)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(4)
                }
                .frame(minHeight: 110, maxHeight: .infinity)
                .background(Color(nsColor: .textBackgroundColor))
                HStack {
                    Spacer()
                    Button("Clear Log") { state.clearLog() }
                }
            }
            .padding(4)
        }
    }
}

@main
struct HogMenuHelperApp: App {
    @StateObject private var state = AppState()

    var body: some Scene {
        WindowGroup("Hog Menu Helper") {
            ContentView().environmentObject(state)
        }
    }
}
