---
title: "Building plugins"
---

plugdata runs as a plugin inside your digital audio workstation (DAW), so any patch you build can be an instrument or effect in your music. This chapter shows how to make a patch work like a finished plugin.

If you haven't set up plugdata in your DAW yet, start with [Audio setup](audio-setup.md#in-a-daw).

## Plugin mode

In **plugin mode**, plugdata hides its toolbars, sidebar and tabs, and shows only your patch's interface, at a fixed size. To anyone using it, the patch looks like a regular plugin.

Open it from the mode menu in the bottom bar (the :icon-chevron: arrow next to the :icon-edit-mode: edit mode button), or with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>. The bar at the top has a menu to scale the interface up or down, and a button to go back to the editor.

![A patch in plugin mode](../../../images/screenshots/plugin-mode.webp)

### Choosing what plugin mode shows

Plugin mode shows a fixed rectangle of your patch, the **patch bounds**:

- If the patch has [graph-on-parent](subpatches.md#graph-on-parent) enabled, it shows the graph area. Put your interface objects inside the graph area, and keep all the wiring outside it.
- Otherwise, it shows the area from the top-left corner of the canvas, with the patch's **Width** and **Height**.

There are several ways to see and change the patch bounds:

- Right-click an empty spot of the canvas, choose **Properties**, and set the **Width** and **Height**, or for graph-on-parent, the **Graph size** and **Graph position**, in the :icon-inspector: Inspector.
- Turn on the **Border** overlay: click the :icon-chevron: arrow next to the :icon-overlay: overlay button in the bottom bar, and enable **Border** under **Canvas**. A line shows the edges of the patch bounds, and you can drag its corner to resize them.
- Hold <kbd>Alt</kbd>+<kbd>Shift</kbd> to temporarily show the overlays you've set to appear with the overlay button.

### Opening in plugin mode automatically

A patch can switch itself to plugin mode when it's opened, by sending the message `pluginmode` to `pd`. Combined with `[loadbang]`, the patch opens straight into its interface:

```
#X obj 50 20 loadbang;
#X msg 50 60 \; pd pluginmode;
#X connect 0 0 1 0;
```

The message box starts with a semicolon, which makes it send the rest of the message to the receiver named after it (here: `pd`) instead of out of its outlet.

Note that pasting this into a patch also creates a new `[loadbang]`, which fires right away: the patch switches to plugin mode as soon as you paste it. Use the button on the right of the bar at the top to go back to the editor.

Some variations:

- `pluginmode 0` leaves plugin mode again.
- `pluginmode` followed by the name of a theme, like `pluginmode classic`, shows the patch in that theme while in plugin mode. You can also give the file name of a `.plugdatatheme` file that's saved next to your patch, to give your plugin a look of its own.

## DAW parameters

To let the DAW automate your patch, like any other plugin, the patch needs **parameters**. plugdata offers up to 512 of them.

1. Open the :icon-parameters: **automation parameters** panel in the [sidebar](sidebar.md#automation-parameters).
2. Click **Add new parameter**. Give it a name, then click the `>` arrow at its left to set its range and mode (for example logarithmic, for frequencies).
3. In your patch, create `[param]` with the parameter's name, for example `[param cutoff]`. Alternatively, drag the parameter from the panel onto the canvas, which creates its `[param]` object for you.

   ![The automation parameters panel](../../../images/screenshots/parameters-panel.webp)

`[param cutoff]` outputs the parameter's value whenever the DAW changes it, and sending it a number changes the parameter in the DAW. To control it with a knob, connect the knob's outlet to `[param]`, and the outlet of `[param]` to the knob, so automation moves the knob too. This doesn't cause a feedback loop: `[param]` doesn't send a value to the DAW if it's the same as the last value it got from the DAW.

Instead of connecting the knob, you can also set its **Send symbol** to `cutoff-gui-s` and its **Receive symbol** to `cutoff-gui-r` in the Inspector. The knob then works the same as when it's connected to `[param cutoff]`.

:::note[Recording automation]
When you turn a plugin's knob while the DAW is recording automation, the DAW needs to know when you start and stop touching it. Send 1 to the right inlet of `[param]` when the change starts, and 0 when it ends.

Or give `[param]` a second argument of 1, like `[param cutoff 1]`, to do this automatically: it then tells the DAW when you start moving a knob, and when you let go of it.
:::

## Syncing to the DAW

`[playhead]` tells your patch what the DAW is doing: whether it's playing or recording, the tempo, the time signature, and the current position, in beats (*ppq*), samples and seconds. Use it to sync sequencers, LFOs and delays to the song.

Here's a replacement for the clock of the [drum sequencer](math-and-timing.md#a-drum-sequencer) that follows the DAW: instead of running its own `[metro]`, it calculates each step from the DAW's position, so it always stays in sync, also when the tempo changes or you start halfway through the song.

![The DAW-synced clock patch](../../../images/screenshots/playhead-clock.webp)

```
#X obj 50 20 playhead, f 56;
#X obj 50 70 change;
#X msg 110 110 set -1;
#X obj 440 70 unpack f f f;
#X obj 440 110 * 4;
#X obj 440 140 int;
#X obj 440 180 spigot;
#X obj 440 220 change;
#X obj 440 260 mod 16;
#X obj 440 300 print step;
#X connect 0 0 1 0;
#X connect 0 8 3 0;
#X connect 1 0 2 0;
#X connect 1 0 6 1;
#X connect 2 0 7 0;
#X connect 3 0 4 0;
#X connect 4 0 5 0;
#X connect 5 0 6 0;
#X connect 6 0 7 0;
#X connect 7 0 8 0;
#X connect 8 0 9 0;
```

`[playhead]` sends its values each time the DAW processes a buffer of audio. It starts with the playing state, in its first outlet, and ends with the position, in its last.

The playing state is 1 while the DAW plays, and 0 when it stops. The left `[change]` only lets it through when it changes, so when playback starts or stops. It then does two things:

- It opens or closes `[spigot]`, so steps only get through while the DAW plays.
- It triggers the message `set -1`, which resets the right `[change]` without making it output anything. That way, the first step plays even when you restart from the same position.

The position is a list, and `[unpack f f f]` splits it up. Its first value is the position in quarter notes, called *ppq*:

1. `[* 4]` turns quarter notes into sixteenth notes, the steps of the pattern, and `[int]` drops the fraction, so you get the number of the current step.
2. `[spigot]` only lets it through while the DAW plays.
3. The same step number arrives once per buffer until the next step starts, so the right `[change]` only lets it through when it differs from the previous one.
4. `[mod 16]` wraps it to the 16 steps of the pattern, like `[count 15]` did.

To use it in the drum sequencer, delete `[print step]`, and connect `[mod 16]` to the objects that `[count 15]` was connected to.

Since `[playhead]` reports the position once per DAW buffer, a step can start up to one buffer late. In the standalone app there's no DAW to follow: the playing state is always 0, so this clock only runs when plugdata runs in a DAW.

## Packaging your plugin

A finished patch often consists of more than one file: the main patch, abstractions, audio files, images. To make it easy to install and share, package it all into a single `.plugdata` file: a zip file with the extension `.plugdata`. It contains:

- the main `.pd` patch, and every file it needs to load, like abstractions, audio files and images
- optionally, a `meta.json` file describing the package

```json
{
  "Title": "My patch",
  "Author": "Me",
  "Release date": "2026-01-31",
  "Description": "My plugdata patch",
  "Version": "1.0",
  "Patch": "main.pd",
  "Scale": 1.0,
  "Zoom": 3
}
```

- **Title**, **Author**, **Release date**, **Description** and **Version** are shown when you right-click the patch in the Library. Without a `meta.json`, plugdata creates one when it installs the package, with the name of the `.plugdata` file as the title.
- **Patch** is the file name of the patch to open.
- **Scale** multiplies the size of the interface in plugin mode, for example `2.0` for twice as large.
- **Zoom** is the zoom plugin mode starts with, as a position in its zoom menu: `1` for 50%, `2` for 75%, `3` for 100%, up to `7` for 200%. When you change the zoom in plugin mode, plugdata saves it here.

Without **Patch**, plugdata opens any `.pd` file at the top level of the package, so make sure there's only one. Put abstractions in a subfolder, and tell your patch where to find them (see [Abstractions in other folders](subpatches.md#abstractions-in-other-folders)).

To make a `.plugdata` file:

1. Zip your patch's folder. It doesn't matter whether the zip contains the folder itself, or only the files in it.
2. Change the extension of the zip file from `.zip` to `.plugdata`. plugdata only installs files with the `.plugdata` extension.

To install a `.plugdata` file, open it in plugdata or drag it onto the plugdata window. plugdata installs it in its patch **Library**, shown on the welcome screen, so you can open it with one click, both in the standalone app and inside your DAW.

## Turning a patch into a real plugin

Everything above runs your patch inside the plugdata plugin. To create a separate plugin of your own, that runs without plugdata, see [Compiling patches](compiling-patches.md). That uses the Heavy compiler, which supports a subset of Pd's objects.

Next: [Writing objects in Lua](lua.md).
