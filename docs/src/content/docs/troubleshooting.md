---
title: "Troubleshooting"
---

## plugdata is missing in the DAW

If plugdata doesn't show up in your digital audio workstation (DAW):

1. **Look in the right list.** Most DAWs list instruments and effects separately. **plugdata** is an instrument, and **plugdata-fx** is an audio effect.
2. **Check that the plugin is installed.** The installers let you choose which formats to install, and put the plugins in the standard plugin folders:
    - **macOS**: `/Library/Audio/Plug-Ins/`, in the `VST3`, `Components` (AU), `CLAP` and `LV2` folders
    - **Windows**: `C:\Program Files\Common Files\`, in the `VST3`, `CLAP` and `LV2` folders

    If the format your DAW uses is missing, run the installer again (see [Installing plugdata](getting-started.md#installing-plugdata)).
3. **Let the DAW rescan its plugins.** Restart the DAW, or start a rescan from its plugin settings. If the DAW has its own list of plugin folders, add the plugin folder to it.
4. **On Windows, use the x64 installer.** The x86 installer is for older 32-bit systems.

On Linux, the `.tar.xz` download has no installer: copy the plugins to `~/.vst3`, `~/.lv2` and `~/.clap` yourself, including the `plugdata-resources.bin` file in the `CLAP` folder (see [Linux](getting-started.md#linux)).

## Sound not working

If your patch doesn't make a sound, go through these checks. If the patch is in plugin mode, first click the edit button at the top right, so you can see the toolbar.

1. **Is DSP on?** Signal objects only run while DSP is switched on, with the :icon-power: power button in the toolbar or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>.</kbd>.
2. **Is the power button orange?** Then DSP is on, but no audio is running through plugdata. See the section for the [standalone app](#in-the-standalone-app) or the [DAW](#in-a-daw) below.
3. **Is the volume up?** Check the volume slider in the toolbar, to the left of the **Limit** button.
4. **Does the signal reach `[dac~]`?** Hover over the connections leading to `[dac~]` to see whether a signal flows through them (see [Seeing what flows through a connection](basic-principles.md#the-console-and-print)).
5. **Any errors in the console?** A mistyped object, or a multichannel signal connected to an object that doesn't support it, shows up in the :icon-console: console.

### In the standalone app

Check that the right output device is selected under **Settings > Audio** (see [Choosing your audio device](audio-setup.md#choosing-your-audio-device)), and click **Test** next to it. If you don't hear the test tone, the problem is in the device or its settings, not in your patch. An orange power button means that no audio device is active at all.

### In a DAW

- For an effect, make sure you're using **plugdata-fx**, and that your patch passes the audio from `[adc~]` to `[dac~]`.
- For an instrument, make sure the track is receiving MIDI: see the instructions for [playing a patch from MIDI](daw.md#playing-a-patch-from-midi).
- If the power button is orange, the DAW isn't running the plugin. Many DAWs only run a plugin while its track receives audio or MIDI, or while the transport is playing, so play a note or start playback. See [When the DAW runs your patch](audio-setup.md#when-the-daw-runs-your-patch).

## MIDI not working

If the notes a patch sends with `[noteout]` make no sound, or your MIDI controller doesn't reach the patch:

1. **Does the MIDI arrive?** The [MIDI indicator](interface.md#midi-monitor) in the toolbar lights up when MIDI comes in (top dot) or goes out (bottom dot). Click it to see the recent messages.
2. **Is the device on a port?** Under **Settings > MIDI**, devices left at **Off** aren't used. Choose a port for your controller (see [MIDI](audio-setup.md#midi)).
3. **In the standalone app, where do the notes go?** Under **Settings > MIDI**, assign **Internal GM Synth** or your MIDI output device to the port your patch sends to. The tutorial examples use **Port 1**.
4. **In a DAW, where do the notes go?** The plugin has no GM synth. Send the notes to an instrument on another track (see [Sending MIDI to other tracks](daw.md#sending-midi-to-other-tracks)).

## No audio input in the standalone app

If `[adc~]` stays silent:

1. **Is an input device selected?** Under **Settings > Audio**, choose your **Input Device**, and check that its channels are set to **Active**.
2. **On macOS and iOS, does plugdata have microphone access?** The system asks whether plugdata may use the microphone. If you didn't allow it, turn plugdata on under **Privacy & Security > Microphone** in the system settings.
3. **Is DSP on?** `[adc~]` only runs while DSP is on, like every signal object.

## Crackles or high CPU use

The [CPU meter](interface.md#cpu-meter) in the toolbar shows how much of the available processing time your patch uses. Click it to see graphs of the recent CPU use and of the last 5 minutes. The CPU use depends on how much work your patch does for every sample. Above 100%, plugdata can't compute a buffer of audio in the time it has, and the output has gaps, which you hear as clicks and dropouts. To bring it down:

- **Make the patch lighter.** Remove what you don't need, use fewer voices, and switch off the parts that aren't playing, for example by putting them in a subpatch with `[switch~]`.
- **Raise the buffer size.** In the standalone app, set it under **Settings > Audio**. In a DAW, change the buffer size in the DAW's audio settings.
- **Turn off oversampling.** [Oversampling](interface.md#oversampling) multiplies the CPU use of your patch by about 2, 4 or 8. Set it back to 1x in the menu behind the :icon-chevron: arrow next to the power button.
- **Turn off the Debug overlay.** Showing what flows through a connection when you hover over it costs some CPU. Turn off **Debug** in the [overlay menu](interface.md#overlays).

## Keyboard input in DAW not working

Some DAWs need to be told to send keyboard input to the plugin window instead of keeping it for themselves. This is common with [Ardour](https://ardour.org/) and [REAPER](https://www.reaper.fm/).

- In Ardour, click the keyboard icon in the upper right corner of the plugin window:

    ![The keyboard icon in the upper right corner of Ardour's plugin window, marked with an arrow](../../../images/daw/ardour-keyboard.webp)

- In REAPER, enable **Send all keyboard input to plug-in** in the FX menu of the plugin window:

    ![The FX menu of REAPER's plugin window, with Send all keyboard input to plug-in ticked](../../../images/daw/reaper-keyboard.webp)

## A patch won't open, or objects can't be created

An object that can't be created gets a red outline, and the console shows `... couldn't create`. The usual causes:

