---
title: "Basic principles"
---

A plugdata patch is a set of **objects** linked by **connections** (also called *patch cords*). Each object does one job, such as generating a tone, adding two numbers or showing a slider. Objects receive input through **inlets** at the top and send output through **outlets** at the bottom. Messages and signals always flow from an outlet into an inlet.

In this guide, objects are written in square brackets: `[osc~ 440]` is the `osc~` object with the argument `440`. The words after the name are its **creation arguments**, which set the object up. Click an object name to open its page in the [object reference](reference.md).

## Signal and control

Pd has two kinds of data: **signals** for audio, and **messages** for control events. A connection carries one or the other, depending on the outlet it comes from.

### Signal

A **signal** is a continuous stream of numbers, one for every sample at the sample rate: at 48000 Hz, that's 48000 numbers per second. Signals carry audio, and anything else that needs to change smoothly at audio rate, such as an envelope or a modulation source.

- Signal objects have a tilde (`~`) at the end of their name: `[osc~]`, `[*~]`, `[dac~]`.
- Signal connections are drawn with stripes, control connections are solid.
- A signal never stops: as long as DSP is on (see below), every signal object computes a new value for every sample, even when that value is 0.

![Solid control connections and striped signal connections](../../../images/screenshots/signal-and-control.webp)

You can connect a control outlet to most signal inlets: numbers that arrive there are converted to a signal automatically. The other way around isn't possible; to turn a signal into numbers, you need an object that measures it at the moments you choose, such as `[snapshot~]`.

:::note[Multichannel signals]
A single signal connection can carry several channels at once. Such a **multichannel** signal behaves like a bundle of separate signals that you can process with one chain of objects: feed a 4-channel signal into `[*~ 0.5]` and all 4 channels are multiplied. [Creating your first patch](first-patch.md#going-polyphonic) uses this to build a polyphonic synth.
:::

### Control

Control objects work sporadically, as the result of an event, such as a key being pressed, a slider being moved or a timer ticking. They communicate with **messages**, sent at a single moment. Nothing happens on a control connection until a message is sent through it.

A message is a list of words and numbers. The most common kinds are:

- a **float**: a single number, like `440`
- a **bang**: a message with no value, meaning "do it now"
- a **symbol**: a single word, like `symbol hello`
- a **list**: several values, like `60 100`

### Methods

What an object does with a message depends on the message's type, called its **selector**. In a message that starts with a word, that word is the selector: `stop` is a *stop* message, and `set 5` is a *set* message with the argument `5`.

An object only understands the messages it has a **method** for, much like functions you can call on it. For example, `[metro 500]` sends a bang every 500 milliseconds. It has methods for:

- a float: a non-zero number starts it, `0` stops it
- `bang`: starts it
- `stop`: stops it

So sending `stop` to `[metro]` calls its stop method. Sending it a message it has no method for, such as `hello`, prints an error to the console. An object's help file lists all of its methods: right-click the object and choose **Help**.

Most objects take these messages in their **first (leftmost) inlet**. The other inlets usually accept just one kind of value, such as a number that sets a parameter.

The first inlet is also usually the only one that makes an object produce output; the others merely store their value for the next time the first inlet receives something. In `[+ 1]`, sending `5` to the right inlet changes what's added, but outputs nothing. Sending `2` to the left inlet then outputs `7`. This is why the leftmost inlet is called **hot** and the others **cold**. [Messages, math and timing](math-and-timing.md) shows why this matters.

## DSP on and off

Signal processing (DSP) only runs while it's switched on. Toggle it with the :icon-power: **power button** in the toolbar, or with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>.</kbd>.

With DSP off, signal objects are silent and use no CPU. Control objects keep working: a `[metro]` keeps ticking and the console keeps printing.

If your patch doesn't make a sound, check DSP first. If DSP is on and you still hear nothing, check that the right output device is selected (see [Choosing your audio device](audio-setup.md#choosing-your-audio-device)).

:::note[Blocks]
Pd processes audio in **blocks** of 64 samples at a time. Messages are never handled during a block, only between blocks, so a message can affect the audio at most 64 samples (about 1.3 ms at 48000 Hz) after it was sent.
:::

## Placing and connecting objects

To place a new object, press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>1</kbd> and type its name. While you type, plugdata suggests matching objects. Click on an empty spot of the canvas to finish typing.

![Suggestions while typing an object name](../../../images/screenshots/autocomplete.webp)

You can also click the :icon-add-object: **add object** button in the toolbar to pick an object from a menu.

![The add object menu](../../../images/screenshots/add-object-menu.webp)

To connect two objects, drag between an outlet and an inlet. To delete an object or a connection, select it and press <kbd>Backspace</kbd>.

### Pd or Max shortcuts

The first time you start plugdata, it asks whether you want **Pure Data style** or **Max/MSP style** shortcuts for placing objects. This guide uses the Pure Data style. If you picked Max style, use this table to translate:

| To place a... | Pure Data style | Max/MSP style |
|---|---|---|
| Object | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>1</kbd> | <kbd>N</kbd> |
| Message | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>2</kbd> | <kbd>M</kbd> |
| Number box | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>3</kbd> | <kbd>F</kbd> |
| Comment | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>5</kbd> | <kbd>C</kbd> |
| Bang | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> | <kbd>B</kbd> |
| Toggle | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> | <kbd>T</kbd> |
| Vertical slider | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> | <kbd>S</kbd> |

All other shortcuts are the same in both styles. To switch styles, click **Reset to Pd defaults** or **Reset to Max defaults** under **Settings > Shortcuts**. Both reset all your shortcuts. You can also change any single shortcut there.

## Edit mode and run mode

A patch is either being edited or being played:

- In **edit mode**, you place, move, connect and delete objects.
- In **run mode**, the patch is locked, and clicking interacts with it: dragging sliders, clicking buttons, playing keyboards.

Switch between them with the :icon-edit-mode: **edit mode** button in the bottom bar, or with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>. While in edit mode, you can hold <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> to use the patch temporarily as if it were in run mode.

:::note[Presentation mode and plugin mode]
Next to edit and run mode, the mode menu in the bottom bar (the :icon-chevron: arrow next to the edit mode button) has two more ways to view a patch:

- :icon-presentation: **Presentation mode** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>P</kbd>) locks the patch and hides everything except the interface objects, such as knobs, sliders and keyboards. The wiring is still there, just out of sight, so you can play the patch without the clutter.
- :icon-plugin-mode: **Plugin mode** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>) goes further: it hides plugdata's own toolbars and sidebar too, and shrinks the window to just the patch's area, so the patch looks and feels like a regular plugin. [Building plugins](building-plugins.md) explains how to make the most of it.

