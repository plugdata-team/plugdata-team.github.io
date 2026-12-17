---
title: "Troubleshooting"
---

## plugdata is missing in the DAW

If plugdata doesn't show up in your digital audio workstation (DAW):

1. **Check that the plugin is installed.** The installers let you choose which formats to install, and put the plugins in the standard plugin folders:
    - **macOS**: `/Library/Audio/Plug-Ins/`, in the `VST3`, `Components` (AU), `CLAP` and `LV2` folders
    - **Windows**: `C:\Program Files\Common Files\`, in the `VST3`, `CLAP` and `LV2` folders

    If the format your DAW uses is missing, run the installer again (see [Installing plugdata](getting-started.md#installing-plugdata)).
2. **Let the DAW rescan its plugins.** Restart the DAW, or start a rescan from its plugin settings. If the DAW has its own list of plugin folders, add the plugin folder to it.
3. **On Windows, use the x64 installer.** The x86 installer is for older 32-bit systems.

On Linux, the `.tar.xz` download has no installer: copy the plugins to `~/.vst3`, `~/.lv2` and `~/.clap` yourself, including the `plugdata-resources.bin` file in the `CLAP` folder (see [Linux](getting-started.md#linux)). With the OBS packages, the plugins are separate packages: `plugdata-vst3` and `plugdata-lv2`, or `vst3-plugdata` and `lv2-plugdata` on some distributions.

## Sound not working

If your patch doesn't make a sound, go through these checks:

1. **Is DSP on?** Signal objects only run while DSP is switched on, with the :icon-power: power button in the toolbar or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>.</kbd>.
2. **Is the right audio device selected?** In the standalone app, check the output device under **Settings > Audio** (see [Choosing your audio device](audio-setup.md#choosing-your-audio-device)).
3. **Does the signal reach `[dac~]`?** Hover over the connections leading to `[dac~]` to see whether a signal flows through them (see [Seeing what flows through a connection](basic-principles.md#the-console-and-print)).
4. **Any errors in the console?** A mistyped object, or a multichannel signal connected to an object that doesn't support it, shows up in the :icon-console: console.
5. **In a DAW:** for an effect, make sure you're using **plugdata-fx**, and that your patch passes the audio from `[adc~]` to `[dac~]`. For an instrument, make sure the track is receiving MIDI, see the instructions for [your DAW](audio-setup.md#in-a-daw).

## No audio input in the standalone app

If `[adc~]` stays silent:

1. **Is an input device selected?** Under **Settings > Audio**, choose your **Input Device**, and check that its channels are set to **Active**.
2. **On macOS, does plugdata have microphone access?** macOS asks whether plugdata may use the microphone. If you didn't allow it, turn plugdata on under **System Settings > Privacy & Security > Microphone**.
3. **Is DSP on?** `[adc~]` only runs while DSP is on, like every signal object.

## Crackles or high CPU use

The [CPU meter](interface.md#cpu-meter) in the toolbar shows how much of the available processing time your patch uses. Click it to see graphs of the recent CPU use and of the last 5 minutes. Near 100%, the audio starts to crackle. To fix that:

- **Raise the buffer size.** In the standalone app, set it under **Settings > Audio**. In a DAW, change the buffer size in the DAW's audio settings.
- **Turn off oversampling.** [Oversampling](interface.md#oversampling) multiplies the CPU use of your patch by about 2, 4 or 8. Set it back to 1x.

## Keyboard input in DAW not working

Some DAWs need to be told to send keyboard input to the plugin window instead of keeping it for themselves. This is common with [Ardour](https://ardour.org/) and [REAPER](https://www.reaper.fm/) on macOS.

- In Ardour, click the keyboard icon in the upper right corner of the plugin window:

    ![Ardour](../../../images/daw/ardour-keyboard.webp)

- In REAPER, enable **Send all keyboard input to plug-in** in the FX menu of the plugin window:

    ![REAPER](../../../images/daw/reaper-keyboard.webp)

With this enabled, shortcuts and typing work normally.

## A patch won't open, or objects can't be created

An object that can't be created gets a red outline, and the console shows `... couldn't create`. Usually it comes from an external or abstraction that plugdata can't find:

- **An external:** install it with [Find externals](interface.md#find-externals) in the main menu. After installing, turn on **Add to path** next to the package, so you can create its objects without the library name in front. Externals with compiled code only load in the standalone app, not in a DAW or on iOS.
- **An abstraction:** keep it in the same folder as the patch, or add its folder to the search paths under [Settings > Paths](settings.md#paths).

If a patch doesn't open at all:

- On macOS and Windows, plugdata asks whether you trust a patch you downloaded before it opens it. Click **Trust and Open** to open it.
- If the patch is already open, plugdata switches to its tab instead of opening it again.
- A `.plugdata` file is installed instead of opened (see [Installing patches](using-patches.md#installing-patches)).

## Recovering a patch after a crash

By default, plugdata autosaves open patches with unsaved changes every 5 minutes. When you open a patch whose autosave is newer than the saved file, plugdata asks **Restore autosave?**. Click **Yes** to open the autosaved version. It opens with unsaved changes, so the file on disk only changes when you save it.

You can also open recent autosaves with **Show autosave history**, under **Settings > Advanced**. That's also where you change the interval, or turn autosave off.

Autosave only covers patches you've saved at least once. A new, untitled patch isn't autosaved.

## Other problems

Ask on the [plugdata Discord](https://discord.gg/eT2RxdF9Nq), or report a bug on [GitHub](https://github.com/plugdata-team/plugdata/issues).
