import macos from "../../assets/macos.svg?url";
import apple from "../../assets/apple.svg?url";
import windows from "../../assets/windows.svg?url";
import linux from "../../assets/linux.svg?url";

(function () {
    var root = document.getElementById("cmd-gen");
    if (!root) return;

    var systems = {
        macos: { name: "macOS", icon: macos, generators: ["Xcode", "Ninja", "Unix Makefiles"] },
        windows: { name: "Windows", icon: windows, generators: ["Visual Studio", "Ninja"] },
        linux: { name: "Linux", icon: linux, generators: ["Ninja", "Unix Makefiles"] },
        ios: { name: "iOS", icon: apple, generators: ["Xcode"] }
    };
    var all = Object.keys(systems);
    // Ticking an option sets its flag to the opposite of the CMake default.
    var options = [
        { flag: "QUICK_BUILD", value: "ON", os: all, label: "Quick build",
          help: "Turns off Gem, sfizz and FFmpeg together, which is much faster to build." },
        { flag: "ENABLE_GEM", value: "OFF", os: ["macos", "windows", "linux"], label: "Disable Gem",
          help: "Leaves out Gem, the library for graphics and video." },
        { flag: "ENABLE_SFIZZ", value: "OFF", os: all, label: "Disable sfizz",
          help: "Leaves out the sfizz sampler, needed for the [sfz~] object." },
        { flag: "ENABLE_FFMPEG", value: "OFF", os: all, label: "Disable FFmpeg",
          help: "Leaves out FFmpeg, used by objects that read audio and video files." },
        { flag: "MACOS_LEGACY", value: "ON", os: ["macos"], label: "Build for older Macs",
          help: "Targets macOS 10.11 on Intel. Also switches to OpenGL." },
        { flag: "NANOVG_METAL_IMPLEMENTATION", value: "OFF", os: ["macos"], label: "Use OpenGL instead of Metal",
          help: "Draws the interface with OpenGL, which Macs without Metal need." },
        { flag: "ENABLE_ASAN", value: "ON", os: all, label: "Enable AddressSanitizer",
          help: "Catches memory errors such as use-after-free. Slows plugdata down." },
        { flag: "ENABLE_TSAN", value: "ON", os: ["macos", "linux"], label: "Enable ThreadSanitizer",
          help: "Catches data races between threads. Can't be combined with AddressSanitizer." }
    ];
    var quickDisables = ["ENABLE_GEM", "ENABLE_SFIZZ", "ENABLE_FFMPEG"];
    var chosen = {};

    function choice(name, value, label, icon) {
        return '<label><input type="radio" name="' + name + '" value="' + value + '"><span>' +
            (icon ? '<img src="' + icon + '" alt="">' : "") + label + "</span></label>";
    }

    root.innerHTML =
        '<fieldset class="cmd-gen-segments"><legend>Operating system</legend>' +
        all.map(function (id) { return choice("os", id, systems[id].name, systems[id].icon); }).join("") +
        '</fieldset><fieldset class="cmd-gen-segments"><legend>Generator</legend><div class="cmd-gen-generators"></div></fieldset>' +
        '<fieldset class="cmd-gen-options"><legend>Options</legend>' +
        options.map(function (o) {
            return '<div class="cmd-gen-option"><label><input type="checkbox" name="' + o.flag + '"> ' + o.label + "</label>" +
                '<button type="button" class="cmd-gen-info" aria-label="About: ' + o.label + '" aria-describedby="tip-' + o.flag + '">i</button>' +
                '<span class="cmd-gen-tip" role="tooltip" id="tip-' + o.flag + '"><code>-D' + o.flag + "=" + o.value + "</code>" + o.help + "</span></div>";
        }).join("") +
        '</fieldset><code-box label="Commands"></code-box>' +
        '<p class="cmd-gen-note"></p>';

    var field = function (name) { return root.querySelector('[name="' + name + '"]'); };
    var selected = function (name) { return root.querySelector('[name="' + name + '"]:checked').value; };
    var output = root.querySelector("code-box");

    function fillGenerators() {
        var list = systems[selected("os")].generators;
        root.querySelector(".cmd-gen-generators").innerHTML =
            list.map(function (g) { return choice("generator", g, g); }).join("");
        field("generator").checked = true;
    }

    function update() {
        var system = selected("os"), gen = selected("generator"), flags = "";
        var quick = !!chosen.QUICK_BUILD, legacy = system === "macos" && !!chosen.MACOS_LEGACY;
        options.forEach(function (o) {
            var box = field(o.flag), shown = o.os.indexOf(system) >= 0;
            var byQuick = quick && quickDisables.indexOf(o.flag) >= 0;
            var byLegacy = legacy && o.flag === "NANOVG_METAL_IMPLEMENTATION";
            box.closest(".cmd-gen-option").hidden = !shown;
            box.disabled = byQuick || byLegacy;
            box.checked = box.disabled || !!chosen[o.flag];
            // QUICK_BUILD turns its options off itself, so they need no flag.
            if (shown && box.checked && !byQuick) flags += " -D" + o.flag + "=" + o.value;
        });

        var dir = system === "ios" ? "build-ios" : "build";
        var configure = "cmake -B " + dir + " -G " +
            ({ "Visual Studio": '"Visual Studio 18 2026" -A x64', "Unix Makefiles": '"Unix Makefiles"' }[gen] || gen);
        if (system === "ios") configure += " -DCMAKE_SYSTEM_NAME=iOS" + (quick ? "" : " -DENABLE_GEM=OFF");
        if (system === "windows" && gen === "Ninja") configure += " -DCMAKE_C_COMPILER=cl -DCMAKE_CXX_COMPILER=cl";

        var build = gen === "Xcode" ? "open " + dir + "/plugdata.xcodeproj"
            : gen === "Visual Studio" ? "start build\\plugdata.sln"
            : "cmake --build build" + (gen === "Unix Makefiles" ? " -j8" : "");

        output.textContent = ["git clone --recursive https://github.com/plugdata-team/plugdata.git",
            "cd plugdata", configure + flags, build].join("\n");

        var note = 'First install the <a href="#' + system + '">' + systems[system].name + " prerequisites</a>.";
        if (system === "windows" && gen === "Ninja") note += " Run these in the <b>x64 Native Tools Command Prompt for VS 2026</b>.";
        root.querySelector(".cmd-gen-note").innerHTML = note;
    }

    root.addEventListener("change", function (e) {
        var name = e.target.name;
        if (name === "os") fillGenerators();
        else if (name !== "generator") {
            chosen[name] = e.target.checked;
            var other = { ENABLE_ASAN: "ENABLE_TSAN", ENABLE_TSAN: "ENABLE_ASAN" }[name];
            if (other && e.target.checked) chosen[other] = false;
        }
        update();
    });

    // Same detection as the download page
    function detectOS() {
        var ua = (navigator.userAgent || "").toLowerCase();
        var plat = (navigator.platform || "").toLowerCase();
        if (plat.includes("mac") || ua.includes("mac os") || ua.includes("macintosh")) return "macos";
        if (plat.includes("win") || ua.includes("windows")) return "windows";
        if (plat.includes("linux") || ua.includes("linux") || ua.includes("x11")) return "linux";
        return null;
    }

    root.querySelector('[name="os"][value="' + (detectOS() || "macos") + '"]').checked = true;
    fillGenerators();
    update();
})();
