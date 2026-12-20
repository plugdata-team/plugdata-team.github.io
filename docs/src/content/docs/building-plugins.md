---
title: "Building plugins"
---

You'll give a small synth its own interface, automate its controls in your digital audio workstation (DAW) and package it for others to use.

The synth runs inside the plugdata plugin. To make a plugin that works without plugdata, see [Compiling patches](compiling-patches.md).

## The example patch

Tiny Synth has three knobs and a keyboard. Load **plugdata** on a track in your DAW and create a new patch. Use VST3, AU or CLAP for this tutorial. The LV2 version doesn't let you rename parameters or edit their ranges in the sidebar.

If you can't type or use keyboard shortcuts in the plugin window, see [Keyboard input in DAW not working](troubleshooting.md#keyboard-input-in-daw-not-working).

1. Click the :icon-chevron: arrow next to the :icon-overlay: overlay button in the bottom bar. Under **Canvas**, turn on the pencil switch for **Border**.
2. Paste the patch below. Drag the dot at the bottom right corner of the dashed border until the title, all three knobs and the whole keyboard fit inside. Leave the wiring below the border.
3. Save the patch as `tiny-synth.pd` in a new folder called `tiny-synth`.

```
#X text 20 15 Tiny Synth;
#X obj 30 50 knob 60 200 8000 1 2000 cutoff-knob cutoff-set #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 2000 empty empty 0 8 0 0 0 1 0 0 0 0;
#X obj 130 50 knob 60 0.5 10 0 2 resonance-knob resonance-set #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 2 empty empty 0 8 0 0 0 1 0 0 0 0;
#X obj 230 50 knob 60 0 0.5 0 0.2 volume-knob volume-set #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 0.2 empty empty 0 8 0 0 0 1 0 0 0 0;
#X text 37 118 cutoff;
#X text 124 118 resonance;
#X text 243 118 volume;
#X obj 20 145 keyboard 14 70 3 3 0 0 empty empty;
#X obj 20 260 unpack f f;
#X obj 150 260 notein;
#X obj 20 300 mtof;
#X obj 20 340 bl.saw~;
#X obj 150 340 adsr~ 10 200 0.5 400;
#X obj 20 390 *~;
#X obj 70 430 r cutoff-knob;
#X obj 190 430 r resonance-knob;
#X obj 20 480 lowpass~ 2000 2;
#X obj 70 520 r volume-knob;
#X obj 20 560 *~ 0.2;
#X obj 20 600 dac~;
#X connect 7 0 8 0;
#X connect 8 0 10 0;
#X connect 8 1 12 0;
#X connect 9 0 10 0;
#X connect 9 1 12 0;
#X connect 10 0 11 0;
#X connect 11 0 13 0;
#X connect 12 0 13 1;
#X connect 13 0 16 0;
#X connect 14 0 16 1;
#X connect 15 0 16 2;
#X connect 16 0 18 0;
#X connect 17 0 18 1;
#X connect 18 0 19 0;
#X connect 18 0 19 1;
```

![Tiny Synth in edit mode, with the Border overlay around its interface](../../../images/plugdata/tiny-synth-border.webp)

The patch has two parts:

