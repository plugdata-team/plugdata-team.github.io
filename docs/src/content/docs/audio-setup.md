---
title: "Audio setup"
---

plugdata runs in two ways: as a **standalone app**, which talks to your audio interface directly, or as a **plugin** inside a digital audio workstation (DAW), where the DAW handles audio and MIDI.

## Standalone

### Choosing your audio device

Go to **Settings > Audio** in the :icon-menu: main menu. There you can set:

- **Device type**: the audio driver to use, for example CoreAudio (macOS), WASAPI or ASIO (Windows), ALSA (Linux), or JACK, which works on all three. On Windows, choose ASIO if your audio interface has an ASIO driver, and WASAPI otherwise.
- **Output and input device**: your audio interface or built-in sound card
- **Sample rate**: 44100 or 48000 Hz are good defaults
- **Buffer size**: smaller buffers give lower latency (the delay between playing and hearing) but use more CPU. 256 samples is a safe start; lower it if you play live and hear a delay, raise it if you hear crackles.

![The audio settings](../../../images/plugdata/audio-settings.webp)

Turn down your speakers or headphones, then click **Test** next to the output device to hear a test tone. The switches under each device turn its channels on and off. Only channels set to **Active** are used.

If no audio device is active, for example because the selected device was unplugged, the :icon-power: power button turns orange (in the default themes). Select a device here to get audio running again.

To check that a patch makes sound, turn your volume down and create a new patch (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>N</kbd>). Click **Copy** below and paste the patch on the canvas with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>V</kbd>. Signal processing (DSP) is on by default; if the :icon-power: power button is off, turn it on. You should hear a steady tone. [Creating your first patch](first-patch.md#a-sine-wave) explains how this patch works.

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

Close the test patch to stop the tone. It keeps playing even if you switch to another tab.

### MIDI

Under **Settings > MIDI**, choose a port for each MIDI input and output device you want to use. Devices left at **Off** aren't used. Objects like `[notein]` and `[ctlin]` receive from the inputs that are on; `[noteout]` and `[ctlout]` send to the outputs. Port 1 uses MIDI channels 1 to 16, port 2 channels 17 to 32, and so on.

To check that a controller works, play a key on it and watch the [MIDI indicator](interface.md#midi-monitor) in the toolbar. Its top dot lights up when MIDI comes in.

plugdata also has a built-in General MIDI synth (**Internal GM Synth**), which is on port 1 by default. It plays the notes your patch sends to that port, so you can hear them without another instrument.

The toolbar volume slider doesn't affect the GM synth. Start with the volume low on your device or speakers.

## In a DAW

Load plugdata into your DAW like any other plugin. There are three versions:

| Plugin | Use it for |
|---|---|
| **plugdata** | Instruments: receives MIDI, outputs audio. Also use it for patches that send MIDI to other tracks. |
| **plugdata-fx** | Effects: processes the audio of the track it's on. |
| **plugdata-midi** | MIDI effects in Logic (macOS AU only). |

If your DAW doesn't list them, see [plugdata is missing in the DAW](troubleshooting.md#plugdata-is-missing-in-the-daw).

Inside the plugin, create a new patch or open one from the Library. In a patch, the audio and MIDI objects work the same as in the standalone app:

- `[adc~]` receives the track's audio, `[dac~]` sends audio back to the DAW
- `[notein]`, `[ctlin]` and the other MIDI input objects receive the track's MIDI
- `[noteout]`, `[ctlout]` and the other MIDI output objects send MIDI to the DAW

The DAW chooses the audio device, the sample rate and the buffer size. Instead of those, **Settings > Audio** in the plugin only has the **Latency** and **Tail length**, which the DAW uses to compensate for delays and to decide when a plugin may stop processing.

### When the DAW runs your patch

A plugin only processes audio when the DAW asks it to, and many DAWs stop asking when they think a plugin has nothing to do. An effect may only run while audio is coming in on its track or the transport is playing, and an instrument may only run once it has received MIDI. When exactly differs per DAW.

For a patch that makes sound on its own, this can be confusing: `[osc~ 220]` connected to `[dac~]` may stay silent until you play a note on the track or start playback. The :icon-power: power button tells you when this is happening: it turns orange while DSP is on but the DAW isn't running the plugin, and blue again as soon as audio passes through.

[Working in a DAW](daw.md) shows how to play a patch from MIDI, use one as an effect, send MIDI to other tracks, and what a DAW project saves.
