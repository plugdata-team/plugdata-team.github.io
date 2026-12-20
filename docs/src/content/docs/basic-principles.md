---
title: "Basic principles"
---

A plugdata patch is a set of **objects** linked by **connections** (also called *patch cords*). Each object does one job, such as generating a tone, adding two numbers or showing a slider. Objects receive input through **inlets** at the top and send output through **outlets** at the bottom. Messages and signals always flow from an outlet into an inlet.

In this guide, objects are written in square brackets: `[osc~ 440]` is the `osc~` object with the argument `440`. The words after the name are its **creation arguments**, which set the object up. On this site, click an object name to open its page in the [object reference](reference.md).

![An object's name and argument, and a connection from an outlet to an inlet](../../../images/plugdata/object-anatomy.webp)

## Edit mode and run mode

A patch is either being edited or being played:

- In **edit mode**, you place, move, connect and delete objects.
- In **run mode**, the patch is locked, and you can use its sliders, buttons and keyboards.

Switch between them with the :icon-edit-mode: **mode button** in the bottom bar, or with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>. While in edit mode, you can hold <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> to use the patch temporarily as if it were in run mode.

:::note[Presentation mode and plugin mode]
Besides edit and run mode, there are two more ways to view a patch. Both are in the mode menu, which opens with the :icon-chevron: arrow beside the mode button in the bottom bar:

- :icon-presentation: **Presentation mode** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>P</kbd>) locks the patch and hides everything except the interface objects, such as knobs, sliders and keyboards.
- :icon-plugin-mode: **Plugin mode** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>) goes further. It hides plugdata's own toolbars and sidebar too, and shrinks the window to just the patch's area, so the patch looks and feels like a regular plugin. See [Building plugins](building-plugins.md).

![The mode menu](../../../images/plugdata/mode-menu.webp)
:::

## Placing and connecting objects

