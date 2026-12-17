---
title: "The interface"
---

This chapter describes each part of plugdata's window. All keyboard shortcuts are listed in [Keyboard shortcuts](shortcuts.md).

## The window

The window has four parts:

- the **toolbar** at the top, with the main menu on the left and audio controls on the right, and in [compiled mode](#compiled-mode) the Heavy toolbar in the middle
- the **canvas** in the middle, where you build your patch, with a tab for every open patch
- the [sidebar](sidebar.md) on the right
- the **bottom bar**, with options for how the canvas looks and behaves

![The plugdata window](../../../images/plugdata/overview.webp)

Hover over a button to see what it does. When no patch is open, the canvas shows a welcome screen with your recent patches.

## Saving and loading

Patches are Pd files (`.pd`). Create, open and save them from the :icon-menu: **main menu**, which also lists recently opened patches, or with these shortcuts:

| Action | Shortcut |
|---|---|
| New patch | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>N</kbd> |
| Open patch | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>O</kbd> |
| Save | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>S</kbd> |
| Save as | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> |
| Close tab | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>W</kbd> |

## Tabs and split view

Every open patch or subpatch has its own tab. Drag a tab to the left or right side of the canvas to see two patches side by side. Right-clicking a tab offers the same, plus closing several tabs at once and going to a subpatch's parent patch.

## Workspaces

A **workspace** is a snapshot of your whole session: all open patches, how they're arranged, and the parameter values. Use **Workspace** in the main menu to export it to a single `.pdproj` file, or import one. This is handy for moving a session to another computer, or from the standalone app into your digital audio workstation (DAW).

## Adding objects

The :icon-add-object: **add object** button in the toolbar opens a menu of the most used objects, sorted by category and with a search field. Click an object and then click on the canvas, or drag it there directly.

![The add object menu](../../../images/plugdata/add-object-menu.webp)

For all other objects, open the **object browser** with the button at the bottom of the menu, or with <kbd>Shift</kbd>+<kbd>?</kbd>. It lists every object with a description. If you know the name, it's quickest to [type it in an empty object](editing-patches.md#creating-renaming-and-deleting-objects).

## Audio controls

The right side of the toolbar controls the audio output.

### DSP button

The :icon-power: **power button** turns signal processing (DSP) on and off (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>.</kbd>). The :icon-chevron: arrow next to it has:

- the **limiter** threshold
- **oversampling**
- **Record**, to [record](#recording) plugdata's output to an audio file
- a shortcut to the audio settings
- inside a DAW: **latency compensation** and **tail length**, see [Building plugins](building-plugins.md)

![The DSP options menu](../../../images/plugdata/power-menu.webp)

### Limiter

The **Limit** button turns the output limiter on or off. The limiter keeps loud mistakes from reaching your speakers, so it's best left on while you patch. It's on by default. Set its threshold (-12, -6, 0 or 3 dB, default -6 dB) from the DSP options.

### Oversampling

Oversampling runs your patch at 2, 4 or 8 times the sample rate, to reduce [aliasing](first-patch.md#a-simple-synth). It multiplies CPU use by about the same factor, so leave it at 1x unless you hear a problem. Choose the amount from the DSP options.

### Recording

To record what plugdata outputs, click **Record** in the DSP options. While it records, the toolbar shows **Recording** with the elapsed time. To stop, click that **Recording** badge, or click **Record** again in the DSP options. A dialog then opens where you choose where to save the recording, its file format, sample rate and bit depth, and whether to normalize it. The recording is taken before the limiter.

### Volume

The slider next to the power button sets the output volume and shows the output level. Double-click it to return to 0 dB.

### MIDI monitor

The **MIDI** indicator lights up when MIDI comes in (top dot) or goes out (bottom dot). Click it to see a list of recent messages, which is the quickest way to check whether your controller is being received.

### CPU meter

The **CPU meter** shows how much of the available processing time your patch uses. If it gets close to 100%, you'll hear crackles. Click it to see a graph over time.

## Heavy toolbar

With [compiled mode](#compiled-mode) on, the middle of the toolbar shows the **Heavy toolbar**, for exporting your patch with the Heavy compiler. The ▶ button runs the export, the name next to it is the target (such as a Daisy board or a plugin), and the arrow opens the export settings. Hold ▶ to pick a different export type or to only check whether your patch compiles. After an export, a check or cross shows whether it succeeded: click it to see the compiler's output. See [The Heavy toolbar](compiling-patches.md#the-heavy-toolbar).

![The Heavy toolbar](../../../images/plugdata/heavy-toolbar.webp)

## Bottom bar

### Zoom

The percentage on the left is the zoom level. Scroll over it to zoom, or click it to return to your default zoom. Its arrow has preset levels, **Zoom to fit content** and **Jump to origin**.

| Action | Shortcut |
|---|---|
| Zoom in / out | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>=</kbd> / <kbd>-</kbd>, or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+scroll |
| Zoom to 100% | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>0</kbd> |
| Zoom to fit | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>0</kbd> on a US keyboard layout (see [Keyboard shortcuts](shortcuts.md#view-and-zoom)) |
| Jump to origin | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>9</kbd> |
| Move around | Scroll, or drag with <kbd>Space</kbd> held or with the middle mouse button |

The **origin** is the top left corner of where your patch starts. Jump there when you've lost your objects on the large canvas.

### Grid

The **magnet** button turns snapping on and off (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>G</kbd>). Its arrow lets you choose what objects snap to while you move them: the **edges** of other objects, their **centers**, or the **grid**. You can also set the grid size there.

![The grid settings](../../../images/plugdata/snap-settings.webp)

### Overlays

**Overlays** show extra information on top of your patch. Click the arrow next to the :icon-overlay: **overlay** button to choose them. Each one can be shown in edit mode, in run mode, or only while the overlay button is on (or while you hold <kbd>Alt</kbd>+<kbd>Shift</kbd>).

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

Under the connection overlays, the **Debug** switch is on by default: hover over a connection to see the data passing through it.

![The overlay menu](../../../images/plugdata/overlay-menu.webp)

### Edit and run mode

The :icon-edit-mode: **mode button** switches between edit and run mode (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>), and its arrow also offers presentation and plugin mode. See [Edit mode and run mode](basic-principles.md#edit-mode-and-run-mode).

## Main menu

Besides [files](#saving-and-loading) and [workspaces](#workspaces), the :icon-menu: **main menu** contains the items below. The two circles at the top switch between your two active [themes](settings.md#themes), light and dark by default. Each circle is filled with its theme's background colour.

![The main menu, with the compiler submenu open](../../../images/plugdata/compiler-menu.webp)

### Compiled mode

Under **Compiler**, **Compiled mode** limits you to objects that can be compiled, marks the ones that can't, and shows the [Heavy toolbar](#heavy-toolbar). **Compile...** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>) turns your patch into code, a plugin or firmware. See [Compiling patches](compiling-patches.md).

### Find externals

**Find externals...** searches and installs **externals**: extra objects made by the Pd community, from the same source as Pd's own "Find externals" (Deken). plugdata already includes many libraries, so check the object browser first. Externals with compiled code only load in the standalone app on the desktop, not inside a DAW or on iOS.

### Discover

**Discover...** is plugdata's patch store, where you can browse and install patches, instruments and effects made by others. Installed patches appear in the **Library** tab of the welcome screen.

## Command input

The **command input** is the text field at the bottom of the sidebar. Use it to quickly send commands to objects, to Pd or to the canvas. Type a command and press <kbd>Enter</kbd>. The arrow keys bring back earlier commands.

The text before the cursor shows where your input goes. Once you've selected an object, everything you type is sent to it as a message: to set a toggle, select it and enter `1`. Enter `deselect`, or `>` for short, to deselect it again.

### Commands

With nothing selected, you can use these:

| Command | What it does |
|---|---|
| `help` or `?` | Show the built-in help |
| `man <command>` | Explain a command |
| `list` or `ls` | List the IDs of all objects on the canvas |
| `search <text>` or `find <text>` | Search for an object ID |
| `select <id>` or `sel <id>` | Select an object |
| `deselect` or `>` | Deselect all objects |
| `<id> > <message>` | Send a message to an object, for example `tgl_1 > 1` |
| `canvas <message>` or `cnv <message>` | Send a message to the canvas |
| `pd <message>` | Send a message to Pd |
| `script <name>` | Run a Lua script from your search path |
| `clear` | Clear the console and command history |
| `reset` | Reset the Lua state |

An object's ID is its name, followed by its first argument if it has one, and a number: `tgl_1` is the first toggle, `osc~_440_1` the first `[osc~ 440]`. Use `ls` to see them all.

Some messages you can send to Pd:

- `pd dsp 1` turns DSP on, `pd dsp 0` turns it off
- `pd pluginmode` enters plugin mode
- `pd quit` quits plugdata

### Creating objects

With the `canvas` command you can patch from the command input. `canvas obj <x> <y> <name>` creates an object, and `canvas msg <x> <y> <text>` a message. For example, this creates a `[metro 200]` at position 20, 50:

```
canvas obj 20 50 metro 200
```

### Lua expressions

You can use [Lua](lua.md), a scripting language, to calculate values or to automate tasks, by writing an expression between curly brackets. To give the selected toggle a random color:

```
color {math.random() * 200}
```

Lua can also run commands, with `pd.eval()`. For longer scripts, press <kbd>Enter</kbd> while a bracket is still open to continue on a new line. This creates a grid of 20 by 20 toggles:

```
{
for i = 1, 20 do
    for j = 1, 20 do
        pd.eval("canvas obj " .. tostring(i * 28) .. " " .. tostring(j * 28) .. " tgl")
    end
end
}
```
