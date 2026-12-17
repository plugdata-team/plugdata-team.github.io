---
title: "Subpatches and abstractions"
---

Patches grow quickly. The drum sequencer from the [previous chapter](math-and-timing.md) already has over twenty objects, and a full instrument easily has hundreds. This chapter shows how to split a patch into smaller parts, and how to reuse them.

## Subpatches

A subpatch is an object that contains a patch of its own. Create an object named `[pd]` followed by a name, like `[pd hihat]`, and a new, empty canvas opens in a tab. Whatever you put in there runs as part of your patch, and is saved in the same file. If you copy a subpatch, each copy can be changed separately.

To connect the subpatch to the outside world, place `[inlet]` and `[outlet]` objects inside it (`[inlet~]` and `[outlet~]` for signals). Each one adds an inlet or outlet to the `[pd hihat]` box, in the same left-to-right order as they are placed inside.

Here's the hi-hat from the drum sequencer as a subpatch. Paste it, open it by clicking on it in run mode (or right-click it and choose **Open**), and have a look:

```
#N canvas 100 100 400 300 hihat 0;
#X obj 30 20 inlet;
#X obj 30 50 t b b;
#X obj 100 90 random 50;
#X obj 100 120 + 50;
#X msg 30 160 42;
#X obj 30 200 makenote 100 50;
#X obj 30 240 noteout 10;
#X connect 0 0 1 0;
#X connect 1 0 4 0;
#X connect 1 1 2 0;
#X connect 2 0 3 0;
#X connect 3 0 5 1;
#X connect 4 0 5 0;
#X connect 5 0 6 0;
#X connect 5 1 6 1;
#X restore 50 20 pd hihat;
```

In the drum sequencer, you could replace the hi-hat objects with it: delete them, and connect the output of `[count]` to `[pd hihat]`.

You don't have to create subpatches by hand. Select a group of objects and choose **Encapsulate** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>): plugdata moves them into a new subpatch, and adds inlets and outlets for any connections to the rest of the patch.

## Abstractions

A subpatch exists only once, inside the patch it was made in. To reuse a piece of patch, save it as a file instead. Any patch saved in the same folder as your main patch can be used as an object: if you save a patch as `hihat.pd`, then `[hihat]` creates a copy of it. Such a patch-used-as-object is called an **abstraction**.

Each copy has its own state, but they all share the same file: change it, and every copy changes. That makes abstractions the main way to build your own library of reusable parts.

### Arguments

Abstractions become really useful with **arguments**. Inside an abstraction, `$1` stands for its first argument, `$2` for the second, and so on. Let's turn the hi-hat into a general drum player, where the argument is the drum sound:

1. Create a new patch (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>N</kbd>), paste the patch below, and save it as `drum.pd` in the same folder as your drum sequencer.
2. In the drum sequencer, create `[drum 42]` for a closed hi-hat, `[drum 46]` for an open hi-hat, `[drum 39]` for a clap. Connect `[count]` to one to play it on every step, or an outlet of a `[sel]` to play it on specific steps.

![The inside of drum.pd](../../../images/screenshots/drum-abstraction.webp)

```
#X obj 30 20 inlet;
#X obj 30 50 t b b;
#X obj 100 90 random 50;
#X obj 100 120 + 50;
#X obj 30 160 f \$1;
#X obj 30 200 makenote 100 50;
#X obj 30 240 noteout 10;
#X connect 0 0 1 0;
#X connect 1 0 4 0;
#X connect 1 1 2 0;
#X connect 2 0 3 0;
#X connect 3 0 5 1;
#X connect 4 0 5 0;
#X connect 5 0 6 0;
#X connect 5 1 6 1;
```

In the object box `[f $1]`, `$1` is replaced by the abstraction's first argument when the abstraction is created, so in `[drum 46]` it becomes `[f 46]`, and every bang plays note 46.

:::note[$1 in message boxes]
In a message box, `$1` means something else: it's replaced by the first value of the message that arrives at the message box, each time one arrives. That's why `[f $1]` is an object box: a message box would replace `$1` with the incoming value, and a bang from `[t b b]` has none.
:::

### Abstractions in other folders

plugdata looks for abstractions next to the patch that uses them, and in the folders listed under **Settings > Paths**. To keep your abstractions in a subfolder, add `[declare -path foldername]` to your main patch, or include the folder in the name, like `[foldername/drum]`.

## Sending without connections

Sometimes a connection would have to cross the whole patch, or reach into a subpatch. `[send]` and `[receive]` (`[s]` and `[r]` for short) pass messages without a connection: every message sent to `[s volume]` comes out of every `[r volume]`, anywhere in any open patch. For signals, use `[send~]` and `[receive~]`, or `[throw~]` and `[catch~]` to mix several signals into one.

Many interface objects, like knobs and sliders, can also send and receive directly: set their **Send symbol** and **Receive symbol** in the Inspector.

:::note[Local names with $0]
Send names are global: if two copies of an abstraction both use `[r volume]`, they receive each other's messages. To keep names local to one copy, start them with `$0`. Inside a patch, `$0` is replaced by a number that's unique to each copy, so `[r $0-volume]` in one copy never hears `[s $0-volume]` in another. The same goes for array names (see [Arrays and audio files](arrays.md)).
:::

## Graph-on-parent

A subpatch or abstraction normally shows up as a plain box with its name. With **graph-on-parent**, it shows a part of its contents instead, so you can build interface objects with your own controls: a drum pad with a volume knob, or a synth voice with its own panel.

1. Open the subpatch or abstraction, right-click an empty spot of its canvas and choose **Properties**.
2. In the Inspector, set **Is graph** to **Yes**. A rectangle appears on the canvas: the **graph area**.
3. Move the knobs, sliders and other interface objects you want to show into the rectangle. To change its size, drag one of its corners; to move it, hold <kbd>Shift</kbd> and drag a corner. You can also set **Graph size** and **Graph position** in the Inspector.

   ![The graph area inside a subpatch](../../../images/screenshots/graph-on-parent-inside.webp)
4. On the parent patch, the box now shows the interface objects inside the graph area. The rest of the subpatch, with all its connections, stays hidden. The box also shows the subpatch's name and arguments in its top-left corner, on top of your controls. To leave them out, set **Hide name and arguments** to **Yes**.

Graph-on-parent is also a way to design the interface of a patch you want to use as a plugin: plugin mode then shows just the graph area (see [Building plugins](building-plugins.md#choosing-what-plugin-mode-shows)).

![The same subpatch seen from its parent patch](../../../images/screenshots/graph-on-parent.webp)

Next: [Arrays and audio files](arrays.md).
