---
title: "Messages, math and timing"
---

The synths in the previous chapter were played by hand. In this chapter, the patch plays itself: you'll build a random melody generator and a drum sequencer.

Both patches play notes through plugdata's built-in General MIDI synth, so you don't have to build the sounds yourself.

:::note[The built-in GM synth]
The GM synth is on by default, on MIDI port 1 (channels 1–16). If you hear nothing, check that **Settings > MIDI > Internal GM Synth** is set to **Port 1**. In General MIDI, channel 10 is reserved for drums: each note number on it plays a different drum sound.

The plugin version has no GM synth. Send the notes to an instrument in your digital audio workstation (DAW) instead. See [Audio setup](audio-setup.md#in-a-daw).
:::

## A random melody

![The random melody patch](../../../images/screenshots/random-melody.webp)

```
#X obj 50 20 tgl 20 0 empty empty empty 17 7 0 10 #dfdfdf #000000 #000000 0 1;
#X obj 50 60 metro 200;
#X obj 50 100 random 8;
#X obj 50 140 change;
#X obj 50 180 * 2;
#X obj 50 220 + 60;
#X obj 50 260 makenote 100 180;
#X obj 50 300 noteout;
#X connect 0 0 1 0;
#X connect 1 0 2 0;
#X connect 2 0 3 0;
#X connect 3 0 4 0;
#X connect 4 0 5 0;
#X connect 5 0 6 0;
#X connect 6 0 7 0;
#X connect 6 1 7 1;
```

Paste or build this patch, switch to run mode and click the **toggle** at the top. From top to bottom:

- The **toggle** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd>) sends 1 when switched on and 0 when switched off.
- `[metro 200]` starts sending a bang every 200 milliseconds when it receives 1, and stops at 0. It's the clock that drives the patch.
- `[random 8]` outputs a random whole number from 0 to 7 each time it's banged.
- `[change]` only lets a number through if it's different from the previous one, so the melody never plays the same note twice in a row.
- `[* 2]` and `[+ 60]` turn the numbers 0–7 into the MIDI notes 60, 62, 64 ... 74: a whole-tone scale starting at middle C.
- `[makenote 100 180]` turns each number into a note with velocity 100, and automatically sends a matching note-off 180 milliseconds later.
- `[noteout]` sends the notes to the GM synth.

Every math operation has its own object: `[+]`, `[-]`, `[*]`, `[/]`, and more advanced ones like `[mod]`, `[pow]` or `[expr]` for whole formulas.

Try changing the numbers. A faster `[metro]`, a larger range for `[random]`, or `[* 3]` instead of `[* 2]` all change the character of the melody.

## A drum sequencer

The drum sequencer counts through 16 steps, and decides on each step which drums to play. You set its tempo in beats per minute (BPM).

![The drum sequencer patch](../../../images/screenshots/drum-sequencer.webp)

```
#X obj 50 20 tgl 20 0 empty empty empty 17 7 0 10 #dfdfdf #000000 #000000 0 1;
#X obj 200 20 loadbang;
#X msg 200 50 120;
#X floatatom 200 80 5 0 0 0 - - - 0;
#X text 250 80 BPM;
#X obj 200 110 t b f;
#X msg 140 150 15000;
#X obj 200 190 /;
#X obj 50 230 metro 125;
#X obj 50 270 count 15;
#X obj 50 330 sel 0 6 8;
#X obj 200 330 sel 4 12;
#X obj 330 330 t b b;
#X msg 50 380 36 110;
#X msg 200 380 38 100;
#X obj 400 370 random 50;
#X obj 400 410 + 50;
#X msg 330 450 42;
#X obj 50 430 makenote 100 50;
#X obj 330 490 makenote 100 50;
#X obj 50 480 noteout 10;
#X obj 330 530 noteout 10;
#X text 110 380 kick;
#X text 260 380 snare;
#X text 270 452 hi-hat;
#X connect 0 0 8 0;
#X connect 1 0 2 0;
#X connect 2 0 3 0;
#X connect 3 0 5 0;
#X connect 5 0 6 0;
#X connect 5 1 7 1;
#X connect 6 0 7 0;
#X connect 7 0 8 1;
#X connect 8 0 9 0;
#X connect 9 0 10 0;
#X connect 9 0 11 0;
#X connect 9 0 12 0;
#X connect 10 0 13 0;
#X connect 10 1 13 0;
#X connect 10 2 13 0;
#X connect 11 0 14 0;
#X connect 11 1 14 0;
#X connect 12 0 17 0;
#X connect 12 1 15 0;
#X connect 13 0 18 0;
#X connect 14 0 18 0;
#X connect 15 0 16 0;
#X connect 16 0 19 1;
#X connect 17 0 19 0;
#X connect 18 0 20 0;
#X connect 18 1 20 1;
#X connect 19 0 21 0;
#X connect 19 1 21 1;
```

