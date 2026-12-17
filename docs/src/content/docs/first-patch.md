---
title: "Creating your first patch"
---

If you haven't yet, read [Basic principles](basic-principles.md) first. It explains the terms used here, and the [shortcuts](basic-principles.md#pd-or-max-shortcuts) if you chose Max/MSP style.

Each step shows the patch as text with a **Copy** button. You can build the patch by hand, which is the best way to learn, or click **Copy** and paste it on an empty canvas with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>V</kbd>.

:::note[Mind your ears]
DSP is on by default, so anything you build makes sound right away. Turn your speakers down before you start, and keep the volume low until you know how loud a patch is: a mistake in a patch can easily produce a sound that's much louder than you expect. For the same reason, use speakers rather than headphones when you try something for the first time.

plugdata has a **limiter** that protects you from the worst of it: it keeps the output from going above a set level, no matter what the patch does. It's on by default; the **Limit** button next to the :icon-power: power button shows whether it's active. Click the :icon-chevron: arrow next to the power button to set its level. Leave it on while you experiment.

![Limiter and oversampling settings](../../../images/plugdata/power-menu.webp)
:::

## A sine wave

Create a new patch, then place these three objects below each other:

- `[osc~ 440]`: a sine wave oscillator at 440 Hz
- `[*~ 0.1]`: multiplies the signal by 0.1, to lower the volume
- `[dac~]`: sends the signal to your speakers (*dac* stands for digital-to-analog converter)

Connect the outlet of `[osc~]` to the left inlet of `[*~]`. Then connect the outlet of `[*~]` to **both** inlets of `[dac~]`: the left inlet is your left speaker, the right inlet the right one.

Make sure DSP is on: the :icon-power: power button in the toolbar should be on (it is by default). You should hear a steady tone.

Now let's control the pitch. Add a **number box** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>3</kbd>) above `[osc~]` and connect it to the left inlet. Switch to run mode (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>) and drag the number up and down: the pitch follows.

![The sine wave patch](../../../images/plugdata/sine-wave.webp)

```
#X floatatom 50 20 5 0 0 0 - - - 0;
#X obj 50 60 osc~ 440;
#X obj 50 100 *~ 0.1;
#X obj 50 140 dac~;
#X connect 0 0 1 0;
#X connect 1 0 2 0;
#X connect 2 0 3 0;
#X connect 2 0 3 1;
```

This patch shows the two kinds of connections side by side: the number box sends **control** messages (a new number each time you drag it), while everything below `[osc~]` is a **signal** that runs continuously.

The `[*~ 0.1]` is there because audio signals range from -1 to 1; anything outside that range gets clipped and distorts. `[osc~]` already swings over the full range, which is loud, so scaling it down leaves room to add more sounds without clipping.

## A simple synth

Next, let's build a synth you can play: an oscillator for the sound, and an **envelope** that shapes each note's volume over time, so notes fade in and out instead of playing forever.

Build this patch:

- `[keyboard]`: an on-screen piano. When you click a key, it sends a list of two numbers: the **MIDI note number** (60 is middle C) and the **velocity** (1–127), which sets how loud the note is. With the mouse, clicking lower on a key gives a higher velocity. Releasing the key sends velocity 0.
- `[unpack f f]`: splits that list into its two numbers.
- `[mtof]`: converts the MIDI note number to a frequency in Hz ("MIDI to frequency").
- `[bl.square~]`: a square wave oscillator, which sounds brighter and buzzier than a sine.
- `[adsr~ 10 200 0.5 400]`: an envelope with a 10 ms **A**ttack, 200 ms **D**ecay, a **S**ustain level of 0.5 and a 400 ms **R**elease. A velocity above 0 starts the envelope and sets its peak level to the velocity divided by 127, so a soft note is quieter. A velocity of 0 releases it.
- `[*~]`: multiplies the oscillator by the envelope.
- `[*~ 0.2]` and `[dac~]`: volume and output, as before.

The second inlet of `[bl.square~]` sets the **pulse width**: how much of each cycle the wave spends up rather than down. 0.5 is a hollow-sounding square wave; values toward 0 or 1 sound thinner and more nasal. Add a **knob** and connect it to that inlet. A knob outputs 0 to 127 by default, so select it, open the :icon-inspector: **Inspector** in the sidebar and set its range from 0.05 to 0.95.