![The mode menu](../../../images/screenshots/mode-menu.webp)
:::

## Patches as text

Pd patches are stored as plain text. Every line describes one object or connection, for example `#X obj 50 60 osc~ 440;` places an `[osc~ 440]` at position 50, 60. When you copy objects in plugdata, this text is what ends up on your clipboard.

That works the other way too: copy patch text from anywhere (a website, a forum post, a chat message) and paste it on a canvas with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>V</kbd>, and plugdata recreates the objects and connections. The example patches in this documentation have a **Copy** button. Pasting into a text editor works as well, if you want to share part of a patch as text.

## The console and [print]

The :icon-console: **console** in the sidebar shows messages from your patch, including errors. When something doesn't work, check it first: a mistyped object name or a message an object doesn't understand shows up there.

To see what's going through a control connection, connect it to a `[print]` object. Every message it receives appears in the console. Give it an argument, like `[print pitch]`, to label its output when you have several. Signals can't be printed; to look at them, use a scope such as `[scope~]`.

![Messages from [print] in the console](../../../images/screenshots/console.webp)

:::note[Seeing what flows through a connection]
You can also see what's going through a connection by hovering over it while the patch is running:

- On a **control** connection, you see the last message that went through it.
- On a **signal** connection, you see a small live view of the signal's waveform.

![Hovering over a signal connection](../../../images/screenshots/connection-hover.webp)

This is on by default. It costs a little CPU, so in a heavy patch you may want to turn it off with the **Debug** setting under [Overlays](interface.md#overlays). That section also lists the other information you can show on top of your patch.
:::