- **A typo:** check the object's name, including capital letters and the `~` at the end of signal objects.
- **An older plugdata:** a patch made with a newer version can use objects that your version doesn't have. Update plugdata.
- **A missing external:** install it with [Find externals](interface.md#find-externals) in the main menu. After installing, turn on **Add to path** next to the package, so you can create its objects without the library name in front. Externals with compiled code only load in the standalone app, not in a DAW or on iOS.
- **A missing [abstraction](subpatches.md#abstractions):** keep it in the same folder as the patch, or add its folder to the search paths under [Settings > Paths](settings.md#paths). On iOS, plugdata may not have access to the folder: see [Opening patches on iOS](interface.md#opening-patches-on-ios).

If a patch doesn't open at all:

- On macOS and Windows, plugdata may ask whether you trust a downloaded patch. A patch can read and write files on your computer. Only click **Trust and Open** if you trust its source.
- If the patch is already open, plugdata switches to its tab instead of opening it again.
- A `.plugdata` file is installed instead of opened. Open the patch from the [Library](using-patches.md#the-library) on the welcome screen.

## Recovering a patch after a crash

By default, plugdata autosaves open patches with unsaved changes every 5 minutes. When you open a patch whose autosave is newer than the saved file, plugdata asks **Restore autosave?** Click **Yes** to open the autosaved version. It opens with unsaved changes, so the file on disk only changes when you save it.

You can also open recent autosaves with **Show autosave history**, under **Settings > Advanced**. That's also where you change the interval, or turn autosave off.

For a new, untitled patch, autosave starts after you save it for the first time. Autosave is disabled while the patch is in [plugin mode](using-patches.md#plugin-mode).

## plugdata crashes or won't start

1. Update to the [latest version](https://plugdata.org/download.html).
2. [Reset your settings](#resetting-your-settings) and try opening plugdata again.
3. If that doesn't help, quit plugdata and any DAW that has it loaded, then rename the [plugdata folder](getting-started.md#the-plugdata-folder). plugdata creates a fresh folder the next time it starts. Your patches stay in the renamed folder.

If it still crashes, please [report it on GitHub](https://github.com/plugdata-team/plugdata/issues). Include your plugdata version, your operating system, whether it happens in the standalone app or in a DAW (and which plugin format), the steps that lead to the crash, the patch if there is one, and the crash report your system shows.

## Resetting your settings

To reset just your search paths, themes or shortcuts, open **Settings** and use the reset button under **Paths**, **Themes** or **Shortcuts**.

To reset all settings for both the standalone app and the plugins, keep a backup so you can undo the reset.

1. Quit plugdata and any DAW that has it loaded.
2. In the [plugdata folder](getting-started.md#the-plugdata-folder), rename `settings.json` to `settings-backup.json`. If that name is already taken, choose another.
3. Open plugdata. It creates a new `settings.json` with the default settings.

To restore your previous settings, quit plugdata and your DAW again, move the new `settings.json` out of the folder and rename your backup to `settings.json`.

## Other problems

Ask on the [plugdata Discord](https://discord.gg/eT2RxdF9Nq), or report a bug on [GitHub](https://github.com/plugdata-team/plugdata/issues).
