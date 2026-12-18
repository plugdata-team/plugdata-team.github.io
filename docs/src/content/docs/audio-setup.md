---
title: "Audio setup"
---

plugdata runs in two ways: as a **standalone app**, which talks to your audio interface directly, or as a **plugin** inside a digital audio workstation (DAW), where the DAW handles audio and MIDI. The setup differs, so jump to the one you're using.

Objects are written in square brackets in these docs: `[notein]` is the object named `notein`. [Basic principles](basic-principles.md) explains objects and how to connect them.

## Standalone

### Choosing your audio device

Open the audio settings with the :icon-chevron: arrow next to the :icon-power: power button in the toolbar and choose **Audio Settings...**, or go to **Settings > Audio** in the main menu. There you can set:

![The audio settings](../../../images/plugdata/audio-settings.webp)

- **Device type**: the audio driver to use, for example CoreAudio (macOS), WASAPI or ASIO (Windows), and ALSA or JACK (Linux)
- **Output and input device**: your audio interface or built-in sound card
- **Sample rate**: 44100 or 48000 Hz are good defaults
- **Buffer size**: smaller buffers give lower latency but use more CPU. 256 samples is a safe start; lower it if you play live and hear a delay, raise it if you hear clicks.

To check that sound works, turn your volume down, click **Copy** below and paste the patch on an empty canvas with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>V</kbd>. Audio processing (DSP) is on by default; if the :icon-power: power button is off, turn it on. You should hear a steady tone. [Creating your first patch](first-patch.md#a-sine-wave) explains how this patch works.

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

### MIDI

Under **Settings > MIDI**, give each MIDI input and output device a port, or set it to **Off**. Objects like `[notein]` and `[ctlin]` receive from the inputs that are on; `[noteout]` and `[ctlout]` send to the outputs. Port 1 uses MIDI channels 1 to 16, port 2 channels 17 to 32, and so on.

plugdata also has a built-in General MIDI synth (**Internal GM Synth**), which is on port 1 by default. It lets you hear what your patch sends out, without connecting an external instrument.

## In a DAW

Load plugdata into your DAW like any other plugin. If your DAW doesn't list it, see [plugdata is missing in the DAW](troubleshooting.md#plugdata-is-missing-in-the-daw). There are three versions:

| Plugin | Use it for |
|---|---|
| **plugdata** | Instruments: receives MIDI, outputs audio. Also use it for patches that send MIDI to other tracks. |
| **plugdata-fx** | Effects: processes the audio of the track it's on. |
| **plugdata-midi** | MIDI effects in Logic (macOS AU only). |

Inside the plugin, create a new patch or open one from the Library. Audio and MIDI work the same as in the standalone app:

- `[adc~]` receives the track's audio, `[dac~]` sends audio back to the DAW
- `[notein]`, `[ctlin]` and the other MIDI input objects receive the track's MIDI
- `[noteout]`, `[ctlout]` and the other MIDI output objects send MIDI to the DAW

The plugin has no audio device settings, since the DAW sets the sample rate and buffer size. Under **Settings > Audio** you can still set the plugin's latency and tail length, which the DAW uses to compensate for delays and to decide when a plugin may stop processing.

### Playing a patch from MIDI

1. Add **plugdata** as an instrument to an empty MIDI track. In FL Studio, add it to the channel rack.
2. In plugdata, build a patch that uses `[notein]`, like the one below.
3. Play notes on the track as usual, with a MIDI keyboard or from a clip.

This is the simple synth from [Creating your first patch](first-patch.md#a-simple-synth), with `[notein]` in place of the on-screen keyboard. Its first two outlets send the note number and the velocity (how hard the key is pressed) of every note the track plays.

![The simple synth, played by notein](../../../images/plugdata/daw-midi-in.webp)

```
#X obj 50 20 notein;
#X obj 50 60 mtof;
#X obj 300 30 knob 50 0.05 0.95 0 0.5 empty empty #dfdfdf #7c7c7c #000000 1 0 0 0 1 320 0 0 0.5 empty empty 0 8 0 0 0 1 0 0 0 0;
#X text 355 50 pulse width;
#X obj 50 110 bl.square~;
#X obj 260 110 adsr~ 10 200 0.5 400;
#X obj 50 170 *~;
#X obj 50 210 *~ 0.2;
#X obj 50 250 dac~;
#X connect 0 0 1 0;
#X connect 0 1 5 0;
#X connect 1 0 4 0;
#X connect 2 0 4 1;
#X connect 4 0 6 0;
#X connect 5 0 6 1;
#X connect 6 0 7 0;
#X connect 7 0 8 0;
#X connect 7 0 8 1;
```

This synth plays one note at a time. To play chords, use the [polyphonic synth](first-patch.md#going-polyphonic) and replace its `[keyboard]` with `[notein]` followed by `[pack f f]`: connect the first two outlets of `[notein]` to the two inlets of `[pack]`, and `[pack]` to `[voices~]`.

### Effects

1. Add **plugdata-fx** as an audio effect to a track. In FL Studio, add it to a channel in the Mixer window.
2. In plugdata, build a patch that takes the audio from `[adc~]`, processes it and sends it to `[dac~]`, like the one below.

`[free.rev~]` is a stereo reverb. Its arguments set the decay, the damping of high frequencies, the stereo width and the wet/dry mix, each from 0 to 1.

![A reverb effect patch](../../../images/plugdata/daw-fx.webp)

```
#X obj 50 20 adc~;
#X obj 50 80 free.rev~ 0.7 0.6 0.5 0.7;
#X obj 50 140 dac~;
#X connect 0 0 1 0;
#X connect 0 1 1 1;
#X connect 1 0 2 0;
#X connect 1 1 2 1;
```

### Sending MIDI to other tracks

plugdata can also play other instruments in your DAW. This patch is the random melody from [Messages, math and timing](math-and-timing.md#a-random-melody). Switch to run mode and click the toggle to start it. `[makenote]` sends a note-off for every note, so notes don't hang.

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

How to get the MIDI from plugdata to another instrument differs per DAW.

#### Ableton Live

![Ableton Live with three MIDI tracks named plugdata, MIDI BRIDGE and RECEIVER, with the routing settings marked a to h](../../../images/daw/live-midiout.webp)

1. Create a MIDI track with the VST3 version of **plugdata** on it, not the AU version *(a)*.
2. Create an empty MIDI track, named **MIDI BRIDGE** here *(b)*. In its **MIDI From** menu, select the **plugdata** track *(c)*, and in the menu below it, select **plugdata**. Set **Monitor** to **In** *(d)*.
3. Create a third MIDI track, named **RECEIVER** here *(e)*, and load the instrument that should play plugdata's notes on it.
4. In the **MIDI To** menu of the **MIDI BRIDGE** track, select the **RECEIVER** track *(f)*.
5. Optionally, in the **MIDI From** menu of the **RECEIVER** track, select the **MIDI BRIDGE** track *(g)*.
6. Arm the **RECEIVER** track *(h)*.

#### Bitwig Studio

![Bitwig Studio with plugdata and an instrument after it on the same track](../../../images/daw/bitwig-a1.webp)

1. Add **plugdata** to an empty MIDI track.
2. Add the instrument that should play plugdata's notes on the same track, right after **plugdata**.

#### Reaper

![Reaper with a plugdata track and a RECEIVER track, with their Route buttons marked c1 and c2](../../../images/daw/reaper-midiout.webp)

1. Add **plugdata** to an empty track.
2. Add another track, named **RECEIVER** here, and load the instrument that should play plugdata's notes on it.
3. Drag the **Route** button of the **plugdata** track *(c1)* onto the **Route** button of the **RECEIVER** track *(c2)*.

#### Ardour

![Ardour's editor mixer strip with an instrument below plugdata, marked a](../../../images/daw/ardour-midiout.webp)

1. Add **plugdata** as an instrument to an empty MIDI track.
2. Open the **Editor Mixer** with <kbd>Shift</kbd>+<kbd>E</kbd>. In the strip of the **plugdata** track, add the instrument that should play plugdata's notes, right below **plugdata** *(a)*.

#### FL Studio

![The wrapper settings of plugdata in FL Studio, with the MIDI output port set to 1](../../../images/daw/fl-midiout1.webp)

1. Add **plugdata** to the channel rack.
2. In the plugin's window, click the **Detailed settings** button *(a)* and open the **VST wrapper settings** *(b)*. Set a MIDI **Output port** *(c)*.
3. Add the instrument that should play plugdata's notes to another channel. In its **VST wrapper settings**, set the **Input port** to the same number *(d)*.

![The wrapper settings of an instrument in FL Studio, with the MIDI input port set to 1](../../../images/daw/fl-midiout2.webp)

#### Gig Performer

![Gig Performer's plugin finder filtered to show plugdata instruments and effects](../../../images/daw/gig-performer-insert.webp)

1. In **Wiring** view, press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>P</kbd> to open the plugin finder.
2. Type **plugdata** in the filter. Select **plugdata** for an instrument or **plugdata-fx** for an effect, then click **Insert**.
3. Use the blue ports for audio. Connect the plugin's outputs to the channels you want on **Audio Out**. For an effect, connect **Audio In** to the plugin's inputs.
4. Use the orange ports if your patch receives or sends MIDI. Connect **MIDI In** to the plugin's MIDI input to play it. To send notes from the patch, connect its MIDI output to another instrument's MIDI input or to **MIDI Out**.

![Gig Performer's Wiring view with Audio In and MIDI In connected to plugdata-fx, and two audio outputs connected to Audio Out](../../../images/daw/gig-performer-wiring.webp)

#### Studio One

![Studio One with a second instrument track whose input is set to plugdata](../../../images/daw/one-midiout.webp)

1. Add **plugdata** to an empty instrument track.
2. Create a second instrument track, and load the instrument that should play plugdata's notes on it. In its **Instrument input** menu, select **plugdata**.

#### Logic

In Logic, use **plugdata-midi**, which runs as a MIDI effect in front of an instrument.

![Logic's mixer with an instrument as input, marked a, and plugdata-midi in the MIDI FX slot, marked b](../../../images/daw/logic-midiout.webp)

1. Add a new **Software Instrument** track, and load the instrument that should play plugdata's notes *(a)*.
2. In the **Mixer** (<kbd>X</kbd>) or the **Inspector** (<kbd>I</kbd>), add the **plugdata-midi** Audio Unit as a **MIDI FX** *(b)*.

## Audio and MIDI channels

### Audio

The plugin's audio inputs and outputs are grouped in **buses**. plugdata and plugdata-fx have the same buses: a stereo main input and a stereo main output, plus 15 extra stereo inputs and 15 extra stereo outputs, which are off by default. How you turn the extra buses on differs per DAW. Some DAWs show the first extra input as a **sidechain** input, like the **Sidechain** menu of plugdata in the [Ableton Live screenshot](#ableton-live). In total, the plugin takes up to 32 input and 32 output channels.

`[adc~]` and `[dac~]` number the channels of all buses that are on, in order: channels 1 and 2 are the main bus, 3 and 4 the next bus that's on, and so on. So with a sidechain input on, `[adc~ 3 4]` receives the sidechain. Without arguments, `[adc~]` and `[dac~]` use channels 1 and 2.

On iOS, the plugins have only the main buses: plugdata has a stereo output, and plugdata-fx a stereo input and output.

### MIDI

MIDI from the DAW arrives on MIDI port 1, so `[notein]`, `[ctlin]` and the other MIDI input objects see it on the channel the DAW sent it on, 1 to 16. Without a channel argument they receive every channel; `[notein 2]` only receives channel 2.

To send MIDI to the DAW, use channels 1 to 16. `[noteout]` without an argument sends on channel 1. Channels 17 and up belong to ports 2 to 8. Under **Settings > MIDI** you can connect MIDI devices directly to those ports, also in the plugin, but the plugin doesn't save these settings.

### MIDI CC

To control a patch with MIDI CC (control change) messages, from a MIDI controller or from CC data in the DAW's clips, use `[ctlin]`. `[ctlin 1]` outputs the value of controller 1 (the mod wheel), from 0 to 127, each time a new value arrives. Without arguments, `[ctlin]` outputs the value, the controller number and the channel.

To pick a controller by moving it instead of typing its number, use `[midi.learn]`: click it, then move a control on your MIDI controller. It stores what it learned in the patch. Its help file shows the details.

To automate the patch from the DAW's automation lanes, use parameters instead: see [DAW parameters](building-plugins.md#daw-parameters).

## What a DAW project saves

When you save your DAW project, plugdata stores in it:

- the contents of every patch open in the plugin, including subpatches and changes you haven't saved to the patch file, and the location of each patch file
- how each patch is shown: plugin mode and its zoom, the split view, and the size of the plugin window
- the [parameters](building-plugins.md#daw-parameters): their names, ranges and values
- the latency, tail length and oversampling settings
- data that the patch stores with `[daw_storage]`; see its help file

When the project opens, plugdata loads each patch from the contents stored in the project, not from the patch file. If you change the patch file afterwards, the project keeps its own version. Saving the patch from within the plugin does write to the patch file.

Everything else is loaded from disk: abstractions, audio files and other files the patch reads, and externals. plugdata looks for them next to the patch file's location, and in the search paths.

On another computer, this means:

- **Patches in your Library**, the `Patches` folder in [the plugdata folder](getting-started.md#the-plugdata-folder), are looked up in the `Patches` folder of the other computer. If a patch isn't there, plugdata looks for an installed package with the same title, also when it's a different version. Installing a [.plugdata package](building-plugins.md#packaging-your-plugin) puts the patch in the Library, so installing the same package on both computers is the easiest way to move a project.
- **Patches anywhere else** are stored with their full path. If that folder doesn't exist on the other computer, the patch still opens from the project, but as an untitled patch, and its abstractions and files won't be found.
- **Externals** aren't stored at all. Install the same externals on the other computer.

You can save the same state without a DAW: **Workspace > Export workspace** in the main menu writes it to a `.pdproj` file, and **Import workspace** loads it again, in the standalone app or in the plugin. See [Workspaces](interface.md#workspaces).
