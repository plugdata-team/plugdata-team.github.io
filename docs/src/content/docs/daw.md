---
title: "Working in a DAW"
---

For help choosing and loading the right plugin in your digital audio workstation (DAW), see [Audio setup](audio-setup.md#in-a-daw).

## Playing a patch from MIDI

1. Add **plugdata** as an instrument to an empty MIDI track. In FL Studio, add it to the channel rack.
2. In plugdata, create a new patch and paste the one below.
3. Play a few notes on a MIDI keyboard or start a MIDI clip on the track. You should hear a sine wave.

![A MIDI synth connected to both channels of dac~](../../../images/plugdata/daw-midi-in.webp)

```
#X obj 50 20 notein;
#X obj 50 70 mtof;
#X obj 50 120 osc~;
#X obj 120 120 adsr~ 10 200 0.5 400;
#X obj 50 180 *~;
#X obj 50 230 *~ 0.2;
#X obj 50 280 dac~;
#X connect 0 0 1 0;
#X connect 0 1 3 0;
#X connect 1 0 2 0;
#X connect 2 0 4 0;
#X connect 3 0 4 1;
#X connect 4 0 5 0;
#X connect 5 0 6 0;
#X connect 5 0 6 1;
```

## Effects

1. Add **plugdata-fx** as an audio effect to a track. In FL Studio, add it to a channel in the Mixer window.
2. In plugdata, create a new patch and paste the one below.
3. Play some audio on the track. You should hear it with reverb.

![Stereo audio flows from adc~ through free.rev~ to dac~](../../../images/plugdata/daw-fx.webp)

```
#X obj 50 20 adc~;
#X obj 50 80 free.rev~ 0.7 0.6 0.5 0.7;
#X obj 50 140 dac~;
#X connect 0 0 1 0;
#X connect 0 1 1 1;
#X connect 1 0 2 0;
#X connect 1 1 2 1;
```

## Sending MIDI to other tracks

plugdata can also play other instruments in your DAW. This patch is the random melody from [Messages, math and timing](math-and-timing.md#a-random-melody).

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

Follow the steps for your DAW below. Once you've loaded plugdata, create a new patch in it and paste the example above. When the instrument is connected, switch to run mode and click the toggle to start the melody. Click it again to stop.

### Ableton Live

1. Load **plugdata** as a VST3 instrument on a MIDI track. Live can't take MIDI from the AU version.
2. Create a second MIDI track and load the instrument you want to play.
3. On the second track, choose the first track under **MIDI From**. In the menu just below it, choose **plugdata** to receive the notes the patch generates.
4. Set **Monitor** on the second track to **In**.

### Bitwig Studio

![Bitwig Studio with plugdata and an instrument after it on the same track](../../../images/daw/bitwig-a1.webp)

1. Add **plugdata** to an empty instrument track.
2. Add the instrument that should play plugdata's notes on the same track, right after **plugdata**.

### REAPER

![REAPER with a plugdata track and a RECEIVER track, with their Route buttons marked c1 and c2](../../../images/daw/reaper-midiout.webp)

1. Add **plugdata** to an empty track.
2. Add another track, named **RECEIVER** here, and load the instrument that should play plugdata's notes on it.
3. Drag the **Route** button of the **plugdata** track *(c1)* onto the **Route** button of the **RECEIVER** track *(c2)*.

### Ardour

![Ardour's editor mixer strip with an instrument below plugdata, marked a](../../../images/daw/ardour-midiout.webp)

1. Add **plugdata** as an instrument to an empty MIDI track.
2. Open the **Editor Mixer** with <kbd>Shift</kbd>+<kbd>E</kbd>. In the strip of the **plugdata** track, add the instrument that should play plugdata's notes, right below **plugdata** *(a)*.

### FL Studio

![The wrapper settings of plugdata in FL Studio, with the MIDI output port set to 1](../../../images/daw/fl-midiout1.webp)

1. Add **plugdata** to the channel rack.
2. In the plugin's window, click the **Detailed settings** button *(a)* and open the **VST wrapper settings** *(b)*. Set a MIDI **Output port** *(c)*.
3. Add the instrument that should play plugdata's notes to another channel. In its **VST wrapper settings**, set the **Input port** to the same number *(d)*.

![The wrapper settings of an instrument in FL Studio, with the MIDI input port set to 1](../../../images/daw/fl-midiout2.webp)

### Gig Performer

![Gig Performer's Wiring view with the MIDI output of plugdata connected to an instrument, and the instrument connected to Audio Out](../../../images/daw/gig-performer-midiout.webp)

1. Insert **plugdata** and the instrument that should play its notes, as in [Wiring in Gig Performer](#wiring-in-gig-performer).
2. Connect the orange MIDI output port of **plugdata** to the orange MIDI input port of the instrument, or to **MIDI Out** to play an external instrument.
3. Connect the blue audio output ports of the instrument to **Audio Out**.

### Studio One

![Studio One with a second instrument track whose input is set to plugdata](../../../images/daw/one-midiout.webp)

1. Add **plugdata** to an empty instrument track.
2. Create a second instrument track, and load the instrument that should play plugdata's notes on it. In its **Instrument input** menu, select **plugdata**.

### Logic

In Logic, use **plugdata-midi**, which runs as a MIDI effect in front of an instrument.

![Logic's mixer with an instrument as input, marked a, and plugdata-midi in the MIDI FX slot, marked b](../../../images/daw/logic-midiout.webp)

1. Add a new **Software Instrument** track, and load the instrument that should play plugdata's notes *(a)*.
2. In the **Mixer** (<kbd>X</kbd>) or the **Inspector** (<kbd>I</kbd>), add the **plugdata-midi** Audio Unit as a **MIDI FX** *(b)*.

## Audio and MIDI channels

### Audio

The plugin's audio inputs and outputs are grouped in **buses**. plugdata and plugdata-fx have the same buses: a stereo main input and a stereo main output, plus 15 extra stereo inputs and 15 extra stereo outputs, which are off by default. How you turn the extra buses on differs per DAW. Some DAWs show the first extra input as a **sidechain** input. In total, the plugin takes up to 32 input and 32 output channels.

`[adc~]` and `[dac~]` number the channels of all buses that are on, in order: channels 1 and 2 are the main bus, 3 and 4 the next bus that's on, and so on. So with a sidechain input on, `[adc~ 3 4]` receives the sidechain. Without arguments, `[adc~]` and `[dac~]` use channels 1 and 2.

On iOS, the plugins have only the main buses. plugdata has a stereo output, and plugdata-fx a stereo input and output.

### MIDI

MIDI from the DAW arrives on MIDI port 1, so `[notein]`, `[ctlin]` and the other MIDI input objects see it on the channel the DAW sent it on, 1 to 16. Without a channel argument they receive every channel; `[notein 2]` only receives channel 2.

To send MIDI to the DAW, use channels 1 to 16. `[noteout]` without an argument sends on channel 1. Channels 17 and up belong to ports 2 to 8. Under **Settings > MIDI** you can connect MIDI devices directly to those ports, also in the plugin, but the plugin doesn't save these settings.

### MIDI CC

To control a patch with MIDI CC (control change) messages, from a MIDI controller or from CC data in the DAW's clips, use `[ctlin]`. `[ctlin 1]` outputs the value of controller 1 (the mod wheel), from 0 to 127, each time a new value arrives. Without arguments, `[ctlin]` outputs the value, the controller number and the channel.

To pick a controller by moving it instead of typing its number, use `[midi.learn]`. Click it, then move a control on your MIDI controller. It stores what it learned in the patch. Its help file shows the details.

To automate the patch from the DAW's automation lanes, use parameters instead: see [DAW parameters](building-plugins.md#daw-parameters).

## Syncing to the DAW

The [drum sequencer](math-and-timing.md#the-finished-patch) uses `[metro]` to set its own tempo. To make it follow the song, use `[playhead]` to read the DAW's playback position. That way, even if you start halfway through a bar, the sequencer picks up on the right step.

This clock only works in a DAW. In the standalone app, there's no playback to follow.

Try the clock on its own first. In the plugdata plugin, create a new patch and paste the example below. Open the [console](sidebar.md#console) and start playback at the beginning of the song. You should see `step: 0` through `step: 15` repeat. Change the DAW's tempo and watch the count speed up or slow down.

![The DAW-synced clock patch](../../../images/plugdata/playhead-clock.webp)

```
#X obj 50 20 playhead, f 56;
#X obj 50 70 change;
#X msg 50 130 set -1;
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

The first outlet of `[playhead]` sends 1 while the DAW is playing and 0 when it's stopped. The last outlet sends the position in quarter notes, samples and seconds. The clock uses just the first number from `[unpack f f f]`.

- `[* 4]` and `[int]` turn the position in quarter notes into a count of whole sixteenth notes.
- `[spigot]` lets the count through only while the DAW is playing.
- The DAW can report the same step for many audio buffers. The right `[change]` passes each new step once. `[mod 16]` wraps the count back to 0 after step 15.

The left `[change]` detects when playback starts or stops. It opens or closes the gate and triggers `set -1` to reset the right `[change]`. That lets the first step through even if you restart on the step where you stopped.

Since `[playhead]` reports the position once per audio buffer, a step can start up to one buffer late.

### Connecting the clock to the drums

1. Stop playback. Paste the [finished drum sequencer](math-and-timing.md#the-finished-patch) next to the clock in the same patch.
2. Delete the sequencer's toggle, `[metro 125]`, `[count 15]` and the tempo controls above them. In the new clock, delete `[print step]`.
3. Connect the outlet of `[mod 16]` to the left inlet of `[sel 0 6 8]`, `[sel 4 12]` and `[t b b]`. These are the three objects that used to receive the step number from `[count 15]`.
4. The plugin has no built-in GM synth. [Route its MIDI output](#sending-midi-to-other-tracks) to a drum instrument that plays kick, snare and closed hi-hat on notes 36, 38 and 42. The patch sends on channel 10.
5. Start and stop the beat with the DAW's transport.

## What a DAW project saves

When you save your DAW project, plugdata stores in it:

- the contents of every patch open in the plugin, including subpatches and changes you haven't saved to the patch file, and the location of each patch file
- how each patch is shown: plugin mode and its zoom, the split view, and the size of the plugin window
- the [parameters](building-plugins.md#daw-parameters): their names, ranges and values
- the latency, tail length and oversampling settings
- data that the patch stores with `[daw_storage]`; see its help file

When the project opens, plugdata loads each patch from the contents stored in the project, not from the patch file. If you change the patch file afterwards, the project keeps its own version. Saving the patch from within the plugin does write to the patch file.

Everything else is loaded from disk: [abstractions](subpatches.md#abstractions), audio files and other files the patch reads, and [externals](interface.md#find-externals). plugdata looks for them next to the patch file's location, and in the [search paths](settings.md#paths).

On another computer, this means:

- **Patches in your Library**, the `Patches` folder in [the plugdata folder](getting-started.md#the-plugdata-folder), are looked up in the `Patches` folder of the other computer. If a patch isn't there, plugdata looks for an installed package with the same title, even if it's a different version. Installing a [.plugdata package](building-plugins.md#packaging-your-plugin) puts the patch in the Library, so installing the same package on both computers is the easiest way to move a project.
- **Patches anywhere else** are stored with their full path. If that folder doesn't exist on the other computer, the patch still opens from the project, but as an untitled patch, and its abstractions and files won't be found.
- **Externals** aren't stored at all, so install the same ones on the other computer. This only concerns libraries made of abstractions: externals with compiled code don't load inside a DAW in the first place.

The patch is stored the way it would be saved to a file. Controls come back at their saved values, not where you left them (see [Saving your synth](first-patch.md#saving-your-synth)).

To move a session between the standalone app and the plugin, choose **Workspace > Export workspace** in the main menu. The `.pdproj` file saves the same state as a DAW project. You still need to copy samples and abstractions separately if you're moving to another computer.

**Save your open patches first.** Importing a [workspace](interface.md#workspaces) replaces all open patches in that instance of plugdata without asking you to save. To load the session, choose **Workspace > Import workspace** and select the `.pdproj` file.

## Wiring in Gig Performer

Gig Performer has no tracks. Instead, you insert plugins in the **Wiring** view and connect their ports yourself. Audio ports are blue, MIDI ports are orange.

1. In **Wiring** view, press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>P</kbd> to open the plugin finder.
2. Type **plugdata** in the filter, select **plugdata** for an instrument or **plugdata-fx** for an effect, and click **Insert**.

   ![Gig Performer's plugin finder filtered to show plugdata instruments and effects](../../../images/daw/gig-performer-insert.webp)

3. To play the patch from MIDI, connect **MIDI In** to the plugin's MIDI input.
4. For an effect, connect **Audio In** to the plugin's first two audio inputs. A mono input, like the microphone below, has only one port to connect.
5. Connect the plugin's first two audio outputs to **Audio Out**.

![Gig Performer's Wiring view with Audio In and MIDI In connected to plugdata-fx, and two audio outputs connected to Audio Out](../../../images/daw/gig-performer-wiring.webp)
