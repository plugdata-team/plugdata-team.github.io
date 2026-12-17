---
title: "Getting started"
---

Install plugdata, [set up audio](audio-setup.md), then read [Basic principles](basic-principles.md). After that, continue with the [tutorial](tutorial.md), starting with [Creating your first patch](first-patch.md).

## Installing plugdata

Get plugdata from the [download page](https://plugdata.org/download.html). On Windows, macOS and Linux, you get:

- **plugdata**: the standalone app
- **plugdata** (instrument) and **plugdata-fx** (effect): plugins that run inside a digital audio workstation (DAW), in VST3, LV2 and CLAP format, and on macOS also AU
- **plugdata-midi** (macOS only): an AU plugin for MIDI effects in Logic

The Windows and macOS installers let you choose whether to install the app and each plugin format. To load the plugins in your DAW, see [In a DAW](audio-setup.md#in-a-daw). If your DAW doesn't list plugdata after installing, make it rescan its plugins (see [plugdata is missing in the DAW](troubleshooting.md#plugdata-is-missing-in-the-daw)).

### Windows

Download the `.msi` installer: **x64** for any modern PC, **x86** for 32-bit Windows. It puts the app in `C:\Program Files\plugdata`, and the plugins in the `VST3`, `LV2` and `CLAP` folders in `C:\Program Files\Common Files`.

### macOS

Download the `.pkg` installer: **Universal** for macOS 10.15 or later, **Legacy** for Intel Macs with macOS 10.11 or later. It puts the app in `/Applications`, and the plugins in the `Components` (AU), `VST3`, `CLAP` and `LV2` folders in `/Library/Audio/Plug-Ins`.

There's also a Homebrew cask, maintained by the community, which may be out of date.

### Linux

Download the `.tar.xz` archive for your distribution and processor (x64 or aarch64). For a Raspberry Pi, use the Debian aarch64 build, or the Raspberry Pi OS build from the [nightly builds](#nightly-builds). After unpacking it:

- run the app from the `Standalone` folder
- copy everything in the `VST3`, `LV2` and `CLAP` folders to `~/.vst3`, `~/.lv2` and `~/.clap`. Don't leave out the `plugdata-resources.bin` file in the `CLAP` folder: the CLAP plugins need it.

On Arch, you can also install plugdata from the AUR (`plugdata-bin`, or `plugdata-git` for the latest development version), and the download page links to packages for other distributions on OBS. These are maintained by the community, and may be out of date. On OBS, the plugins are separate packages.

### iOS

Install plugdata from the [App Store](https://apps.apple.com/us/app/plugdata/id6473122351). It also adds plugdata and plugdata-fx as AUv3 plugins, for use in other apps that host plugins.

### Nightly builds

To try upcoming features, the download page also offers [nightly builds](https://plugdata.org/download.html#nightly). These can be less stable than releases.

You don't need to [build plugdata from source](building-from-source.md) to use it. That's only needed if you want to work on plugdata itself.

## The plugdata folder

plugdata keeps your patches, installed externals and settings in one folder:

| System | Location |
|---|---|
| macOS and Linux | `~/Documents/plugdata` |
| Windows | `C:\Users\Public\Documents\plugdata`, with a `plugdata` shortcut to it in your own Documents folder |
| iOS | inside the app. The Files app only shows its `Patches` folder, under plugdata |

It contains:

- `Patches`: your installed patches, which the [Library](using-patches.md#the-library) shows
- `Externals`: externals installed with [Find externals](interface.md#find-externals)
- `Toolchain`: the [Heavy toolchain](compiling-patches.md#installing-the-toolchain), once you install it
- `Abstractions`, `Documentation` and `Extra`: the abstractions, help files, tutorials and other files that come with plugdata. They point into `Versions`, which has a folder for each version of plugdata you've run. You can delete the folders of versions you no longer use.
- `settings.json`: your settings, shared by the standalone app and the plugins

To reset all settings, quit plugdata and any DAW that has it loaded, then delete `settings.json`. plugdata creates a new one with the default settings the next time it starts. To reset only your search paths, themes or shortcuts, use the reset buttons under **Settings > Paths**, **Themes** and **Shortcuts**.
