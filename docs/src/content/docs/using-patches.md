---
title: "Using patches"
---

A **patch** is an instrument, effect or other tool made with plugdata. You don't need to know anything about patching to use one: install it, open it, and play.

If you don't have plugdata yet, [install it](getting-started.md#installing-plugdata) first.

## Finding patches

The easiest place to look is **Discover**, plugdata's built-in patch store. It has synths, effects, drum machines and sequencers, both free and paid. You can also [browse it on the website](https://plugdata.org/store.html).

For some examples of what's possible, check out the patches by **Nasko**, who makes audio effects such as N-IRIS and N-PHASE SHIFT, and **Sound Codex**, who makes instruments and effects such as Photosynthesis and RedKrush.

## Installing patches

### From Discover

1. Open the :icon-menu: **main menu** and choose **Discover...**
2. Click a patch to read about it.
3. For free patches, click **Download**. For paid patches, click **View in store** to buy the patch from its creator, then install the file you get as described below.

When a newer version of a patch is available, the button changes to **Update**.

:::note[Paid patches on iOS]
Discover only shows free patches on iOS. You can still install patches you bought elsewhere.
:::

### .plugdata files

Patches are often shared as a single `.plugdata` file, which contains everything the patch needs. To install one, do any of these:

- drag it onto the plugdata window
- use **Open with** in your file manager and choose plugdata (on macOS, double-clicking is enough)
- choose **Open patch...** from the :icon-menu: main menu, and select the file

This installs the patch into the [Library](#the-library), which is where you open it from now on. You don't need to keep the downloaded file.

For files downloaded from the internet, plugdata may ask if you trust them. A patch can do more than make sound, so only install patches from people you trust.

### .pd files

Patches can also come as plain `.pd` files. Put them in the `Patches` folder of the [plugdata folder](getting-started.md#the-plugdata-folder), and they'll show up in your Library:

| System | Location |
|---|---|
| macOS and Linux | `~/Documents/plugdata/Patches` |
| Windows | `C:\Users\Public\Documents\plugdata\Patches` |
| iOS | the `Patches` folder of plugdata, in the Files app |

If a patch comes with other files, such as samples, images or more `.pd` files, keep them together and put the whole folder in `Patches`. The Library shows one patch per folder. To choose which one, add a `meta.json` file that names it (see [Packaging your plugin](building-plugins.md#packaging-your-plugin)), or open the patch with **Open patch...** instead.

## The Library

All your installed patches are in the **Library**. It's on the welcome screen, which you see when no patch is open: close any open tabs, then select **Library** at the top. Use the search button to find a patch by name, and click a patch to open it.

Right-click a patch to see information about it, show its file, open an older version, or delete it from the Library.

## Plugin mode

Most patches made for playing open in **plugin mode**, which hides everything except the patch's own interface, so it looks like any other plugin.

![A patch in plugin mode](../../../images/screenshots/plugin-mode.webp)

The bar at the top has:

- **The zoom menu** on the left, to make the interface larger or smaller. In the standalone app it also has **Fullscreen**; press <kbd>Esc</kbd> to leave it. (On iOS, patches are sized to fit the screen.)
- **The patch name** in the middle.
- **The edit button** on the right, which leaves plugin mode and shows the patch in the plugdata editor.

To enter plugin mode, or to get back to it, press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.

## Edit mode and run mode

Outside plugin mode you're in the editor, which shows plugdata's toolbars around the patch. Here a patch is either in **run mode**, for playing it, or in **edit mode**, for changing it. In edit mode, clicking a knob or button selects and moves it instead of operating it.

If that happens, press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>, or click the :icon-edit-mode: mode button in the bottom bar, to get back to run mode. If you moved or deleted something by accident, undo it with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Z</kbd>, or close the patch without saving.

## Sound and MIDI

- **In the standalone app**, choose your sound card and MIDI controller in the [audio and MIDI settings](audio-setup.md#standalone).
- **In a digital audio workstation (DAW)**, load **plugdata** for instruments or **plugdata-fx** for effects, then open the patch from the Library. The patch is [saved with your DAW project](audio-setup.md#what-a-daw-project-saves). See [instructions for your DAW](audio-setup.md#in-a-daw).

## If something doesn't work

- **No sound?** Leave plugin mode, and check that the :icon-power: power button in the top toolbar is on. If it is, go through [these checks](troubleshooting.md#sound-not-working).
- **Typing doesn't work in your DAW?** See [keyboard input](troubleshooting.md#keyboard-input-in-daw-not-working).
- **Missing objects, or errors in the :icon-console: console?** Update plugdata to the latest version. If that doesn't help, ask the patch's creator, or on the [plugdata Discord](https://discord.gg/eT2RxdF9Nq).

To learn to make patches, start with [Creating your first patch](first-patch.md).