- At the top is the interface: a title, three knobs and a `[keyboard]`.
- Below it is the wiring: a sawtooth oscillator, an envelope, a `[lowpass~]` filter and a volume control, much like the synth from [Creating your first patch](first-patch.md#a-simple-synth). `[notein]` lets the DAW play the synth too.

The knobs have no cables. Each one sends its value to a name, set as its **Send symbol** in the Inspector, and a `[receive]` in the wiring picks it up: the cutoff knob sends to `cutoff-knob`, and `[r cutoff-knob]` passes the value to the filter (see [Sending without connections](subpatches.md#sending-without-connections)). That keeps the interface free of cables.

Switch to run mode and play a few notes on the keyboard.

If you're building an effect of your own, load **plugdata-fx** and take the track's audio from `[adc~]` (see [Effects](daw.md#effects)). The same steps for designing the interface and automating controls apply to effects.

## Plugin mode

In **plugin mode**, plugdata hides its toolbars, sidebar and tabs, and shows only your patch's interface, in a window that fits it. To anyone using it, the patch looks like a regular plugin.

Open it from the mode menu in the bottom bar (the :icon-chevron: arrow next to the :icon-edit-mode: mode button), or with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>. The bar at the top has a zoom menu, and a button to go back to edit mode.

Try it with Tiny Synth. You should see the whole keyboard and all three knobs. If anything is cut off, go back to edit mode and drag the dot to resize the border.

![Tiny Synth in plugin mode](../../../images/plugdata/plugin-mode.webp)

### Choosing what plugin mode shows

Plugin mode shows a fixed rectangle of your patch, the **patch bounds**:

- If the patch has [graph-on-parent](subpatches.md#graph-on-parent) enabled, it shows the graph area. Put your interface objects inside the graph area, and keep all the wiring outside it.
- Otherwise, it shows the area that starts at the canvas origin, with the patch's **Width** and **Height**.

There are several ways to see and change the patch bounds:

- Right-click an empty spot of the canvas, choose **Properties**, and set the **Width** and **Height**, or for graph-on-parent, the **Graph size** and **Graph position**, in the :icon-inspector: Inspector.
- Turn on the **Border** overlay: click the :icon-chevron: arrow next to the :icon-overlay: overlay button in the bottom bar, and enable **Border** under **Canvas**. A line shows the patch's **Width** and **Height**, and you can drag its corner to resize them. In a graph-on-parent patch, plugin mode shows the graph area instead, which this line doesn't follow.
- Hold <kbd>Alt</kbd>+<kbd>Shift</kbd> to temporarily show the overlays you've set to appear with the overlay button.

### Opening in plugin mode automatically

A patch can switch itself to plugin mode when it's opened, by sending the message `pluginmode` to `pd`. This `pd` isn't the `[pd]` of a subpatch: it's a built-in receiver that stands for plugdata itself. Combined with `[loadbang]`, the patch opens straight into its interface:

```
#X obj 250 480 loadbang;
#X msg 250 520 \; pd pluginmode;
#X connect 0 0 1 0;
```

The message box starts with a semicolon, which makes it send the rest of the message to the receiver whose name follows the semicolon (here: `pd`) instead of out of its outlet.

In edit mode, paste these two objects next to Tiny Synth's wiring. The new `[loadbang]` fires right away, so the patch switches to plugin mode as soon as you paste it. Use the pencil button at the top right to go back to edit mode and save the patch.

Some variations:

- `pluginmode 0` leaves plugin mode again.
- `pluginmode` followed by the name of a theme, like `pluginmode classic`, shows the patch in that theme while in plugin mode. You can also give the file name of a `.plugdatatheme` file that's saved next to your patch, to give your plugin a look of its own.

## DAW parameters

The DAW can automate up to 512 **parameters** in plugdata. Give Tiny Synth one for each knob. Use `synth-level` for the volume knob because `volume` already controls plugdata's master gain.

1. Open the :icon-parameters: **automation parameters** panel in the [sidebar](sidebar.md#automation-parameters).
2. Click **Add new parameter**. Double-click its name and type `cutoff`.
3. Click the `>` arrow on the left. Set the maximum to 8000 first, then the minimum to 200. Leave **Mode** set to **Float**. The cutoff knob itself still has a logarithmic scale.
4. Add `resonance` and `synth-level` the same way, using the ranges below. Leave both in **Float** mode.

| Parameter | Minimum | Maximum |
|---|---|---|
| `cutoff` | 200 | 8000 |
| `resonance` | 0.5 | 10 |
| `synth-level` | 0 | 0.5 |

Paste these three columns next to the wiring, below the border. Each `[param]` connects one knob to its parameter.

```
#X obj 250 430 r cutoff-knob;
#X obj 250 470 param cutoff;
#X obj 250 510 s cutoff-set;
#X obj 430 430 r resonance-knob;
#X obj 430 470 param resonance;
#X obj 430 510 s resonance-set;
#X obj 610 430 r volume-knob;
#X obj 610 470 param synth-level;
#X obj 610 510 s volume-set;
#X connect 0 0 1 0;
#X connect 1 0 2 0;
#X connect 3 0 4 0;
#X connect 4 0 5 0;
#X connect 6 0 7 0;
#X connect 7 0 8 0;
```

Sending `[param cutoff]` a number changes the parameter in the DAW, and it outputs the parameter's value whenever the DAW changes it. So `[r cutoff-knob]` passes the knob's value to the DAW, and `[s cutoff-set]` sends automation back to the knob, which has `cutoff-set` as its **Receive symbol**. This doesn't cause a feedback loop: `[param]` doesn't send a value to the DAW if it's the same as the last value it got from the DAW.

In other patches, a knob that sits next to its `[param]` can use cables in both directions instead of send and receive symbols. Here's a separate example.

```
#X obj 50 20 knob 50 200 8000 1 2000 empty empty #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 2000 empty empty 0 8 0 0 0 1 0 0 0 0;
#X obj 50 100 param cutoff;
#X connect 0 0 1 0;
#X connect 1 0 0 0;
```

:::note[Recording automation]
When you turn a plugin's knob while the DAW is recording automation, the DAW needs to know when you start and stop touching it. Give `[param]` a second argument of 1, like `[param cutoff 1]`, and it tells the DAW when you start moving a knob, and when you let go of it.

To do this yourself instead, send 1 to the right inlet of `[param]` when the change starts, and 0 when it ends.
:::

### Parameters that travel with the patch

Parameters you add in the panel are stored in your DAW project, not in the patch file. If you open the same patch in another project, or share it, its `[param]` objects have no parameter to control.

To make a patch bring its own parameters, send each `[param]` a `create` message when the patch loads. The three numbers set the default, minimum and maximum, in that order. If the parameter already exists, the message updates its default and range.

In edit mode, paste this `[loadbang]` and its three messages above the columns you added to Tiny Synth.

```
#X obj 250 330 loadbang;
#X msg 250 370 create 2000 200 8000;
#X msg 430 370 create 2 0.5 10;
#X msg 610 370 create 0.2 0 0.5;
#X connect 0 0 1 0;
#X connect 0 0 2 0;
#X connect 0 0 3 0;
```

Connect each message to the **left inlet** of the existing `[param]` in its column. From left to right, these are `[param cutoff]`, `[param resonance]` and `[param synth-level]`. Leave the connections from the `[receive]` objects in place.

**Save `tiny-synth.pd` again.** Load a fresh instance of plugdata in your DAW and open the saved patch. Click the pencil to leave plugin mode and check the automation parameters panel. You should see `cutoff` at 2000, `resonance` at 2 and `synth-level` at 0.2.

## Packaging your plugin

A finished patch often consists of more than one file: the main patch, abstractions, audio files, images. To make it easy to install and share, package it all into a single `.plugdata` file: a zip file with the extension `.plugdata`. It contains:

- the main `.pd` patch, and every file it needs to load, like abstractions, audio files and images
- optionally, a `meta.json` file describing the package

For Tiny Synth, that's the `tiny-synth` folder with `tiny-synth.pd` in it. Add this `meta.json` to the folder:

```json
{
  "Title": "Tiny Synth",
  "Author": "Me",
  "Release date": "2026-01-31",
  "Description": "A small synth with a filter",
  "Version": "1.0",
  "Patch": "tiny-synth.pd",
  "Scale": 1.0,
  "Zoom": 3
}
```

- `Title`, `Author`, `Release date`, `Description` and `Version` are shown when you right-click the patch in the Library. Without a `meta.json`, plugdata creates one when it installs the package, with the name of the `.plugdata` file as the title.
- `Patch` is the file name of the patch to open.
- `Scale` multiplies the size of the interface in plugin mode, for example `2.0` for twice as large.
- `Zoom` is the entry in plugin mode's zoom menu that the patch opens with: `1` for 50%, `2` for 75%, `3` for 100%, up to `7` for 200%. When you change the zoom in plugin mode, plugdata saves it here.

Without `Patch`, plugdata opens any `.pd` file at the top level of the package, so make sure there's only one. Put abstractions in a subfolder, and tell your patch where to find them (see [Abstractions in other folders](subpatches.md#abstractions-in-other-folders)).

To make a `.plugdata` file:

1. Zip your patch's folder. It doesn't matter whether the zip contains the folder itself, or only the files in it.
2. Change the extension of the zip file from `.zip` to `.plugdata`. plugdata only installs files with the `.plugdata` extension.

To install a `.plugdata` file, open it in plugdata or drag it onto the plugdata window. plugdata installs it in its patch **Library**, shown on the welcome screen, so you can open it with one click, both in the standalone app and inside your DAW.

## Turning a patch into a real plugin

Everything above runs your patch inside the plugdata plugin. To create a separate plugin of your own, that runs without plugdata, see [Compiling patches](compiling-patches.md). That uses the Heavy compiler, which supports a subset of Pd's objects.

Next: [Writing objects in Lua](lua.md).