Switch to run mode and click the toggle. You'll hear a basic rock beat with a lively hi-hat. Let's go through it in three parts.

### The clock

`[loadbang]` sends a bang as soon as the patch is opened. Here it triggers the message `120`, which sets the tempo number box to 120 BPM. Use `[loadbang]` whenever something needs to be set up when the patch loads, like initial values.

`[metro]` needs the time between two steps in milliseconds, so the BPM has to be converted. A beat lasts 60000 / BPM milliseconds, and each step is a sixteenth note, a quarter of a beat: 15000 / BPM milliseconds. That's what `[/]` calculates: 15000 divided by the BPM. Getting the numbers into `[/]` in the right order needs some care, which is what `[t b f]` is for (see [Message order](#message-order) below).

### The counter

`[count 15]` outputs the next number every time it's banged: 0, 1, 2 ... up to and including 15, and then starts again at 0. These are the 16 steps of the pattern.

### The drums

The step number goes to three places at once:

- `[sel 0 6 8]` (short for `[select]`) has one outlet for each of its arguments, and sends a bang out of it when its input matches. Anything else goes out of the extra outlet on the right. On steps 0, 6 and 8, it bangs the message `36 110`: drum 36 (kick) at velocity 110.
- `[sel 4 12]` does the same for the snare, on steps 4 and 12: the backbeat.
- The hi-hat plays on every step. On each step, `[random 50]` and `[+ 50]` pick a velocity from 50 to 99, so the hi-hats sound more human. Then the message `42` plays the hi-hat at that velocity.

The kick and snare messages, `36 110` and `38 100`, are lists. When a list arrives at an object's left inlet, its numbers are spread over the inlets: `[makenote]` gets 36 in its left inlet (the note) and 110 in its middle inlet (the velocity).

All drums go to `[noteout 10]`: the argument sets the MIDI channel to 10, where the GM synth plays drums. For example, 36 is a kick drum, 38 a snare and 42 a closed hi-hat.

Try editing the pattern: add steps to the `[sel]` objects, or use other drum sounds, like 39 (clap), 46 (open hi-hat) or 49 (crash cymbal).

## Message order

When an outlet is connected to several inlets, or an object has several outlets, the order in which the messages go out matters because of hot and cold inlets: a value has to be in a cold inlet *before* the hot inlet triggers the calculation.

Pd's rules:

- **Outlets fire from right to left.** `[unpack]`, `[makenote]` and most other objects with several outlets send their rightmost value first. This means cold inlets are filled before the hot left one, so you can connect them straight across. That's why `[makenote]` can connect directly to `[noteout]`.
- **Depth first.** Each message sets off a tree of further messages, which is run depth first: everything a message causes downstream happens completely before the next message is sent.
- **One outlet, several connections: in the order they were made.** If one outlet is connected to several inlets, the connection you made first receives the message first. Normally nothing in the patch shows you that order, unless you turn on the **Order** overlay (see [Overlays](interface.md#overlays)). It's easy to change by accident, so don't rely on it.

The last rule is where `[trigger]` (or `[t]` for short) comes in. It sends its input out of all its outlets, one at a time, from right to left. Each argument sets what its outlet sends: `b` a bang, `f` a float, `l` a list, `s` a symbol, `a` anything.

In the drum sequencer, `[t b f]` makes sure the BPM is set up correctly. When you change the BPM:

1. The right outlet (`f`) sends the new BPM to the right, cold inlet of `[/]`: the number to divide by.
2. Then the left outlet (`b`) bangs the message `15000` into the left, hot inlet. `[/]` calculates 15000 / BPM and sends it to `[metro]`.

In the hi-hat part, `[t b b]` does the same for the velocity: first the right outlet picks a random velocity and stores it in `[makenote]`'s cold middle inlet, then the left outlet plays the note.

:::note[Fanning out without [trigger]]
A common mistake is to connect one outlet to several inlets where the order matters. It might even work, until you delete and redo one of the connections, or copy part of the patch, and suddenly the order is different. Whenever the order matters, use `[trigger]`. plugdata can insert one for you: select the object whose outlet is connected to several places, and choose **Triggerize** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>T</kbd>).

If you're coming from Max: in Pd, the position of objects never affects the order in which messages are sent.
:::

:::note[Logical time]
All messages caused by one event, such as one tick of `[metro]`, form a **message cascade**, which happens at a single moment as far as Pd is concerned, no matter how many objects they pass through. Time only moves on between events. That's why the drums triggered by one step sound exactly together, and why timing in Pd is precise: a `[metro]` ticks at exact intervals in this logical time, no matter how busy the computer is.
:::

Next: [Subpatches and abstractions](subpatches.md), to keep growing patches organised.
