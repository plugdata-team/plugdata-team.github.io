---
title: "Messages, math and timing"
---

The synth in the previous chapter was played by hand. In this chapter, the patch plays itself. You'll build a random melody generator and a drum sequencer.

Both patches play notes through plugdata's built-in General MIDI synth, so you don't have to build the sounds yourself.

:::note[The built-in GM synth]
Turn down the volume on your device or speakers before you start. The volume slider in plugdata's toolbar doesn't affect the GM synth.

The GM synth is on by default, on MIDI port 1 (channels 1 to 16). If you hear nothing, check that **Settings > MIDI > Internal GM Synth** is set to **Port 1**. In General MIDI, channel 10 is reserved for drums, and each note number on it plays a different drum sound.

The plugin version has no GM synth. Send the notes to an instrument in your digital audio workstation (DAW) instead. See [Sending MIDI to other tracks](daw.md#sending-midi-to-other-tracks).
:::

## A random melody

Create a new patch (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>N</kbd>). Every 200 milliseconds it will pick a random note from a scale. If it picks the same note twice in a row, you'll hear a rest.

![The random melody patch](../../../images/plugdata/random-melody.webp)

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

Paste the patch or build it by hand. If you're wiring it yourself, connect each object to the one below it. The last pair needs two connections. Connect the left outlet of `[makenote]` to the left inlet of `[noteout]` for pitch, and the right outlet to the middle inlet for velocity. Without the velocity connection the notes stay silent.

Switch to run mode and click the **toggle** at the top to start the melody.

- The **toggle** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd>) sends 1 when switched on and 0 when switched off.
- `[metro 200]` starts sending a bang every 200 milliseconds when it receives 1, and stops at 0. It's the clock that drives the patch.
- `[random 8]` outputs a random whole number from 0 to 7 each time it receives a bang.
- `[change]` only lets a number through if it's different from the previous one, so the melody never plays the same note twice in a row.
- `[* 2]` and `[+ 60]` turn the numbers 0 to 7 into the MIDI notes 60, 62, 64 ... 74: a whole-tone scale starting at middle C.
- `[makenote 100 180]` turns each number into a note with velocity 100, and automatically sends a matching note-off 180 milliseconds later.
- `[noteout]` sends the notes to the GM synth.

Every math operation has its own object: `[+]`, `[-]`, `[*]` and `[/]`, and more advanced ones like `[mod]` and `[pow]`. The argument is the second number of the calculation: `[* 2]` multiplies the number that arrives at its left inlet by 2. A number sent to the right inlet replaces the argument. To write a whole formula in one object, use `[expr]`.

Click the toggle again to stop the melody. In edit mode, double-click `[metro 200]`, change it to `[metro 300]` and click an empty spot of the canvas. Switch back to run mode and start the melody again to hear the slower tempo. Try a larger range for `[random]`, or `[* 3]` instead of `[* 2]`. <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes a mistake.

## A drum sequencer

Turn off the melody's toggle and create a new patch. The melody would keep playing in its own tab if you left it running.

The drum sequencer counts through 16 steps, and decides on each step which drums to play. You build it in four steps: a counter with a kick drum, then a snare, a hi-hat and a tempo control.

