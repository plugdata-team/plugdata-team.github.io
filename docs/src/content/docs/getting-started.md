---
title: "Installation"
---

## Installing plugdata

Get plugdata from the [download page](https://plugdata.org/download.html). On Windows, macOS and Linux, you get:

- **plugdata**: the standalone app
- **plugdata** (instrument) and **plugdata-fx** (effect): plugins that run inside a digital audio workstation (DAW), in VST3, LV2 and CLAP format, and on macOS also AU
- **plugdata-midi** (macOS only): an AU plugin for MIDI effects in Logic

The Windows and macOS installers let you choose whether to install the app and each plugin format. If you don't know which formats you need, install them all: most DAWs use VST3, and Logic and GarageBand use AU. To load the plugins in your DAW, see [In a DAW](audio-setup.md#in-a-daw). If your DAW doesn't list plugdata after installing, make it rescan its plugins (see [plugdata is missing in the DAW](troubleshooting.md#plugdata-is-missing-in-the-daw)).

### Windows

plugdata needs Windows 10 or later. Download the `.msi` installer: **x64** for any modern PC, **x86** for 32-bit Windows. It puts the app in `C:\Program Files\plugdata`, and the plugins in the `VST3`, `LV2` and `CLAP` folders in `C:\Program Files\Common Files`.

The installer isn't signed, so Windows may warn you that it's from an unknown publisher. If you see **Windows protected your PC**, first check that you got the installer from the [official download page](https://plugdata.org/download.html). If you're unsure, cancel and download it again from there. To continue, click **More info**, then **Run anyway**.

### macOS

Download the **Universal** `.pkg` installer for Apple silicon (macOS 11 or later) or Intel (macOS 10.15 or later). For older Intel Macs, **Legacy** requires macOS 10.13 or later.

The installer puts the app in `/Applications`, and the plugins in the `Components` (AU), `VST3`, `CLAP` and `LV2` folders in `/Library/Audio/Plug-Ins`.

### Linux

Download the `.tar.xz` archive for your distribution and processor (x64 or aarch64). After unpacking it:

- run the app from the `Standalone` folder
- copy everything in the `VST3`, `LV2` and `CLAP` folders to `~/.vst3`, `~/.lv2` and `~/.clap`. Don't leave out the `plugdata-resources.bin` file in the `CLAP` folder: the CLAP plugins need it.

### iOS

Install plugdata from the [App Store](https://apps.apple.com/us/app/plugdata/id6473122351), on an iPhone or iPad with iOS 16 or later. It also adds plugdata-instrument and plugdata-fx as AUv3 plugins, for use in other apps that host plugins.

### Updating

plugdata checks for a newer version when it starts. If there is one, an **Update available** button appears at the top of the [console](sidebar.md#console), which opens the download page. Install the new version the same way as the first time. It replaces the old one, and leaves your patches and settings in [the plugdata folder](#the-plugdata-folder) as they are. On Linux, replace the files you unpacked and copied before. On iOS, updates come through the App Store.

Each version keeps the files it needs in a folder of its own, in `Versions` inside the plugdata folder (`~/Documents/plugdata/Versions` on macOS and Linux). After an update, you can delete the folders of older versions to free up space.

### Nightly builds

To try upcoming features, the download page also offers [nightly builds](https://plugdata.org/download.html#nightly). Their stability isn't guaranteed.

## The plugdata folder

plugdata keeps your patches, installed externals and settings in one folder:

| System | Location |
|---|---|
| macOS and Linux | `~/Documents/plugdata` |
| Windows | `C:\Users\Public\Documents\plugdata`, with a `plugdata` shortcut to it in your own Documents folder |
| iOS | Inside the app. The Files app only shows its `Patches` folder, under plugdata. |

It contains:

- `Patches`: your installed patches, which the [Library](using-patches.md#the-library) shows
- `Externals`: externals, whether you install them with [Find externals](interface.md#find-externals) or put them there yourself
- `Toolchain`: the [Heavy toolchain](compiling-patches.md#installing-the-toolchain), once you install it
- `Abstractions`, `Documentation` and `Extra`: the abstractions, help files, tutorials and other files that come with plugdata. They point into `Versions`, which has a folder for each version of plugdata you've run (see [Updating](#updating)).
- `settings.json`: your settings, shared by the standalone app and the plugins

If you need to restore the defaults, see [Resetting your settings](troubleshooting.md#resetting-your-settings).
