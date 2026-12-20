---
title: "Arrays and audio files"
---

An **array** is a named series of numbers, stored in your patch. It can hold anything from a short melody to minutes of audio. Arrays are shown as a graph, so you can see their contents, and draw into them with the mouse.

## Creating an array

Place an array from the add object menu, or with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>. Select it and open the :icon-inspector: **Inspector** to set its most important properties:

- **Name**: how objects refer to the array. Every array needs a unique name.
- **Size**: the number of values it holds.
- **Save contents**: whether the values are stored when you save the patch. New arrays have this set to **No**. Set it to **Yes** for anything you draw or type in and want to keep. Leave it at **No** for arrays you fill when the patch loads, such as audio files, to keep the patch file small.
- **Range**: the lowest and highest value the graph shows, at its bottom and top.
- **Draw Style**, **Line width** and **Colour**, to change how it looks.

In run mode, you can draw into an array by dragging the mouse over it.

## A step sequencer

Here's a melody stored in an array called `melody`. Like the drum sequencer from [Messages, math and timing](math-and-timing.md), it plays through the standalone app's built-in GM synth. Turn down your device's volume first. The toolbar volume slider doesn't affect the GM synth.

Paste the example into a new patch, switch to run mode and click the toggle. Draw into the array while it plays. Each of the 16 steps is a note, from 0 at the bottom to 12 (an octave higher) at the top. `[+ 60]` shifts these values up to the MIDI notes 60 to 72, starting at middle C. Drawn values don't snap to whole numbers, but `[noteout]` rounds them down.

![The step sequencer patch and its array](../../../images/plugdata/step-sequencer.webp)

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

`[tabread melody]` takes an index (a position in the array, counting from 0) and outputs the value stored there: step 0 gives the first value, step 15 the last. Its counterpart `[tabwrite melody]` (not used in this example) stores a value at an index, so a patch can change the array too. Other useful array objects:

- `[array get]` and `[array set]` read and write the whole array, or a part of it, as a list
- `[array size]` gets or sets the size
- `[array define]` creates an array without showing a graph

Click the toggle again to stop the sequencer before you try the next patch.

## Audio files

Audio is just a long series of numbers, so it fits in an array too: one value per sample. A one-second sound at 48000 Hz takes an array of 48000 values.

`[sfload]` loads audio files into arrays. It supports the common audio formats, including WAV, AIFF, FLAC, MP3, OGG, Opus and AAC. `[tabplay~]` plays an array back as a signal. Paste this player into a new patch.

![The audio file player patch](../../../images/plugdata/audio-file-player.webp)

```
#X obj 50 20 bng 25 250 50 0 empty empty empty 0 -8 0 12 #dfdfdf #000000 #000000;
#X text 80 22 open;
#X obj 50 60 openpanel;
#X msg 50 100 load \$1;
#X msg 130 100 load drum-loop.flac;
#X obj 50 140 sfload sample;
#X obj 330 20 bng 25 250 50 0 empty empty empty 0 -8 0 12 #dfdfdf #000000 #000000;
#X text 360 22 play;
#X obj 330 100 tabplay~ sample;
#X obj 330 140 *~ 0.5;
#X obj 330 180 dac~;
#X connect 0 0 2 0;
#X connect 2 0 3 0;
#X connect 3 0 5 0;
#X connect 4 0 5 0;
#X connect 6 0 8 0;
#X connect 8 0 9 0;
#X connect 9 0 10 0;
#X connect 9 0 10 1;
#N canvas 0 50 450 250 (subpatch) 0;
#X array sample 100 float 0;
#X coords 0 1 100 -1 400 140 1 0 0;
#X restore 50 220 graph;
```

In run mode, click `load drum-loop.flac` to load a drum loop that comes with plugdata. You should see its waveform in the graph. Click the button next to *play* to hear it.

To stop playback early, switch to edit mode and add a message box containing `stop` next to *play*. Connect it to the inlet of `[tabplay~ sample]`. Switch back to run mode, start the loop again and click `stop` while it plays.

Now try a file of your own.

1. Click the button next to *open*. `[openpanel]` shows a file dialog.
2. Choose a file. `[openpanel]` sends its path to the message box, where it takes the place of `$1` in `load $1`. `[sfload sample]` resizes the array to fit the file and loads the audio. For a stereo file, this patch loads just the left channel.
3. Click *play* again. Each bang starts `[tabplay~ sample]` at the beginning of the array. It plays until it reaches the end or receives `stop`.

To load a file when the patch opens, trigger a `load` message with `[loadbang]`. plugdata looks for a file name without a folder, like `drum-loop.flac`, in the folder the patch is saved in, and then in its [search paths](settings.md#paths). To get the full path of a file, drag it from your computer onto the canvas: plugdata creates a message box with its path.

:::note[Playback speed]
`[tabplay~]` plays one array value per sample. The drum loop's sample rate is 44100 Hz, so it plays a little too fast and too high if plugdata is running at 48000 Hz. To hear it at its original speed, replace `[tabplay~ sample]` with `[tabplayer~ -sr 44100 sample]`. For other files, use the file's sample rate after `-sr`.
:::

Arrays keep the whole file in memory. For long recordings, `[play.file~]` lets you play the file directly from disk.

:::note[Reading arrays with a signal]
For more control over playback, `[tabread4~]` reads an array at positions you specify with a signal, in samples. You can use `[line~]` to move through it at any speed or in either direction.

`[tabosc4~]` uses an array as an oscillator waveform. Its size must be a power of two plus 3, for example 515 samples.
:::

Next: [Building plugins](building-plugins.md).
