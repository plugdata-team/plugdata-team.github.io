---
title: "Settings"
---

Open the settings from the :icon-menu: main menu, or with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>,</kbd>. The search button at the top left searches all pages. Settings are shared by the standalone app and the plugins. See [Resetting your settings](troubleshooting.md#resetting-your-settings) to restore the defaults.

![The settings window, on the Audio page](../../../images/plugdata/audio-settings.webp)

## Audio

In the standalone app, choose your **audio devices**, **sample rate** and **buffer size** here. A smaller buffer means less delay between playing and hearing, but uses more CPU and may crackle. See [Audio setup](audio-setup.md).

Inside a digital audio workstation (DAW), the DAW controls the audio device, and this page only has [latency and tail length](audio-setup.md#in-a-daw).

## MIDI

Enable MIDI inputs and outputs by assigning each device to a **port**. With one controller, choose port 1. Devices set to **Off** are ignored. Port 1 uses MIDI channels 1 to 16 in your patch, port 2 channels 17 to 32, and so on. The standalone app can also send MIDI to an **internal GM synth**, to hear MIDI output without other software. See [MIDI](audio-setup.md#midi).

## Themes

Choose the colours and fonts, and how objects and connections look. You can create your own themes, and import or export them. The **primary** and **secondary** theme are the two you can switch between from the main menu, for example a light and a dark one.

## Paths

**Search paths** are the folders where plugdata looks for abstractions, externals and files used by your patches. Add the folders where you keep your own.

**Libraries to load** lists external libraries that are loaded when plugdata starts.

**Enable GEM** lets you create the objects of [Gem](https://gem.iem.at/), the library for graphics and video, without the `Gem/` prefix: `[gemwin]` instead of `[Gem/gemwin]`. It's off by default.

## Shortcuts

Change any keyboard shortcut, or reset all of them to the Pure Data or Max/MSP style with **Reset to Pd defaults** or **Reset to Max defaults**. See [Keyboard shortcuts](shortcuts.md) for the defaults.

## Advanced

Options for the interface and editing behaviour. Some useful ones:

| Setting | What it does |
|---|---|
| <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> + click on canvas switches mode | Switches between edit and run mode when you <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+click an empty part of the canvas. On by default |
| Open patches in new window | Opens each patch in a window of its own, instead of in a tab. Only in the standalone app |
| Global scale factor | Makes the whole interface larger or smaller |
| Default zoom % | Zoom level for newly opened patches |
| Show minimap | A small overview of large patches: **Never**, **When outside of patch**, or **Always** |
| Show suggestions while typing | Object name suggestions. They can get in the way of a screen reader, so you can turn them off |
| Enable touch mode | Larger controls for touch screens, and two-finger gestures to zoom and pan |
| Enable autosave | Saves a copy of your open patches every few minutes (set by **Auto-save interval**), to recover them after a crash. On by default. When you open a patch that has a newer autosaved copy, plugdata asks whether to restore it. **Show autosave history** lists the saved copies. See [Recovering a patch after a crash](troubleshooting.md#recovering-a-patch-after-a-crash) |
| Enable auto patching | Connects new objects to the selected one automatically. On by default. |
| Patch downwards only | You can only start a connection from an outlet, not from an inlet |
