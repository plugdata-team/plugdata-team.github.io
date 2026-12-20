#!/usr/bin/env swift
// Screenshots and videos of a patch in the plugdata window on macOS, like the one on the homepage.
// Clones plugdata and builds it in Release mode the first time.
//
//   capture-macos.swift patch.pd 1048x686 app.png                          the window with a shadow (.png or .webp)
//   capture-macos.swift patch.pd 1048x686 app.mp4 --crop 0,62,776,594      a looping video of the canvas
//
//   --crop x,y,w,h   only this part of the window, without the shadow
//   --seconds N      length of the video (default 4); it loops seamlessly if the patch repeats after that time
//   --wait N         seconds the patch runs before capturing (default 5)
//   --run            run mode instead of edit mode
//   --ref NAME       plugdata branch or tag, 0.9.4 or newer (default main); others than main show their commit in the console
//
// Sizes are in points. On a Retina display, the image has twice as many pixels.
// Needs Xcode, `brew install cmake ninja ffmpeg webp`, and the screen recording permission for your terminal.
// The patch plays through the default output device. Builds are kept in ~/Library/Caches/plugdata-capture:
// delete that folder to get a newer version of a branch.
import AppKit
import CoreAudio
import ScreenCaptureKit

let files = FileManager.default
let fps = 30.0

extension String: @retroactive Error {}

func run(_ command: String..., input: [Data] = []) throws {
    let process = Process(), pipe = Pipe()
    process.executableURL = URL(filePath: "/usr/bin/env")
    process.arguments = command
    if !input.isEmpty { process.standardInput = pipe }
    try process.run()
    for data in input { try pipe.fileHandleForWriting.write(contentsOf: data) }
    try pipe.fileHandleForWriting.close()
    process.waitUntilExit()
    if process.terminationStatus != 0 { throw "\(command[0]) failed" }
}

func build(_ ref: String) throws -> URL {
    let source = URL.cachesDirectory.appending(path: "plugdata-capture/\(ref)")
    let app = source.appending(path: "Plugins/Standalone/plugdata.app")
    if files.fileExists(atPath: app.path) { return app }
    if !files.fileExists(atPath: source.path) {
        try run("git", "clone", "--branch", ref, "--depth=1", "--recurse-submodules", "--shallow-submodules",
                "https://github.com/plugdata-team/plugdata.git", source.path)
    }
    let output = source.appending(path: "build").path
    try run("cmake", "-S", source.path, "-B", output, "-GNinja", "-DCMAKE_BUILD_TYPE=Release")
    try run("cmake", "--build", output, "--target", "plugdata_standalone")
    return app
}