Connect everything as in the patch below. Most connections go straight down; the ones that don't are:

- the right outlet of `[unpack]` (the velocity) to the left inlet of `[adsr~]`
- the knob to the second inlet of `[bl.square~]`
- `[adsr~]` to the right inlet of `[*~]`
- `[*~ 0.2]` to both inlets of `[dac~]`

Then switch to run mode, turn on DSP and click the keys. Turn the knob while holding a note to hear the pulse width change.

![The simple synth patch](../../../images/plugdata/simple-synth.webp)

```
#X obj 50 20 keyboard 17 80 3 3 0 0 empty empty;
#X obj 50 130 unpack f f;
#X obj 50 170 mtof;
#X obj 300 120 knob 50 0.05 0.95 0 0.5 empty empty #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 0.5 empty empty 0 8 0 0 0 1 0 0 0 0;
#X text 355 140 pulse width;
#X obj 50 220 bl.square~;
#X obj 260 220 adsr~ 10 200 0.5 400;
#X obj 50 280 *~;
#X obj 50 320 *~ 0.2;
#X obj 50 360 dac~;
#X connect 0 0 1 0;
#X connect 1 0 2 0;
#X connect 1 1 6 0;
#X connect 2 0 5 0;
#X connect 3 0 5 1;
#X connect 5 0 7 0;
#X connect 6 0 7 1;
#X connect 7 0 8 0;
#X connect 8 0 9 0;
#X connect 8 0 9 1;
```

:::note[Aliasing, band-limiting and oversampling]
There are two square wave oscillators: `[square~]` and `[bl.square~]`. To see how they differ, you need to know a little about how digital audio works. A computer represents sound as a stream of numbers: it measures the sound's level many times per second, and each measurement is a **sample**. The **sample rate** is how many samples there are per second, commonly 44100 or 48000.

The highest frequency a sample rate can represent is half of it, called the **Nyquist frequency**: 24000 Hz at a 48000 Hz sample rate. Frequencies above it don't disappear: they fold back and come out as lower frequencies that weren't in the original sound. This is called **aliasing**. The folded frequencies aren't harmonics of the note you play, so they add a harsh, inharmonic layer, mostly in the high frequencies.

Waveforms with sharp edges, like square and sawtooth waves, contain harmonics far above the Nyquist frequency, so a naively computed square wave, like the one from `[square~]`, aliases badly, especially at high notes. The *bl* in `[bl.square~]` stands for **band-limited**: it leaves out the harmonics that would alias. There are band-limited versions of the other classic waveforms too, such as `[bl.saw~]` and `[bl.tri~]`.

