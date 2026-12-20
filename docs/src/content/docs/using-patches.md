---
title: "Using patches"
---

A **patch** is an instrument, effect or other tool made with plugdata. You don't need to know anything about patching to use one: install it, open it, and play.

If you don't have plugdata yet, [install it](getting-started.md#installing-plugdata) first.

## Finding patches

The easiest place to look is **Discover**, plugdata's built-in patch store. It has synths, effects, drum machines and sequencers, both free and paid. You can also [browse it on the website](https://plugdata.org/store.html).

For some examples of what's possible, try these free patches:

- **N-CURVE COMP** by Nasko, a compressor with a curve you shape yourself.
- **T4-PE Lite** and **HOLO-106 Lite** by ORU Audio, a one-knob tape effect and a chorus.
- **Nouveau Plate Reverb** by Bryan Lake.

![N-CURVE COMP by Nasko](../../../images/plugdata/n-curve-comp.webp)

## Installing patches

A patch can read and write files on your computer. Only install or open patches from sources you trust. For a download, plugdata may ask you to confirm with **Trust and Install** for a `.plugdata` package or **Trust and Open** for a `.pd` file.

### From Discover

1. Open the :icon-menu: **main menu** and choose **Discover...**
2. Click a patch to read about it.
3. Click **Download** to install the patch directly. If the button says **View in store** instead (all paid patches, and some free ones), it opens the creator's page. Get the file there, then install it as described below.

![The Discover window](../../../images/plugdata/discover.webp)

When a newer version of a patch is available, the button changes to **Update**.

:::note[Paid patches on iOS]
Discover only shows free patches on iOS. You can still install patches you bought elsewhere.
:::

### ZIP files

If you downloaded a ZIP from the [website store](https://plugdata.org/store.html), unpack it and keep the files together. Open the main [`.pd` file](#pd-files) in plugdata. To install a patch in your Library, you can also choose **Download as .plugdata** from the arrow menu where available.

### .plugdata files

Patches are often shared as a single `.plugdata` file, which contains everything the patch needs. To install one, do any of these:

- drag it onto the plugdata window
- use **Open with** in your file manager and choose plugdata (on macOS, double-clicking is enough)
- choose **Open patch...** from the :icon-menu: main menu, and select the file

This installs the patch into the [Library](#the-library), which is where you open it from now on. You don't need to keep the downloaded file.

### .pd files

Patches can also come as plain `.pd` files. To use one, choose **Open patch...** from the :icon-menu: main menu and select the file. On iPhone or iPad, use **Open Folder** if the patch needs samples, images or other files in the same folder.

:::caution[Copy patches on iOS]
If you use **Move** in the Files app to put a folder in `Patches`, plugdata can delete it the next time it starts. Use **Copy** and **Paste**. Keep the original until you've [restarted the standalone app and checked the patch](interface.md#opening-patches-on-ios).
:::

To add a patch to your Library, copy it into `Patches` in the [plugdata folder](getting-started.md#the-plugdata-folder). If it comes with other files, copy the whole folder so the files stay together.

| System | Location |
|---|---|
| macOS and Linux | `~/Documents/plugdata/Patches` |
| Windows | `C:\Users\Public\Documents\plugdata\Patches` |
| iOS | **On My iPhone** or **On My iPad** > **plugdata > Patches** in the Files app |

The Library shows one patch per folder. If it shows the wrong one, use **Open patch...** to choose the right file, or **Open Folder** on iOS.

## The Library

All your installed patches are in the **Library**. It's on the welcome screen, which you see when no patch is open: close any open tabs, then select **Library** at the top. Use the search button to find a patch by name, and click a patch to open it.

![The Library on the welcome screen](../../../images/plugdata/library.webp)

Right-click a patch to see information about it, show its file, open an older version, or delete it from the Library.

## Plugin mode

Most patches made for playing open in **plugin mode**, which hides everything except the patch's own interface, so it looks like any other plugin.

![A patch in plugin mode](../../../images/plugdata/plugin-mode.webp)

The bar at the top has:

- **The zoom menu** on the left, to make the interface larger or smaller. In the standalone app it also has **Fullscreen**; press <kbd>Esc</kbd> to leave it. (On iOS, patches are sized to fit the screen.)
- **The patch name** in the middle.
- **The edit button** on the right, which leaves plugin mode and shows the patch in the plugdata editor.

To enter plugin mode, or to get back to it, click the :icon-chevron: arrow next to the :icon-edit-mode: mode button in the bottom bar and choose **Plugin mode**, or press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.

## Edit mode and run mode

Outside plugin mode you're in the editor, which shows plugdata's toolbars around the patch. Here a patch is either in **run mode**, for playing it, or in **edit mode**, for changing it. In edit mode, clicking a knob or button selects and moves it instead of operating it.

If a control moves when you click it, you're in edit mode. Press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>, or click the :icon-edit-mode: mode button in the bottom bar, to get back to run mode. If you moved or deleted something by accident, undo it with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Z</kbd>, or close the patch without saving.

## Sound and MIDI

- **In the standalone app**, choose your sound card and MIDI controller in the [audio and MIDI settings](audio-setup.md#standalone).
- **In a digital audio workstation (DAW)**, load **plugdata** for instruments or **plugdata-fx** for effects, then open the patch from the Library. The patch is [saved with your DAW project](daw.md#what-a-daw-project-saves). For more, see [In a DAW](audio-setup.md#in-a-daw) and [Working in a DAW](daw.md).

## If something doesn't work

- **No sound?** Leave plugin mode, and check that the :icon-power: power button in the top toolbar is on. If it is, go through [these checks](troubleshooting.md#sound-not-working).
- **Typing doesn't work in your DAW?** See [keyboard input](troubleshooting.md#keyboard-input-in-daw-not-working).
- **Boxes with a red outline in the patch?** The patch uses objects that your plugdata doesn't have. Update plugdata to the latest version. If that doesn't help, ask the patch's creator, or on the [plugdata Discord](https://discord.gg/eT2RxdF9Nq).
- **A `.plugdata` file won't install?** Change the file extension from `.plugdata` to `.zip` and extract the archive. Keep the files together and open the main [`.pd` file](#pd-files) in plugdata.

To learn to make patches, read [Basic principles](basic-principles.md), then start the [tutorial](tutorial.md).