func outputDeviceName() -> String {
    var address = AudioObjectPropertyAddress(mSelector: kAudioHardwarePropertyDefaultOutputDevice,
                                             mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
    var device = AudioObjectID(), size = UInt32(MemoryLayout<AudioObjectID>.size)
    AudioObjectGetPropertyData(AudioObjectID(kAudioObjectSystemObject), &address, 0, nil, &size, &device)
    var name: Unmanaged<CFString>?
    size = UInt32(MemoryLayout.size(ofValue: name))
    address.mSelector = kAudioObjectPropertyName
    AudioObjectGetPropertyData(device, &address, 0, nil, &size, &name)
    return name?.takeRetainedValue() as String? ?? ""
}

/// Collects video frames at a constant rate. The screen only sends a frame when something changed.
final class Recorder: NSObject, SCStreamOutput {
    let crop: CGRect, count: Int
    var frames: [Data] = [], latest: Data?, start = 0.0, previous = 0.0, longestGap = 0.0

    init(crop: CGRect, count: Int) { (self.crop, self.count) = (crop, count) }

    func stream(_ stream: SCStream, didOutputSampleBuffer buffer: CMSampleBuffer, of type: SCStreamOutputType) {
        let time = buffer.presentationTimeStamp.seconds
        if latest != nil {
            longestGap = max(longestGap, time - previous)
            previous = time
        }
        guard frames.count < count, let pixels = buffer.imageBuffer else { return }
        if let latest {
            while frames.count < count, start + Double(frames.count) / fps < time { frames.append(latest) }
        } else {
            (start, previous) = (time, time)
        }
        CVPixelBufferLockBaseAddress(pixels, .readOnly)
        defer { CVPixelBufferUnlockBaseAddress(pixels, .readOnly) }
        let base = CVPixelBufferGetBaseAddress(pixels)!.assumingMemoryBound(to: UInt8.self)
        var data = Data(capacity: Int(crop.width * crop.height) * 4)
        for y in Int(crop.minY)..<Int(crop.maxY) {
            data.append(base + y * CVPixelBufferGetBytesPerRow(pixels) + Int(crop.minX) * 4, count: Int(crop.width) * 4)
        }
        latest = data
    }

    static func record(_ window: SCContentFilter, _ config: SCStreamConfiguration, _ crop: CGRect, _ seconds: Double) async throws -> [Data] {
        for _ in 1...5 {
            let recorder = Recorder(crop: crop, count: Int(seconds * fps))
            let stream = SCStream(filter: window, configuration: config, delegate: nil)
            try stream.addStreamOutput(recorder, type: .screen, sampleHandlerQueue: DispatchQueue(label: "recorder"))
            try await stream.startCapture()
            try await Task.sleep(for: .seconds(seconds + 1))
            try await stream.stopCapture()
            guard let latest = recorder.latest else { continue }
            if recorder.longestGap < 0.05 {
                return recorder.frames + Array(repeating: latest, count: recorder.count - recorder.frames.count)
            }
            print("The recording stuttered, trying again")
        }
        throw "Couldn't record smoothly, close other apps and try again"
    }
}

func addShadow(_ window: CGImage) -> CGImage {
    let context = CGContext(data: nil, width: window.width + 92, height: window.height + 92, bitsPerComponent: 8, bytesPerRow: 0,
                            space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    // The second one is the thin outline that macOS draws around windows
    for (offset, blur, alpha) in [(-9.0, 36.0, 0.24), (0, 1.6, 0.8)] {
        context.setShadow(offset: CGSize(width: 0, height: offset), blur: blur, color: CGColor(gray: 0, alpha: alpha))
        context.draw(window, in: CGRect(x: 46, y: 54, width: window.width, height: window.height))
    }
    return context.makeImage()!
}

/// plugdata draws slowly behind other windows, and macOS sometimes ignores the request to activate it
@MainActor func bringToFront(_ app: NSRunningApplication) async throws {
    for attempt in 1...60 {
        let windows = CGWindowListCopyWindowInfo(.optionOnScreenOnly, kCGNullWindowID) as! [[String: Any]]
        let front = windows.first { $0[kCGWindowLayer as String] as? Int == 0 }
        if front?[kCGWindowOwnerPID as String] as? pid_t == app.processIdentifier { return }
        if attempt == 5 { print("Click on the plugdata window to bring it to the front") }
        app.activate()
        try await Task.sleep(for: .seconds(1))
    }
    throw "The plugdata window has to be in front"
}

@MainActor func main() async throws {
    var arguments = Array(CommandLine.arguments.dropFirst()), options: [String: String] = [:]
    while let i = arguments.firstIndex(where: { $0.hasPrefix("--") }) {
        let name = arguments.remove(at: i)
        if name == "--run" { options[name] = ""; continue }
        guard ["--crop", "--seconds", "--wait", "--ref"].contains(name), i < arguments.count else { throw "Unknown or incomplete option \(name)" }
        options[name] = arguments.remove(at: i)
    }
    guard arguments.count == 3 else { throw "Usage: capture-macos.swift patch.pd WIDTHxHEIGHT output.png|webp|mp4 [options]" }
    let patch = URL(filePath: arguments[0]), output = URL(filePath: arguments[2])
    let size = arguments[1].split(separator: "x").compactMap { Double($0) }
    let crop = options["--crop"]?.split(separator: ",").compactMap { Double($0) } ?? [0, 0] + size
    guard files.fileExists(atPath: patch.path) else { throw "No such patch: \(patch.path)" }
    guard size.count == 2, crop.count == 4 else { throw "Sizes look like 1048x686, crops like 0,62,776,594" }
    guard ["png", "webp", "mp4"].contains(output.pathExtension) else { throw "The output has to be a .png, .webp or .mp4" }

    let plugdata = try build(options["--ref"] ?? "main")

    // plugdata gets its own home folder, so that your settings don't affect the result
    let temporary = files.temporaryDirectory.appending(path: "plugdata-capture-\(UUID())")
    let home = temporary.appending(path: "home"), settings = home.appending(path: "Documents/plugdata/settings.json")
    let folder = temporary.appending(path: "patch"), copy = folder.appending(path: patch.lastPathComponent)
    try files.createDirectory(at: settings.deletingLastPathComponent(), withIntermediateDirectories: true)
    try files.createDirectory(at: folder, withIntermediateDirectories: true)
    try JSONSerialization.data(withJSONObject: [
        "onboarding_completed": true, "autosave_enabled": false, "window_size": size, "right_sidebar_width": 272,
        "overlays": ["edit": 1, "lock": 256, "run": 0, "alt": 0],
        // Without an input device, macOS doesn't ask for access to the microphone
        "audio_setup": ["device_type": "CoreAudio", "audio_output_device_name": outputDeviceName(), "audio_input_device_name": ""],
    ]).write(to: settings)

    // Link the files next to the patch, which can be abstractions
    for file in try files.contentsOfDirectory(at: patch.deletingLastPathComponent(), includingPropertiesForKeys: nil)
    where file.lastPathComponent != patch.lastPathComponent {
        try files.createSymbolicLink(at: folder.appending(path: file.lastPathComponent), withDestinationURL: file)
    }
    try (Data(contentsOf: patch) + Data((options["--run"] == nil ? "\n#X editmode 1;\n" : "").utf8)).write(to: copy)

    // Launch, and wait for the window
    let launch = NSWorkspace.OpenConfiguration()
    launch.createsNewApplicationInstance = true
    launch.environment = ["CFFIXED_USER_HOME": home.path]
    let app = try await NSWorkspace.shared.open([copy], withApplicationAt: plugdata, configuration: launch)
    defer {
        app.forceTerminate()
        try? files.removeItem(at: temporary)
    }
    var found: SCWindow?
    for _ in 1...60 where found == nil {
        try await Task.sleep(for: .seconds(1))
        found = try await SCShareableContent.excludingDesktopWindows(false, onScreenWindowsOnly: true).windows.first {
            $0.owningApplication?.processID == app.processIdentifier && $0.frame.size == CGSize(width: size[0], height: size[1])
        }
    }
    guard let found else { throw "The plugdata window didn't open at \(arguments[1])" }
    try await bringToFront(app)
    try await Task.sleep(for: .seconds(Double(options["--wait"] ?? "") ?? 5))

    // Capture
    let filter = SCContentFilter(desktopIndependentWindow: found), scale = Double(filter.pointPixelScale)
    let config = SCStreamConfiguration(), pixels = CGRect(x: crop[0] * scale, y: crop[1] * scale, width: crop[2] * scale, height: crop[3] * scale)
    config.width = Int(size[0] * scale)
    config.height = Int(size[1] * scale)
    config.showsCursor = false
    config.ignoreShadowsSingleWindow = true
    config.colorSpaceName = CGColorSpace.sRGB
    config.pixelFormat = kCVPixelFormatType_32BGRA
    config.minimumFrameInterval = CMTime(value: 1, timescale: 60)
    config.queueDepth = 8

    if output.pathExtension == "mp4" {
        let frames = try await Recorder.record(filter, config, pixels, Double(options["--seconds"] ?? "") ?? 4)
        try run("ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", "\(Int(pixels.width))x\(Int(pixels.height))",
                "-r", "\(Int(fps))", "-color_range", "pc", "-i", "-",
                "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p",
                "-c:v", "libx264", "-preset", "veryslow", "-crf", "21", "-tune", "animation", "-refs", "4",
                "-x264-params", "colorprim=bt709:transfer=iec61966-2-1:colormatrix=bt709", "-color_range", "tv",
                "-movflags", "+faststart", output.path, input: frames)
    } else {
        let window = try await SCScreenshotManager.captureImage(contentFilter: filter, configuration: config)
        let image = options["--crop"] == nil ? addShadow(window) : window.cropping(to: pixels)!
        let png = output.pathExtension == "png" ? output : temporary.appending(path: "image.png")
        try NSBitmapImageRep(cgImage: image).representation(using: .png, properties: [:])!.write(to: png)
        if png != output { try run("cwebp", "-quiet", "-lossless", "-z", "9", png.path, "-o", output.path) }
    }
    print(output.path)
}

do {
    try await main()
} catch {
    FileHandle.standardError.write(Data("\(error)\n".utf8))
    exit(1)
}