You can build each step by hand or paste the example below its screenshot. From step 2 on, each example adds just the new objects, already wired to each other. You still need to connect them to the rest of the patch. The [finished patch](#the-finished-patch) is at the end.

### Step 1: a counter and a kick

![The drum sequencer after step 1, with a counter and a kick drum](../../../images/plugdata/drum-sequencer-step-1.webp)

```
#X obj 50 190 tgl 20 0 empty empty empty 17 7 0 10 #dfdfdf #000000 #000000 0 1;
#X obj 50 230 metro 125;
#X obj 50 270 count 15;
#X obj 50 330 sel 0 6 8;
#X msg 50 380 36 110;
#X obj 50 450 makenote 100 50;
#X obj 50 490 noteout 10;
#X text 110 380 kick;
#X connect 0 0 1 0;
#X connect 1 0 2 0;
#X connect 2 0 3 0;
#X connect 3 0 4 0;
#X connect 3 1 4 0;
#X connect 3 2 4 0;
#X connect 4 0 5 0;
#X connect 5 0 6 0;
#X connect 5 1 6 1;
```

Paste the patch or build it as shown. If you're wiring it by hand, use the **left outlet** of `[count 15]` for the step number. Connect the first three outlets of `[sel 0 6 8]` to the same message box, `36 110`. Wire `[makenote]` to `[noteout]` for both pitch and velocity, as in the melody.

Switch to run mode and turn on the toggle. You'll hear a kick drum.

- `[metro 125]` ticks every 125 milliseconds. Each tick is one step of the pattern.
- `[count 15]` sends the numbers 0 to 15 from its left outlet, one per bang, then starts again at 0. These are the 16 steps of the pattern. The right outlet sends a bang at the end of the count.
- `[sel 0 6 8]` (short for `[select]`) has one outlet for each of its arguments, and sends a bang from the outlet whose argument equals the incoming number. Anything else goes out of the extra outlet on the right. On steps 0, 6 and 8, it sends a bang to the message `36 110`.
- The message `36 110` is a list: note 36 (the kick drum) at velocity 110. Many objects, including `[makenote]`, distribute an incoming list across their inlets. Sending `36 110` to the left inlet has the same effect as sending 110 to the middle inlet first, then 36 to the left.
- `[noteout 10]` sends the note on MIDI channel 10, where the GM synth plays drums.

### Step 2: the snare

Go back to edit mode. If you're pasting the snare, put it to the right of the kick and make the connections in steps 1 and 3 below.

1. Create `[sel 4 12]` and connect the left outlet of `[count 15]` to it.
2. Create a message `38 100`, for note 38 (the snare drum) at velocity 100. Connect the first two outlets of `[sel 4 12]` to it.
3. Connect the message to the left inlet of the `[makenote]` you already have.

![The drum sequencer after step 2, with the snare added](../../../images/plugdata/drum-sequencer-step-2.webp)

```
#X obj 200 330 sel 4 12;
#X msg 200 380 38 100;
#X text 260 380 snare;
#X connect 0 0 1 0;
#X connect 0 1 1 0;
```

The snare plays on steps 4 and 12, the backbeat.

Both `[sel]` objects now get the same step number. The order in which they get it doesn't matter here, because the drums don't depend on each other.

### Step 3: the hi-hat

The hi-hat plays on every step with a randomly chosen velocity. It gets its own `[makenote]` and `[noteout]`. If you're pasting the hi-hat, you only need to connect it to `[count 15]` as in step 1.

1. Create `[t b b]` and connect the left outlet of `[count 15]` to it. For every step, `[t b b]` sends a bang out of its right outlet first, and then one out of its left outlet.
2. Create `[random 50]` and `[+ 50]`, which together pick a velocity from 50 to 99. Connect the right outlet of `[t b b]` to `[random 50]`, and `[random 50]` to `[+ 50]`.
3. Create a message `42`, the closed hi-hat, and connect the left outlet of `[t b b]` to it.
4. Create another `[makenote 100 50]` and `[noteout 10]`, and connect them like the first pair. Connect the message `42` to the left inlet of this `[makenote]`, and `[+ 50]` to its middle inlet.

![The drum sequencer after step 3, with the hi-hat added](../../../images/plugdata/drum-sequencer-step-3.webp)

```
#X obj 330 330 t b b;
#X obj 400 370 random 50;
#X obj 400 410 + 50;
#X msg 330 410 42;
#X text 287 412 hi-hat;
#X obj 330 450 makenote 100 50;
#X obj 330 490 noteout 10;
#X connect 0 0 3 0;
#X connect 0 1 1 0;
#X connect 1 0 2 0;
#X connect 2 0 5 1;
#X connect 3 0 5 0;
#X connect 5 0 6 0;
#X connect 5 1 6 1;
```

On every step, the random velocity is stored in `[makenote]` first, and then the message `42` plays the hi-hat at that velocity. [Message order](#message-order) explains why this order matters.

### Step 4: the tempo

The `125` in `[metro 125]` sets the time between steps in milliseconds. To control the tempo in beats per minute (BPM), we need to convert beats to steps. One beat lasts 60000 / BPM milliseconds. Each step is a sixteenth note, a quarter of a beat, so it lasts 15000 / BPM milliseconds. At 120 BPM that's 125 milliseconds per step.

If you're pasting the tempo controls, place them above `[metro 125]` and make just the connection in step 3.

1. Create a float box, with `[t b f]` below it, and connect them.
2. Create a message `15000` and a `[/]` object. Connect the left outlet of `[t b f]` to the message, and the message to the left inlet of `[/]`. Connect the right outlet of `[t b f]` to the right inlet of `[/]`.
3. Connect `[/]` to the right inlet of `[metro 125]`, which sets the time between its ticks.
4. Select the float box and set **Minimum** to 20 and **Maximum** to 400 in the Inspector. Without limits, dragging it to 0 would make `[metro]` tick every millisecond.
5. Create `[loadbang]` and a message `120` above the float box. Connect `[loadbang]` to the message, and the message to the float box.

![The tempo control of the drum sequencer, connected to the metro](../../../images/plugdata/drum-sequencer-step-4.webp)

```
#X obj 200 20 loadbang;
#X msg 200 50 120;
#X floatatom 200 80 5 20 400 0 - - - 0;
#X text 250 80 BPM;
#X obj 200 110 t b f;
#X msg 140 150 15000;
#X obj 200 190 /;
#X connect 0 0 1 0;
#X connect 1 0 2 0;
#X connect 2 0 4 0;
#X connect 4 0 5 0;
#X connect 4 1 6 1;
#X connect 5 0 6 0;
```

`[/]` calculates 15000 / BPM. Getting the numbers into `[/]` in the right order needs some care, which is what `[t b f]` is for (see [Message order](#message-order) below).

`[loadbang]` sends a bang as soon as the patch is opened. Here it triggers the message `120`, which sets the tempo to 120 BPM. Use `[loadbang]` whenever something needs to be set up when the patch loads, like initial values.

In plugdata, `[loadbang]` also fires when you create it. If you built this step by hand, it fired before you connected it. Switch to run mode and click the message `120` once to set the starting tempo.

### The finished patch

If you've followed the four steps, you already have this patch. To try the complete example on its own, paste it into a new patch with the other sequencer stopped.

![The drum sequencer patch](../../../images/plugdata/drum-sequencer.webp)

```
#X obj 50 190 tgl 20 0 empty empty empty 17 7 0 10 #dfdfdf #000000 #000000 0 1;
#X obj 50 230 metro 125;
#X obj 50 270 count 15;
#X obj 50 330 sel 0 6 8;
#X msg 50 380 36 110;
#X obj 50 450 makenote 100 50;
#X obj 50 490 noteout 10;
#X text 110 380 kick;
#X obj 200 330 sel 4 12;
#X msg 200 380 38 100;
#X text 260 380 snare;
#X obj 330 330 t b b;
#X obj 400 370 random 50;
#X obj 400 410 + 50;
#X msg 330 410 42;
#X text 287 412 hi-hat;
#X obj 330 450 makenote 100 50;
#X obj 330 490 noteout 10;
#X obj 200 20 loadbang;
#X msg 200 50 120;
#X floatatom 200 80 5 20 400 0 - - - 0;
#X text 250 80 BPM;
#X obj 200 110 t b f;
#X msg 140 150 15000;
#X obj 200 190 /;
#X connect 0 0 1 0;
#X connect 1 0 2 0;
#X connect 2 0 3 0;
#X connect 2 0 8 0;
#X connect 2 0 11 0;
#X connect 3 0 4 0;
#X connect 3 1 4 0;
#X connect 3 2 4 0;
#X connect 4 0 5 0;
#X connect 5 0 6 0;
#X connect 5 1 6 1;
#X connect 8 0 9 0;
#X connect 8 1 9 0;
#X connect 9 0 5 0;
#X connect 11 0 14 0;
#X connect 11 1 12 0;
#X connect 12 0 13 0;
#X connect 13 0 16 1;
#X connect 14 0 16 0;
#X connect 16 0 17 0;
#X connect 16 1 17 1;
#X connect 18 0 19 0;
#X connect 19 0 20 0;
#X connect 20 0 22 0;
#X connect 22 0 23 0;
#X connect 22 1 24 1;
#X connect 23 0 24 0;
#X connect 24 0 1 1;
```

Switch to run mode. If the beat isn't playing yet, turn on the toggle. Drag the float box labelled **BPM** up and down to hear the beat speed up and slow down.

Try editing the pattern. To add a step, add its number to one of the `[sel]` objects, for example `[sel 0 6 8 10]`, and connect the new outlet to the message below it. Or use other drum sounds, like 39 (clap), 46 (open hi-hat) or 49 (crash cymbal).

## Message order

When an outlet is connected to several inlets, or an object has several outlets, the order in which the messages go out matters because of [hot and cold inlets](basic-principles.md#hot-and-cold-inlets). A value has to be in a cold inlet *before* the hot inlet triggers the calculation.

Pd's rules:

- **Outlets fire from right to left.** `[unpack]`, `[makenote]` and most other objects with several outlets send their rightmost value first. This means cold inlets are filled before the hot left one, so you can connect them straight across. That's why `[makenote]` can connect directly to `[noteout]`.
- **One message at a time, all the way down.** A message can set off further messages in the objects it reaches. Everything it causes downstream is finished before the next message is sent.
- **One outlet, several connections: in the order they were made.** If one outlet is connected to several inlets, the connection you made first receives the message first. Normally nothing in the patch shows you that order, unless you turn on the **Order** overlay (see [Overlays](interface.md#overlays)). It's easy to change by accident, so don't rely on it.

The last rule is where `[trigger]` (or `[t]` for short) comes in. It sends its input out of all its outlets, one at a time, from right to left. Each argument sets what its outlet sends: `b` a bang, `f` a float, `l` a list, `s` a symbol, `a` anything.

In the drum sequencer, `[t b f]` makes sure `[/]` has the new BPM before it divides. When you change the BPM:

1. The right outlet (`f`) sends the new BPM to the right, cold inlet of `[/]`: the number to divide by.
2. Then the left outlet (`b`) sends a bang to the message `15000`, which sends its number to the left, hot inlet. `[/]` calculates 15000 / BPM and sends it to `[metro]`.

![The tempo part of the drum sequencer, with the two steps numbered](../../../images/plugdata/message-order.webp)

In the hi-hat part, `[t b b]` does the same for the velocity: first the bang from its right outlet makes `[random 50]` pick a velocity, which ends up in the cold middle inlet of `[makenote]`. Then the bang from its left outlet makes the message `42` play the note.

:::note[Fanning out without [trigger]]
A common mistake is to connect one outlet to several inlets where the order matters. It might even work, until you delete and redo one of the connections, and suddenly the order is different. Whenever the order matters, use `[trigger]`. plugdata can insert one for you: select the object whose outlet is connected to several places, right-click it and choose **Triggerize** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>T</kbd>).

If you're coming from Max: in Pd, the position of objects never affects the order in which messages are sent.
:::

On step 0, the kick and hi-hat play together even though Pd sends one message at a time. This works because all the messages triggered by one tick of `[metro]` form a **message cascade**. Pd processes them in order, but its clock only advances once the cascade finishes. So the hi-hat can get a new velocity before it plays and still land on the same beat as the kick.

Turn off the toggle and save the sequencer in a folder of its own. You'll use it again in [Subpatches and abstractions](subpatches.md). If you want to play along with a song, you can also [sync the sequencer to your DAW](daw.md#syncing-to-the-daw).

Next: [Going polyphonic](polyphony.md), where we expand the synth from the first chapter to play chords.
