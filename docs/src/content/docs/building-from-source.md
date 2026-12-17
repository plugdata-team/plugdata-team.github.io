---
title: "Building from source"
---

:::note[You probably don't need to do this]
Building plugdata yourself is only useful if you're contributing to its development or testing a fix. To use plugdata, get it from the [download page](https://plugdata.org/download.html); [nightly builds](https://plugdata.org/download.html#nightly) are available there too.
:::

## Quick start

Pick your platform and options, then paste the commands into a terminal to download and build plugdata. The sections below explain each step.

<div id="cmd-gen" class="not-content"></div>

Every build follows the same three steps, whatever your platform:

1. **Get the source**, including its submodules
2. **Configure** with CMake, choosing a *generator* (the tool that does the actual building)
3. **Build**

The generator is the main choice you make. Pick one from this table:

| Generator | Platforms | Choose it when |
|---|---|---|
| Xcode | macOS, iOS | You want to work in Xcode, with its debugger and profiler. The only option for iOS |
| Visual Studio | Windows | You want to work in Visual Studio |
| Ninja | Linux, macOS, FreeBSD, Windows | You want the fastest command-line build, or use another editor |
| Unix Makefiles | Linux, macOS, FreeBSD | You don't have Ninja installed |

## 1. Get the source

```bash
git clone --recursive https://github.com/plugdata-team/plugdata.git
cd plugdata
```

plugdata depends on many submodules (JUCE, Pure Data, ELSE, cyclone, and more). If you cloned without `--recursive`, or after switching branches, run:

```bash
git submodule update --init --recursive
```

## 2. Install the prerequisites

All platforms need **CMake** 3.15 or newer (3.21 or newer to build the CLAP plugins), **Git** and **Python 3**.

### macOS

- Xcode, or at least the Xcode command-line tools (`xcode-select --install`)
- CMake, plus Ninja if you want to use it: `brew install cmake ninja`

### Linux

You need a C++20 compiler and the development headers for audio, X11, Wayland and fonts. On Debian and Ubuntu:

```bash
sudo apt install cmake git build-essential ninja-build python3 \
  libasound2-dev libjack-jackd2-dev libcurl4-openssl-dev libfreetype6-dev \
  libfontconfig-dev libx11-dev libxi-dev libxcomposite-dev libxcursor-dev \
  libxext-dev libxrandr-dev libxinerama-dev libxkbcommon-dev \
  libwayland-dev libdecor-0-dev libegl1-mesa-dev freeglut3-dev
```

On Fedora:

```bash
sudo dnf install git cmake gcc-c++ ninja-build python3 \
  alsa-lib-devel jack-audio-connection-kit-devel libcurl-devel freetype-devel \
  fontconfig-devel libXinerama-devel libXi-devel libXcomposite-devel \
  libXrandr-devel libXcursor-devel libxkbcommon-devel wayland-devel \
  libdecor-devel freeglut-devel
```

On Arch:

```bash
sudo pacman -S git cmake gcc make ninja python pkgconf \
  alsa-lib jack2 curl freetype2 fontconfig libx11 libxcursor libxi \
  libxcomposite libxext libxinerama libxrandr libxrender libxkbcommon \
  wayland libdecor mesa freeglut
```

For other distributions, see the dependency lists in plugdata's [CI workflow](https://github.com/plugdata-team/plugdata/blob/main/.github/workflows/cmake.yml).

### Windows

- [Visual Studio 2026](https://visualstudio.microsoft.com/) (the free Community edition is fine) with the **Desktop development with C++** workload. This includes CMake and Ninja.
- [Git](https://git-scm.com/) and [Python 3](https://www.python.org/)

### iOS

- A Mac with Xcode and CMake, as for macOS
- An Apple developer account to sign the app for your device

### FreeBSD

The same tools and libraries as on Linux, installed with `pkg`. Gem and sfizz are not supported on FreeBSD and are disabled automatically.

## 3. Configure and build

All commands are run from the `plugdata` folder. CMake places its build files in the folder given with `-B` (`build` here). The finished app and plugins end up in the `Plugins` folder.

> **Tip:** a full build takes a long time. Add `-DQUICK_BUILD=ON` to the configure command to skip the slowest parts (see [CMake options](#cmake-options)).

### Xcode (macOS, iOS)

On macOS:

```bash
cmake -B build -G Xcode
open build/plugdata.xcodeproj
```

In Xcode, choose the scheme you want to build (for example `plugdata_standalone_Standalone`) and press Run. To build everything from the command line instead:

```bash
cmake --build build --config Release
```

For iOS:

```bash
cmake -B build-ios -G Xcode -DCMAKE_SYSTEM_NAME=iOS -DENABLE_GEM=OFF
open build-ios/plugdata.xcodeproj
```

Gem isn't available on iOS, so `-DENABLE_GEM=OFF` is required. In Xcode, select the `plugdata_standalone_Standalone` scheme, set your development team under *Signing & Capabilities*, pick your device and press Run.

### Visual Studio (Windows)

```bash
cmake -B build -G "Visual Studio 18 2026" -A x64
```

This generator needs CMake 4.2 or newer. For an older Visual Studio, use its generator instead, such as `"Visual Studio 17 2022"`.

Open `build\plugdata.sln` in Visual Studio, or build from the command line:

```bash
cmake --build build --config Release
```

### Ninja (Linux, macOS, FreeBSD, Windows)

```bash
cmake -B build -G Ninja
cmake --build build
```

On Windows, Ninja needs the Visual Studio compiler in its environment. Open the **x64 Native Tools Command Prompt for VS 2026** from the Start menu, and name the compiler when configuring:

```bash
cmake -B build -G Ninja -DCMAKE_C_COMPILER=cl -DCMAKE_CXX_COMPILER=cl
cmake --build build
```

### Unix Makefiles (Linux, macOS, FreeBSD)

```bash
cmake -B build -G "Unix Makefiles"
cmake --build build -j8
```

### Debug or release?

- **Ninja and Makefiles** build a release build by default. For a debug build, add `-DCMAKE_BUILD_TYPE=Debug` when configuring.
- **Xcode and Visual Studio** hold both configurations in one project. Pick one in the IDE, or pass `--config Debug` or `--config Release` to `cmake --build`.

## CMake options

Pass options when configuring, for example `cmake -B build -G Ninja -DQUICK_BUILD=ON`. To change an option later, run the configure command again with the new value.

| Option | Default | What it does |
|---|---|---|
| `QUICK_BUILD` | `OFF` | Turns off Gem, sfizz and FFmpeg together. Much faster to build; use it unless you're working on those parts. |
| `ENABLE_GEM` | `ON` | Builds [Gem](https://gem.iem.at/), the library for graphics and video. Slow to compile. |
| `ENABLE_SFIZZ` | `ON` | Builds the [sfizz](https://sfz.tools/sfizz/) sampler, needed for the `[sfz~]` object. |
| `ENABLE_FFMPEG` | `ON` | Builds FFmpeg from source, for the ELSE and Gem objects that read audio and video files (such as `[play.file~]`). |
| `MACOS_LEGACY` | `OFF` | macOS only. Targets macOS 10.11 and Intel only, for older Macs. Use together with `NANOVG_METAL_IMPLEMENTATION=OFF`. |
| `NANOVG_METAL_IMPLEMENTATION` | `ON` on Apple | Draws the UI with Metal. Turn off to use OpenGL instead, which old Macs without Metal need. |
| `ENABLE_ASAN` | `OFF` | Builds with AddressSanitizer, which catches memory errors such as use-after-free and buffer overflows. |
| `ENABLE_TSAN` | `OFF` | Builds with ThreadSanitizer, which catches data races between threads. Can't be combined with `ENABLE_ASAN`. |
| `ENABLE_TESTING` | `OFF` | Set to `1` (not `ON`) to build the end-to-end test suite into the standalone app (see below). |

A few common combinations:

```bash
# Fast build for everyday development
cmake -B build -G Ninja -DQUICK_BUILD=ON

# Debug build that catches memory errors
cmake -B build-asan -G Ninja -DCMAKE_BUILD_TYPE=Debug -DENABLE_ASAN=ON -DQUICK_BUILD=ON

# Build for older Macs, as used for the "Legacy" release
cmake -B build-legacy -G Ninja -DMACOS_LEGACY=ON -DNANOVG_METAL_IMPLEMENTATION=OFF
```

The sanitizers slow plugdata down considerably, so use them in a separate build folder for hunting a specific bug.

### Running the tests

Configure with `-DENABLE_TESTING=1`. Launching the standalone app then runs the test suite instead of starting normally, and quits when it's done. Two environment variables control the run:

- `PLUGDATA_TEST_FILTER`: comma-separated parts of test names, not case-sensitive, to run only the matching tests
- `PLUGDATA_TEST_SEED`: the random seed for the run (`0` picks a random one)

For example, to run only the undo and inspector tests on macOS:

```bash
PLUGDATA_TEST_FILTER=undo,inspector ./Plugins/Standalone/plugdata.app/Contents/MacOS/plugdata
```

## Troubleshooting

- **Missing files or strange compile errors** usually mean the submodules are out of date. Run `git submodule update --init --recursive`.
- **Configure errors after switching branches or options:** delete the build folder and configure again.
- **Linux link errors about X11, ALSA or Wayland:** a development package is missing; check the lists above.
