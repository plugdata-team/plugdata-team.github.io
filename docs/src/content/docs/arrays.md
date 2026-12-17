---
title: "Arrays and audio files"
---

An **array** is a named list of numbers, stored in your patch. It can hold anything from a short melody to minutes of audio. Arrays are shown as a graph, so you can see their contents, and even draw into them with the mouse.

## Creating an array

Place an array from the add object menu, or with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>. Select it and open the :icon-inspector: **Inspector** to set its most important properties:

- **Name**: how objects refer to the array. Every array needs a unique name.
- **Size**: the number of values it holds.
- **Save contents**: whether the values are stored when you save the patch. Turn this off for arrays you fill when the patch loads, such as audio files, to keep the patch file small.
- **Range**: the range of values the graph shows.
- **Draw Style**, **Line width** and **Colour**, to change how it looks.

In run mode, you can draw into an array by dragging the mouse over it.

## A step sequencer

Here's a melody stored in an array called `melody`, played by a sequencer much like the drum sequencer from [Messages, math and timing](math-and-timing.md). Paste it, switch to run mode and click the toggle. Then draw into the array while it plays: each of the 16 steps is a note, from 0 at the bottom to 12 (an octave higher) at the top. Drawn values don't snap to whole numbers, but `[noteout]` rounds them down to whole notes.

![The step sequencer patch and its array](../../../images/screenshots/step-sequencer.webp)

```
#X obj 50 20 tgl 20 0 empty empty empty 17 7 0 10 #dfdfdf #000000 #000000 0 1;
#X obj 50 60 metro 200;
#X obj 50 100 count 15;
#X obj 50 140 tabread melody;
#X obj 50 180 + 60;
#X obj 50 220 makenote 100 150;
#X obj 50 260 noteout;
#X connect 0 0 1 0;
#X connect 1 0 2 0;
#X connect 2 0 3 0;
#X connect 3 0 4 0;
#X connect 4 0 5 0;
#X connect 5 0 6 0;
#X connect 5 1 6 1;
#N canvas 0 50 450 250 (subpatch) 0;
#X array melody 16 float 3;
#A 0 0 3 5 7 10 12 10 7 5 3 0 3 7 5 3 0;
#X coords 0 12 16 0 240 120 1 0 0;
#X restore 250 40 graph;
```

`[tabread melody]` takes an index and outputs the value stored there: step 0 gives the first value, step 15 the last. Its counterpart `[tabwrite melody]` stores a value at an index, so a patch can change the array too. Other useful array objects:

- `[array get]` and `[array set]` read and write the whole array, or a part of it, as a list
- `[array size]` gets or sets the size
- `[array define]` creates an array without showing a graph

## Audio files

Audio is just a long series of numbers, so it fits in an array too: one value per sample. A one-second sound at 48000 Hz takes an array of 48000 values.

`[sfload]` loads audio files into arrays. It supports practically any audio format, including WAV, AIFF, FLAC, MP3 and OGG. `[tabplay~]` plays an array back as a signal:

![The audio file player patch](../../../images/screenshots/audio-file-player.webp)

```
#X obj 50 20 bng 25 250 50 0 empty empty empty 0 -8 0 12 #dfdfdf #000000 #000000;
#X text 80 22 open;
#X obj 50 60 openpanel;
#X msg 50 100 load \$1;
#X obj 50 140 sfload sample;
#X obj 300 20 bng 25 250 50 0 empty empty empty 0 -8 0 12 #dfdfdf #000000 #000000;
#X text 330 22 play;
#X obj 300 100 tabplay~ sample;
#X obj 300 140 *~ 0.5;
#X obj 300 180 dac~;
#X connect 0 0 2 0;
#X connect 2 0 3 0;
#X connect 3 0 4 0;
#X connect 5 0 7 0;
#X connect 7 0 8 0;
#X connect 8 0 9 0;
#X connect 8 0 9 1;
#N canvas 0 50 450 250 (subpatch) 0;
#X array sample 100 float 0;
#X coords 0 1 100 -1 400 140 1 0 0;
#X restore 50 220 graph;
```

In run mode, click **open** and choose an audio file, then click **play**. Here's what happens:

1. `[openpanel]` shows a file dialog, and outputs the path of the file you chose.
2. The message `load $1` fills in that path for `$1`, and tells `[sfload sample]` to load the file into the array `sample`. The array is resized to exactly the length of the file.
3. `[tabplay~ sample]` plays the array from start to end each time it's banged.

The file is now part of the array, and you can see its waveform in the graph. You can also send `load` messages with a fixed file name, like `load drums.wav`, and trigger them with `[loadbang]`. File names are relative to the folder the patch is saved in. To get the full path of a file, drag it from your computer onto the canvas: plugdata creates a message box with its path.

:::note[Using [soundfiler] instead]
Pd's own `[soundfiler]` does the same with the message `read -resize $1 sample`, but supports fewer formats (WAV, AIFF, CAF and NeXT). It can also save an array as an audio file, with a `write` message.
:::

:::note[Reading arrays at any speed]
`[tabplay~]` always plays at the original speed. To play an array faster, slower, backwards or from any point, feed `[tabread4~]` a signal of positions (in samples), for example from a `[line~]` or `[phasor~]`. `[tabplayer~]` does this for you, with speed, looping and start and end points built in.

The same idea turns an array into an oscillator: `[tabosc4~]` loops through an array at any frequency, so you can draw your own waveform and play it as a synth.
:::

:::note[Playing files without arrays]
Arrays are kept in memory, which is ideal for short sounds that you want to play often or manipulate. For long files like full songs or field recordings, `[play.file~]` is the better choice: it plays files directly from disk, without loading them first.
:::

Next: [Building plugins](building-plugins.md).