Create a new patch with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>N</kbd>. It opens in edit mode. Move the pointer to where you want the object and press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>1</kbd> (<kbd>N</kbd> with [Max/MSP style shortcuts](#keyboard-shortcuts)). Type `osc~ 440` without the brackets, then click an empty spot on the canvas to finish and clear the selection.

While you type, plugdata suggests matching objects. If you see the rest of the name in grey, <kbd>Enter</kbd> accepts the suggestion. Otherwise, <kbd>Enter</kbd> finishes the object. If you leave it selected, plugdata can [connect the next object automatically](editing-patches.md#autopatching).

![Suggestions while typing an object name](../../../images/plugdata/autocomplete.webp)

You can also click the :icon-add-object: **add object** button in the toolbar to pick an object from a menu.

![The add object menu](../../../images/plugdata/add-object-menu.webp)

To connect two objects, drag from an outlet of one to an inlet of the other. To delete an object or a connection, select it and press <span class="pc-only"><kbd>Backspace</kbd> or </span><kbd>Delete</kbd>.

### Keyboard shortcuts

You can use **Pure Data style** or **Max/MSP style** shortcuts for placing objects. This guide uses the Pure Data style.

| To place a... | Pure Data style | Max/MSP style |
|---|---|---|
| Object | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>1</kbd> | <kbd>N</kbd> |
| Message | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>2</kbd> | <kbd>M</kbd> |
| Float box | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>3</kbd> | <kbd>F</kbd> |
| Comment | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>5</kbd> | <kbd>C</kbd> |
| Bang | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> | <kbd>B</kbd> |
| Toggle | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> | <kbd>T</kbd> |
| Vertical slider | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> | <kbd>S</kbd> |

To switch styles, go to **Settings > Shortcuts** and click **Reset to Pd defaults** or **Reset to Max defaults**. You can also change individual shortcuts there.

## Signal and control

Pd has two kinds of data: **signals** for audio, and **messages** for control events. A connection carries one or the other, depending on the outlet it comes from.

### Signal

A **signal** is a continuous stream of numbers: 48000 numbers per second at a sample rate of 48000 Hz. Each number is called a **sample**. Signals carry audio, and anything else that needs to change smoothly at audio rate, such as an envelope or a modulation source.

- Signal objects have a tilde (`~`) at the end of their name: `[osc~]`, `[*~]`, `[dac~]`.
- Signal connections are drawn with stripes, control connections are solid.
- In the default theme, signal inlets and outlets are orange, and control ones are blue.
- A signal never stops: as long as [DSP is on](#dsp-on-and-off), every signal object computes a new value for every sample, even when that value is 0.

![Solid control connections and striped signal connections](../../../images/plugdata/signal-and-control.webp)

You can connect a control outlet to most signal inlets: numbers that arrive there are converted to a signal automatically. Where an inlet can't do that, the console shows an error, and you need a `[sig~]` object in between to do the conversion. A signal outlet can't be connected to a control inlet. To turn a signal into numbers, you need an object that measures it at the moments you choose, such as `[snapshot~]`.

### Control

Control objects only act when something happens, such as a key being pressed, a slider being moved or a timer ticking. They communicate with **messages**, sent at a single moment. Nothing happens on a control connection until a message is sent through it.

A message is made of words and numbers. The most common kinds are:

- a **float**: a single number, like `440`
- a **bang**: a message with no value, meaning "do it now"
- a **symbol**: a word sent as a value, like `symbol hello`
- a **list**: several values, like `60 100`

#### Hot and cold inlets

What an object does with a message depends on which inlet receives it. Try this with `[+ 1]`. In edit mode, click **Copy** below and paste the patch on the canvas with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>V</kbd>.

```
#X floatatom 50 20 5 0 0 0 - - - 0;
#X floatatom 110 20 5 0 0 0 - - - 0;
#X obj 50 60 + 1;
#X floatatom 50 100 5 0 0 0 - - - 0;
#X connect 0 0 2 0;
#X connect 1 0 2 1;
#X connect 2 0 3 0;
```

Switch to run mode. Drag the float box on the right up to 5. The bottom box stays at 0. Now drag the box on the left up to 2. The bottom box shows 7.

The right inlet is **cold**. It stores the number to add, replacing the initial value of 1. The left inlet is **hot**. Each number it receives makes `[+ 1]` calculate and output a new sum. On most objects, the leftmost inlet is hot and the others are cold. [Messages, math and timing](math-and-timing.md) shows why this matters.

### Methods

Some objects accept named messages called **methods** at their leftmost inlet. For example, `stop` tells `[metro]` to stop sending bangs.

A method can take arguments. For example, `set 5` tells a float box to display 5 without sending it out. Here `set` is the [selector](glossary.md#selector) and `5` is the argument.

To see which methods an object accepts, right-click it and choose **Reference**. If you send a message the object doesn't understand, the [console](#the-console-and-print) shows an error.

### Message boxes

A **message box** holds a message, and sends it out when you click it in run mode, or when it receives a bang or almost any other message. A few messages do something else: `set`, for example, changes what's in the box. The message box's [reference page](../reference/vanilla/msg/) lists them all.

Try `set 5` in the [patch above](#hot-and-cold-inlets). In edit mode, place a message box with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>2</kbd>, type `set 5` and connect it to the top left float box. Click the message box in run mode. The float box changes to 5, but the sum stays at 7.

In this guide, "the message `120`" means a message box containing `120`.

## DSP on and off

Signal processing (DSP) only runs while it's switched on. Toggle it with the :icon-power: **power button** in the toolbar, or with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>.</kbd>.

With DSP off, signal objects are silent and use no CPU. Control objects keep working. A `[metro]` keeps ticking and the console keeps printing.

If your patch doesn't make a sound, check DSP first. If the power button is orange instead of blue, DSP is on but no audio is running: in the standalone app no audio device is active, and in a DAW the DAW isn't running the plugin (see [Power button](interface.md#power-button)). If the button is blue and you still hear nothing, check that the right output device is selected (see [Choosing your audio device](audio-setup.md#choosing-your-audio-device)).

## Patches as text

Pd patches are stored as plain text. Every line describes one object or connection, for example `#X obj 50 60 osc~ 440;` places an `[osc~ 440]` at position 50, 60. When you copy objects in plugdata, this text is what ends up on your clipboard.

To share part of a patch, copy the objects and paste them into a text editor or a forum post. You can paste patch text back onto the canvas in edit mode with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>V</kbd>. The examples in this documentation have a **Copy** button.

Only paste patches from sources you trust. Objects can start running as soon as you paste them.

## The console and [print]

The :icon-console: **console** in the sidebar shows messages from your patch, including errors. When something doesn't work, check here first. A mistyped object name or a message an object doesn't understand shows up there.

To see what's going through a control connection, connect it to a `[print]` object. Every message it receives appears in the console. Give it an argument, like `[print pitch]`, to label its output when you have several. `[print]` doesn't accept signals. To look at a signal, use `[scope~]`, which draws its waveform, or `[numbox~]`, which shows its value as a number.

![A patch with [print], and its messages in the console](../../../images/plugdata/console-patch.webp)

:::note[Seeing what flows through a connection]
In edit mode, you can also see what's going through a connection by hovering over it:

- On a **control** connection, you see the last message that went through it.
- On a **signal** connection, you see a small live view of the signal's waveform.

![Hovering over a signal connection](../../../images/plugdata/connection-hover.webp)

This is on by default. It costs a little CPU, so in a large patch you may want to turn it off with the **Debug** setting under [Overlays](interface.md#overlays).
:::

**[Build your first patch](first-patch.md)** and learn how to play a sine wave, then a simple synth.
