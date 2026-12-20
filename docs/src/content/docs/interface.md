---
title: "The interface"
---

## The window

The window has four parts:

- the **toolbar** at the top, with the main menu on the left and audio controls on the right
- the **canvas** in the middle, where you build your patch, with a tab for every open patch
- the [sidebar](sidebar.md) on the right
- the **bottom bar**, with options for how the canvas looks and behaves

![The plugdata window, with its parts labelled](../../../images/plugdata/overview-labelled.webp)

Hover over a button to see what it does. When no patch is open, the canvas shows a welcome screen with your recent patches.

![The welcome screen, with a recently opened patch](../../../images/plugdata/welcome.webp)

## Saving and loading

Patches are Pd files (`.pd`). Create, open and save them from the :icon-menu: **main menu**, which also lists recently opened patches, or with these shortcuts:

| Action | Shortcut |
|---|---|
| New patch | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>N</kbd> |
| Open patch | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>O</kbd> |
| Save | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>S</kbd> |
| Save as | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> |
| Close tab | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>W</kbd> |

### Opening patches on iOS

If you open a single `.pd` file from iCloud Drive or another location outside the plugdata folder, iOS gives plugdata access only to that file. If plugdata can't find an [abstraction](subpatches.md#abstractions), the [console](sidebar.md#console) shows `... couldn't create`.

To give plugdata access to the patch's abstractions, samples and other files placed beside the patch in the same folder, choose **Open Folder** from the main menu and select the patch's folder. If the folder contains more than one `.pd` file, plugdata asks which one to open.

iOS can withdraw access when plugdata closes. If the patch disappears from the recent list, gives a **Patch not found** error or can't find its files any more, open it again with **Open Folder**.

:::caution[Copy folders to Patches, don't move them]
If you use **Move** in the Files app, plugdata can delete the folder the next time it starts. Keep the original until you've checked that the copy opens with all its files.
:::

To use the patch in the AUv3 plugins, add it to the [Library](using-patches.md#the-library) in the standalone app.

1. In the Files app, use **Copy** on the patch's folder.
2. Under **On My iPhone** or **On My iPad**, open **plugdata > Patches** and choose **Paste**.
3. Close the standalone app in the app switcher and open it again. plugdata checks for new patches when it starts.
4. Open the patch from the Library and check that it finds its samples and abstractions. In the AUv3 plugins, open it from the Library too.

If you delete or rename a patch in `Patches` with the Files app, plugdata restores the old version the next time it starts.

## Tabs and split view

Every open patch or subpatch has its own tab. Drag a tab to the left or right side of the canvas to see two patches side by side. Right-clicking a tab offers the same, plus closing several tabs at once and going to a subpatch's parent patch. In the standalone app, you can also drag a tab out of the window to open the patch in a new window.

## Workspaces

A **workspace** saves all your open patches, their layout and the values of the automation parameters. Choose **Workspace > Export workspace** in the main menu to save a `.pdproj` file. You can use it to move a session from the standalone app into your digital audio workstation (DAW).

The workspace file doesn't include samples, abstractions or other files your patches use. Copy those separately if you're moving to another computer. See [What a DAW project saves](daw.md#what-a-daw-project-saves).

:::caution[Save your open patches before importing]
Importing a workspace replaces all open patches in that instance of plugdata without asking you to save. Any unsaved changes will be lost.
:::

To load the session, choose **Workspace > Import workspace** and select the `.pdproj` file.

## Adding objects

The :icon-add-object: **add object** button in the toolbar opens a menu of the most used objects, sorted by category and with a search field. Click an object and then click on the canvas, or drag it there directly.

![The add object menu](../../../images/plugdata/add-object-menu.webp)

For all other objects, open the **object browser** with the button at the bottom of the menu, or with <kbd>Shift</kbd>+<kbd>?</kbd>. It lists every object with a description. If you know the name, it's quickest to [type it in an empty object](editing-patches.md#creating-renaming-and-deleting-objects).

## Audio controls

The controls on the right side of the toolbar turn audio processing on and off, set the output volume, and show MIDI activity and CPU use.

![The audio controls in the toolbar, with labels](../../../images/plugdata/audio-controls.webp)

### Power button

The :icon-power: **power button** turns signal processing (DSP) on and off (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>.</kbd>). The :icon-chevron: arrow next to it has:

- the **limiter** threshold
- **oversampling**
- **Record**, to [record](#recording) plugdata's output to an audio file
- a shortcut to the audio settings
- inside a DAW: **latency compensation** and **tail length**, see [In a DAW](audio-setup.md#in-a-daw)

![The DSP options menu](../../../images/plugdata/power-menu.webp)

| DSP on | DSP off |
|---|---|
| ![The power button in blue, with DSP on](../../../images/plugdata/power-on.webp) | ![The power button in grey, with DSP off](../../../images/plugdata/power-off.webp) |

The button also shows whether audio is actually running, in colours that depend on the theme. In the default themes, it's blue while DSP is on and plugdata is processing audio. If it's orange, DSP is on, but no audio is passing through plugdata:

![The power button in orange, with DSP on but no audio running](../../../images/plugdata/no-audio-device.webp)

- **In the standalone app**, no audio device is active. Choose one in the [audio settings](audio-setup.md#choosing-your-audio-device).
- **In a DAW**, the DAW isn't running the plugin at the moment. See [When the DAW runs your patch](audio-setup.md#when-the-daw-runs-your-patch).

### Limiter

The **Limit** button turns the output limiter on or off. It helps reduce sudden jumps in volume, so leave it on while you patch. It's on by default. In the DSP options, you can set its threshold to -12, -6, 0 or 3 dB. The default is -6 dB.

If the limiter is affecting a finished mix in your DAW, you can turn it off. plugdata remembers that setting, so check that **Limit** is on again before experimenting with a new patch.

### Oversampling

**Oversampling** is in the DSP options, the menu behind the :icon-chevron: arrow next to the power button. It runs your patch at 2, 4 or 8 times the sample rate, to reduce [aliasing](glossary.md#aliasing). That multiplies CPU use by about the same factor, so leave it at 1x unless you hear aliasing: harsh overtones on high notes.

### Recording

To record what plugdata outputs, click **Record** in the DSP options. While it records, the toolbar shows **Recording** with the elapsed time. To stop, click that **Recording** badge, or click **Record** again in the DSP options. A dialog then asks where to save the recording, in which file format, sample rate and bit depth, and whether to normalise it. The recording is taken before the limiter.

### Volume

The slider to the left of the **Limit** button controls the volume of your patches and shows the output level. Double-click it to return to 0 dB. The [built-in GM synth](audio-setup.md#midi) in the standalone app bypasses this slider.

### MIDI monitor

The **MIDI** indicator lights up when MIDI comes in (top dot) or goes out (bottom dot). Click it to see a list of recent messages, which is the quickest way to check whether your controller is being received.

### CPU meter

The **CPU meter** shows how much of the time available for each buffer of audio your patch needs to compute it. Above 100%, buffers aren't ready in time, and the output has gaps that you hear as clicks and dropouts. The load depends on how much your patch does, on the buffer size and on oversampling (see [Crackles or high CPU use](troubleshooting.md#crackles-or-high-cpu-use)). Click the meter to see a graph over time.

## Heavy toolbar

With [compiled mode](#compiled-mode) on, the middle of the toolbar shows the **Heavy toolbar**, for exporting your patch with the Heavy compiler. The ▶ button runs the export, the name next to it is the target (such as a Daisy board or a plugin), and the arrow opens the export settings. Hold ▶ to pick a different export type or to only check whether Heavy can turn your patch into code. After an export, a check or cross shows whether it succeeded: click it to read the compiler's log. See [The Heavy toolbar](compiling-patches.md#the-heavy-toolbar).

![The Heavy toolbar: run button, target and settings arrow](../../../images/plugdata/heavy-toolbar-widget.webp)

## Bottom bar

### Zoom

The percentage on the left is the zoom level. Scroll over it to zoom, or click it to return to your default zoom. The arrow next to it opens a menu with preset zoom levels, **Zoom to fit content** and **Jump to origin**. The **origin** is the point where a new patch starts. Jump there when you've lost your objects on the large canvas.

| Action | Shortcut |
|---|---|
| Zoom in / out | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>=</kbd> / <kbd>-</kbd>, or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+scroll |
| Zoom to 100% | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>0</kbd> |
| Zoom to fit | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>0</kbd> |
| Jump to origin | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>9</kbd> |
| Move around | Scroll, or drag with <kbd>Space</kbd> held or with the middle mouse button |

### Grid

The **magnet** button turns snapping on and off. Click its arrow to set the grid size and choose what objects snap to. You can snap to the **grid** and to the **edges** and **centers** of other objects.

![The grid settings](../../../images/plugdata/snap-settings.webp)

### Overlays

**Overlays** show extra information on top of your patch. Click the arrow next to the :icon-overlay: **overlay** button to choose them. Each overlay has three switches, which you can combine: the pencil shows it in edit mode, the crossed-out pencil in run mode, and the eye while the overlay button is on (or while you hold <kbd>Alt</kbd>+<kbd>Shift</kbd>).

| Group      | Overlay   | Shows                                               |
| ---------- | --------- | --------------------------------------------------- |
| Canvas     | Origin    | The canvas origin                                   |
|            | Border    | The size of the window or plugin                    |
| Object     | Activity  | Objects light up when they receive a message        |
|            | Index     | The index of each object in the patch               |
| Connection | Activity  | Connections animate when messages pass through them |
|            | Direction | Which way each connection goes                      |
|            | Order     | The order in which connections from one outlet fire |
|            | Behind    | Draws connections behind objects                    |

Under the connection overlays is the **Debug** switch. While it's on, hovering over a connection shows the data passing through it.

![The overlay menu](../../../images/plugdata/overlay-menu.webp)

### Edit and run mode

The :icon-edit-mode: **mode button** switches between edit and run mode (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>). The arrow next to it opens a menu with presentation mode and plugin mode. See [Edit mode and run mode](basic-principles.md#edit-mode-and-run-mode).

## Main menu

The :icon-menu: **main menu** has the items for [patch files](#saving-and-loading) and [workspaces](#workspaces) described above, and the items below. The two circles at the top switch between your two active [themes](settings.md#themes), light and dark by default. Each circle is filled with its theme's background colour.

![The main menu, with the compiler submenu open](../../../images/plugdata/compiler-menu.webp)

### Compiled mode

Under **Compiler**, **Compiled mode** only suggests objects that can be compiled, marks the ones that can't, and shows the [Heavy toolbar](#heavy-toolbar). **Compile...** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>) turns your patch into code, a plugin, firmware for a Daisy board or a patch for an OWL device. See [Compiling patches](compiling-patches.md).

### Find externals

**Find externals...** searches and installs **externals**: extra objects made by the Pd community, from the same source as Pd's own "Find externals" (Deken). plugdata already includes many libraries, so check the object browser first. Externals with compiled code only load in the standalone app on the desktop, not inside a DAW or on iOS.

### Discover

**Discover...** is plugdata's patch store, where you can browse and install patches, instruments and effects made by others. Installed patches appear in the **Library** tab of the welcome screen.
