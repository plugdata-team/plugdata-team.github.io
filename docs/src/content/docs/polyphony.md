---
title: "Going polyphonic"
---

The [simple synth](first-patch.md#a-simple-synth) from the first chapter plays one note at a time. To play chords, a synth needs a separate oscillator and envelope for every note that's playing. Each of these is called a **voice**. Rather than building a copy of the synth for every voice, you can run all voices through the same objects, using **multichannel** signals.

## Multichannel signals

A multichannel signal is a single connection carrying several signals, called **channels**. When it reaches an object that supports multichannel input, the object processes every channel separately, as if there were one copy of the object per channel. So a single `[bl.square~]` that receives an 8-channel frequency signal produces 8 square waves, and outputs them as an 8-channel signal. For a polyphonic synth, each channel is one voice.

To see what a connection carries, hover over it. A regular signal connection shows one waveform:

![Hovering over a regular signal connection shows one waveform](../../../images/plugdata/hover-single.webp)

A multichannel connection shows one for every channel. Here, `[snake~ 4]` combines four oscillators into a 4-channel signal:

![Hovering over a multichannel connection shows a waveform per channel](../../../images/plugdata/hover-multichannel.webp)

`[voices~ 8]` takes the note messages from `[keyboard]`, assigns each new note to one of 8 voices, and outputs two 8-channel signals:

- **left outlet**: the MIDI pitch of each voice
- **right outlet**: the **gate** of each voice: the velocity divided by 127 while the key is held, and 0 when it's released

When you hold three keys, three channels have a pitch and a gate above 0; the others are silent.

## The patch

Create a new patch with these objects:

- `[keyboard]`, as in the simple synth.
- `[voices~ 8]`: assigns the notes to 8 voices.
- `[bl.square~ -midi]`: `-midi` is a **flag**, an argument starting with a dash that switches on an option. This one makes the oscillator take MIDI pitches instead of frequencies, so the left outlet of `[voices~]` can go straight into it. Connect a knob to its second inlet for the pulse width, as in the simple synth.
- `[adsr~ 10 300 0.6 1500]`: fed by the gates from the right outlet of `[voices~]`. It makes an envelope for every voice. Its release is longer than in the simple synth, so notes ring on and overlap.
- `[loadbang]` and a message `1500`, connected to the right inlet of `[voices~]`. This tells `[voices~]` how long the release lasts, so it doesn't give a voice that's still fading out to a new note. If you build the patch by hand, click the message once in run mode.
- `[*~]`: multiplies the oscillators by the envelopes.
- `[lowpass~ 2000 2]`: a filter that attenuates frequencies above its cutoff of 2000 Hz. Connect a second knob to its middle inlet to change the cutoff, with a range of 200 to 8000.
- `[sum~]`: mixes all channels into one, so the voices can be sent to the speakers together.
- `[*~ 0.1]` and `[dac~]`: a lower volume than in the simple synth, since several voices playing at once add up.

Connect them as in the patch below. The knobs can send their numbers straight to multichannel objects, because a single number applies to all channels.

![The polyphonic synth patch](../../../images/plugdata/polyphonic-synth.webp)

```
#X obj 50 20 keyboard 17 80 3 3 0 0 empty empty;
#X obj 100 120 loadbang;
#X msg 100 155 1500;
#X obj 50 195 voices~ 8;
#X obj 300 180 knob 50 0.05 0.95 0 0.5 empty empty #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 0.5 empty empty 0 8 0 0 0 1 0 0 0 0;
#X text 355 200 pulse width;
#X obj 50 280 bl.square~ -midi;
#X obj 260 320 adsr~ 10 300 0.6 1500;
#X obj 50 360 *~;
#X obj 445 330 knob 50 200 8000 0 2000 empty empty #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 2000 empty empty 0 8 0 0 0 1 0 0 0 0;
#X text 500 350 cutoff;
#X obj 50 400 lowpass~ 2000 2;
#X obj 50 440 sum~;
#X obj 50 480 *~ 0.1;
#X obj 50 520 dac~;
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

Switch to run mode and <kbd>Shift</kbd>+click several keys to play a chord. Each key gets its own voice. <kbd>Shift</kbd>+click each key again to release it and listen to the notes fade out. To go from 8 to 32 voices, change the argument of `[voices~]`.

:::note[More about multichannel]
- Multichannel connections have denser stripes than regular signal connections, so you can tell them apart.
- Not every object supports multichannel signals. If you connect one to an object that doesn't, the object stops processing and the console shows an error that it *can't take multichannel inputs*.
- `[sum~]` mixes all channels into one. To get at them separately, `[pick~]` takes out a single channel, and `[snake~ out]` splits a multichannel signal into separate connections.
- Multichannel isn't only for voices. A stereo or surround signal can travel over one connection too.

Another way to build polyphony is `[clone]`, which loads a copy of a patch for every voice. That's more work to set up, but each voice can then have logic that multichannel signals can't express.
:::

Next: [Subpatches and abstractions](subpatches.md), for keeping larger patches organised.
