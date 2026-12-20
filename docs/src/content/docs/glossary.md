---
title: "Glossary"
---

Terms used in plugdata and Pure Data, in alphabetical order. Follow the links for the full explanation.

### `$0`

A number that's unique to each copy of a patch. Used in send and array names, like `[r $0-tempo]`, to keep them local to one copy of an abstraction. See [Sending without connections](subpatches.md#sending-without-connections).

### `$1`, `$2`, ...

In an object box, the arguments of the abstraction it's in. In a message box, the values of the incoming message. See [Arguments](subpatches.md#arguments).

### `.plugdata` file

A patch packed for sharing: a zip file of the patch's folder, renamed to end in `.plugdata`. Opening one installs the patch into your [Library](#library). See [.plugdata files](using-patches.md#plugdata-files).

### Abstraction

A patch saved as a file and used as an object in another patch: `hihat.pd` becomes `[hihat]`. Each copy runs separately. See [Abstractions](subpatches.md#abstractions).

### Aliasing

Unwanted tones that appear when a sound contains frequencies above half the [sample rate](#sample-rate): they fold back as lower frequencies. Band-limited oscillators, such as `[bl.square~]`, `[bl.saw~]` and `[bl.tri~]`, and [oversampling](#oversampling) reduce it.

### Argument

See [creation argument](#creation-argument).

### Array

A named list of numbers stored in a patch, shown as a graph. Used for sequences, wavetables and audio samples. See [Arrays and audio files](arrays.md).

### Bang

A message without a value, meaning "do it now". Sent by `[bng]` buttons, `[loadbang]` and `[metro]`, among others.

### Block

The group of [samples](#sample) Pd computes audio in, 64 by default. Messages are handled between blocks, never during one, so they can take effect up to 64 samples (about 1.3 ms at 48000 Hz) late. Not the same as the audio buffer size set in the audio settings or by the DAW.

### Canvas

The area you patch on. Every patch and subpatch has its own canvas.

### Cold inlet

An inlet that stores the value it receives, without making the object produce output. Usually every inlet except the leftmost. See [hot inlet](#hot-inlet).

### Compiled mode

A mode that helps you write patches the Heavy compiler can handle, so you can turn your patch into C++ code, a plugin or firmware. It only suggests supported objects, and marks unsupported ones. See [Compiling patches](compiling-patches.md).

### Connection

A line from an outlet to an inlet, along which messages or signals flow. Also called a *patch cord*.

### Console

The sidebar panel where objects print messages and errors. See [Basic principles](basic-principles.md#the-console-and-print).

### Control

Messages that are sent at a single moment, in response to an event, as opposed to [signals](#signal). Control connections are drawn solid. See [Signal and control](basic-principles.md#signal-and-control).

### Creation argument

A word or number after an object's name, which sets the object up: in `[osc~ 440]`, `440` is the starting frequency.

### DAW

Digital audio workstation: a program for recording, arranging and mixing music, such as Ableton Live, Logic or REAPER. plugdata runs inside a DAW as a [plugin](#plugin). See [In a DAW](audio-setup.md#in-a-daw).

### Discover

plugdata's patch store, in the main menu, where you can find and install patches made by others. See [From Discover](using-patches.md#from-discover).

### DSP

Digital signal processing: the computing of audio. Signal objects only run while DSP is switched on. See [DSP on and off](basic-principles.md#dsp-on-and-off).

### Edit mode

The mode in which you place, move and connect objects. See [run mode](#run-mode), and [Edit mode and run mode](basic-principles.md#edit-mode-and-run-mode).

### Envelope

A signal that shapes a sound over time, such as a note's volume rising when a key is pressed and fading out after it's released. `[adsr~]` makes one. See [A simple synth](first-patch.md#a-simple-synth).

### External

An object, or a library of objects, that doesn't come with plugdata. You install it yourself with **Find externals**. The libraries that come with plugdata, such as ELSE and cyclone, are built in. See [Find externals](interface.md#find-externals) and [The included libraries](how-to-continue.md#the-included-libraries).

### Float

A single number. In Pd, all numbers are floats, including whole numbers.

### Float box

A box that displays a number. Drag it up or down in run mode to change the value. With [Pure Data style shortcuts](basic-principles.md#keyboard-shortcuts), add one with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>3</kbd>.

### Gate

A value that's above 0 while a note is held, and 0 when it's released. It starts and stops an [envelope](#envelope). `[voices~]` outputs one per [voice](#voice): the velocity divided by 127. See [Going polyphonic](polyphony.md).

### Graph-on-parent

A setting that shows part of a subpatch or abstraction, such as its knobs and sliders, on the object in the parent patch. See [Graph-on-parent](subpatches.md#graph-on-parent).

### Heavy

A compiler that turns Pd patches into C/C++ code. plugdata uses it to export plugins, firmware and more. Also called *hvcc*. See [Compiling patches](compiling-patches.md).

### Help file

A patch that explains an object, with working examples. Right-click an object and choose **Help**.

### Hot inlet

An inlet that makes the object produce output when a message arrives there, using the values stored in its [cold inlets](#cold-inlet). Usually the leftmost inlet. See [Hot and cold inlets](basic-principles.md#hot-and-cold-inlets).

### Inlet

A connection point at the top of an object, where it receives messages or signals.

### Inspector

The sidebar panel that shows the properties of the selected object, such as its range, colours and label. See [Inspector](sidebar.md#inspector).

### Library

Your installed patches, on the welcome screen: the patches in the `Patches` folder of the [plugdata folder](#plugdata-folder). See [The Library](using-patches.md#the-library).

### List

A message with several values, like `60 100`. Many objects, including `[makenote]`, distribute an incoming list across their inlets.

### Message

Words and numbers sent from one object to another at a single moment. Its type, the [selector](#selector), is usually its first word.

### Message box

A clickable box containing a message, which it sends when clicked or when it receives a message.

### Message cascade

All the messages that follow from one event, such as one tick of `[metro]`. They all happen at the same moment in logical time. See [Message order](math-and-timing.md#message-order).

### Method

A named message sent to an object's leftmost inlet, such as `stop` for `[metro]`. See [Methods](basic-principles.md#methods).

### MIDI note number

A number from 0 to 127 that stands for a pitch. 60 is middle C, and each step is a semitone. `[mtof]` converts it to a frequency in Hz.

### Multichannel signal

A signal connection that carries several channels at once, so one chain of objects can process them all. See [Multichannel signals](polyphony.md#multichannel-signals).

### Number box

The `[nbx]` object. Like a [float box](#float-box), it displays a number you can change by dragging. See [Placing objects](shortcuts.md#placing-objects).

### Object

A box that does one job, such as generating a tone or adding two numbers. Its name and arguments are typed in the box.

### Outlet

A connection point at the bottom of an object, from where it sends messages or signals.

### Oversampling

Running the patch at 2, 4 or 8 times the [sample rate](#sample-rate), to reduce [aliasing](#aliasing). CPU use goes up by about the same factor. See [Oversampling](interface.md#oversampling).

### Parameter

A value of a plugin that the DAW can automate. A patch gets parameters through `[param]` objects. See [DAW parameters](building-plugins.md#daw-parameters).

### Patch

A program in Pd or plugdata: objects and the connections between them, saved as a `.pd` file.

### Patch bounds

The rectangle of a patch that plugin mode shows. See [Choosing what plugin mode shows](building-plugins.md#choosing-what-plugin-mode-shows).

### plugdata folder

The folder where plugdata keeps your patches, installed externals, the Heavy toolchain and your settings, along with its own abstractions and help files. See [The plugdata folder](getting-started.md#the-plugdata-folder).

### plugdata-fx

The effect version of the plugdata plugin: it processes the audio of the track it's on. For instruments, use the *plugdata* plugin. See [In a DAW](audio-setup.md#in-a-daw).

### Plugin

An instrument or effect that runs inside a [DAW](#daw), in a format such as VST3, AU, LV2 or CLAP. plugdata comes as a standalone app and as plugins. See [Installing plugdata](getting-started.md#installing-plugdata).

### Plugin mode

A view that shows only a patch's interface, at a fixed size, like a regular plugin. See [Plugin mode](building-plugins.md#plugin-mode).

### ppq

The DAW's playback position in quarter notes, as sent by `[playhead]`. See [Syncing to the DAW](daw.md#syncing-to-the-daw).

### Presentation mode

A locked view of a patch that hides everything except the interface objects. See [Edit mode and run mode](basic-principles.md#edit-mode-and-run-mode).

### Pure Data (Pd)

The visual programming language that plugdata is built on, made by Miller Puckette. plugdata opens and saves Pd patches, and most of what's written about Pd applies to plugdata. See [vanilla](#vanilla).

### Run mode

The mode in which you play a patch: clicking an object operates it instead of selecting it. Toggle with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>.

### Sample

One number in a [signal](#signal). Digital audio is a stream of samples, usually 44100 or 48000 per second. Also a recorded sound, such as a drum hit loaded from an audio file.

### Sample rate

The number of [samples](#sample) per second that audio is computed at, such as 44100 or 48000 Hz. In the standalone app you set it under **Settings > Audio**. In a plugin, the DAW sets it.

### Selector

The type of a message, such as `stop`, `set`, `float` or `list`. In a message that starts with a word, that word is the selector. A single number has the selector `float`, and several values starting with a number, like `60 100`, have `list`.

### Send and receive

Objects that pass messages or signals by name instead of through a connection: `[s tempo]` and `[r tempo]`. See [Sending without connections](subpatches.md#sending-without-connections).

### Signal

A continuous stream of numbers ([samples](#sample)) at the [sample rate](#sample-rate), used for audio. Signal objects end in `~`, and signal connections are drawn with stripes. See [Signal and control](basic-principles.md#signal-and-control).

### Subpatch

A patch inside an object, like `[pd hihat]`, saved in the same file as its parent. See [Subpatches](subpatches.md#subpatches).

### Symbol

A single word used as a value, such as `hello`. As a message it is written `symbol hello`.

### Toggle

A box that switches between 0 and a non-zero value (1 by default) when you click it in run mode. With [Pure Data style shortcuts](basic-principles.md#keyboard-shortcuts), add one with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd>.

### Trigger

`[trigger]`, or `[t]`: sends its input to its outlets one at a time, from right to left. Used to control the order of messages. See [Message order](math-and-timing.md#message-order).

### Vanilla

Pure Data as distributed by its author Miller Puckette, without additional libraries. Also used for the objects that come with it.

### Velocity

How hard a note is played, from 1 to 127. It usually sets how loud the note is. A note with velocity 0 is a note-off: the key was released.

### Voice

The part of a synth that plays one note: an oscillator and an envelope, for example. To play chords, a synth needs a voice for every note that sounds at once. See [Going polyphonic](polyphony.md).

### Workspace

A snapshot of all open patches and their settings, saved as a `.pdproj` file. See [Workspaces](interface.md#workspaces).