Distortion, waveshaping and FM can cause aliasing too. For those, plugdata can [oversample](interface.md#oversampling) the whole patch.
:::

Try playing two keys at once. Only one note sounds: the oscillator can only play one pitch at a time, so the second key moves it to a new pitch. This synth is **monophonic**. Releasing either key also releases the envelope, even while the other is still held.

> **Tip:** to play the synth from a MIDI keyboard or your digital audio workstation (DAW), replace `[keyboard]` and `[unpack f f]` with `[notein]`: its first outlet is the note, its second the velocity. See [Audio setup](audio-setup.md) for enabling MIDI inputs.

## Going polyphonic

To play chords, the synth needs a separate oscillator and envelope for every note that's playing. Each of these is called a **voice**. Rather than building a copy of the synth for every voice, you can run all voices through the same objects, using **multichannel** signals.

### Multichannel signals

A multichannel signal is a single connection carrying several signals, called **channels**. When it reaches an object that supports multichannel input, the object processes every channel separately, as if there were one copy of the object per channel. So a single `[bl.square~]` that receives an 8-channel frequency signal produces 8 square waves, and outputs them as an 8-channel signal. For a polyphonic synth, each channel is one voice.

`[voices~ 8]` takes the note messages from `[keyboard]`, assigns each new note to one of 8 voices, and outputs two 8-channel signals:

- **left outlet**: the MIDI pitch of each voice
- **right outlet**: the **gate** of each voice: the velocity divided by 127 while the key is held, and 0 when it's released

When you hold three keys, three channels have a pitch and a gate above 0; the others are silent.

### The patch

Create a new patch with these objects:

- `[keyboard]`, as before.
- `[voices~ 8]`: assigns the notes to 8 voices.
- `[bl.square~ -midi]`: the `-midi` flag makes it take MIDI pitches instead of frequencies, so it can be fed directly from the left outlet of `[voices~]`. Connect a knob to its right inlet for the pulse width, as before.
- `[adsr~ 10 300 0.6 1500]`: fed by the gates from the right outlet of `[voices~]`. Like the oscillator, `[adsr~]` handles every channel separately: 8 voices, 8 envelopes. Its release is longer than before, so notes ring on and overlap.
- `[loadbang]` and a message box with `1500`, connected to the right inlet of `[voices~]`. `[loadbang]` sends a bang when the patch loads, which sends `1500` to tell `[voices~]` how long the release is. Otherwise it would give a voice to a new note while that voice is still fading out, cutting off its release.
- `[*~]`: multiplies the oscillators by the envelopes.
- `[lowpass~ 2000 2]`: a filter that removes frequencies above its cutoff of 2000 Hz. The second argument is the resonance (Q): 2 gives a slight peak at the cutoff. Connect a second knob to its middle inlet to change the cutoff, with a range of 200 to 8000. Set its **Log mode** to **Logarithmic** in the Inspector, so the knob's travel feels even across the range.
- `[sum~]`: mixes all channels into one, so the voices can be sent to the speakers together.
- `[*~ 0.1]` and `[dac~]`: a lower volume than before, since several voices playing at once add up.

Connect them as in the patch below. The knobs can send their numbers straight to multichannel objects: a single number applies to all channels.

![The polyphonic synth patch](../../../images/plugdata/polyphonic-synth.webp)

```
#X obj 50 20 keyboard 17 80 3 3 0 0 empty empty;
#X obj 440 60 loadbang;
#X msg 440 95 1500;
#X obj 50 130 voices~ 8;
#X obj 300 130 knob 50 0.05 0.95 0 0.5 empty empty #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 0.5 empty empty 0 8 0 0 0 1 0 0 0 0;
#X text 355 150 pulse width;
#X obj 50 220 bl.square~ -midi;
#X obj 260 260 adsr~ 10 300 0.6 1500;
#X obj 50 300 *~;
#X obj 445 270 knob 50 200 8000 1 2000 empty empty #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 2000 empty empty 0 8 0 0 0 1 0 0 0 0;
#X text 500 290 cutoff;
#X obj 50 340 lowpass~ 2000 2;
#X obj 50 380 sum~;
#X obj 50 420 *~ 0.1;
#X obj 50 460 dac~;
#X connect 0 0 3 0;
#X connect 1 0 2 0;
#X connect 2 0 3 1;
#X connect 3 0 6 0;
#X connect 3 1 7 0;
#X connect 4 0 6 1;
#X connect 6 0 8 0;
#X connect 7 0 8 1;
#X connect 8 0 11 0;
#X connect 9 0 11 1;
#X connect 11 0 12 0;
#X connect 12 0 13 0;
#X connect 13 0 14 0;
#X connect 13 0 14 1;
```

Play a chord: every key now gets its own voice, and the long release lets the notes ring into each other. Going from 8 to 32 voices only means changing the argument of `[voices~]`.

:::note[More about multichannel]
- Multichannel connections have a higher density of stripes than regular signal connections, so you can tell them apart at a glance.
- Not every object supports multichannel signals. Most audio objects do, including basic math objects like `[*~]` and `[+~]`. If you connect a multichannel signal to an object that doesn't, the object stops processing and the console shows an error that it *can't take multichannel inputs*. The object's help file also tells you whether it supports multichannel.
- `[sum~]` mixes all channels into one. To get at the channels separately, `[pick~]` takes out a single channel, and `[snake~ out]` splits a multichannel signal into separate connections. `[snake~ in]` does the opposite, combining separate signals into one multichannel signal.
- `[nchs~]` tells you how many channels a signal has.
- Multichannel isn't only for voices: a stereo or surround signal can travel over one connection too, and effects like reverbs can be applied to all channels at once.

An alternative way to build polyphony is with `[clone]`, which loads a separate copy of a voice patch for every voice, and `[voices]` (a different object from `[voices~]`), which assigns notes to those copies as messages. That's more work to set up, but useful when each voice needs logic that can't be expressed with multichannel signals.
:::

Next up: [Messages, math and timing](math-and-timing.md), where you'll build a drum sequencer.
