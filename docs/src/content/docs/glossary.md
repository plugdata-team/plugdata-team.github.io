---
title: "Glossary"
---

Terms used in plugdata and Pure Data, in alphabetical order. Follow the links for the full explanation.

### `$0`

A number that's unique to each copy of a patch. Used in send and array names, like `[r $0-volume]`, to keep them local to one copy of an abstraction. See [Sending without connections](subpatches.md#sending-without-connections).

### `$1`, `$2`, ...

In an object box, the arguments of the abstraction it's in. In a message box, the values of the incoming message. See [Arguments](subpatches.md#arguments).

### `.plugdata` file

A patch packed for sharing: a zip file of the patch's folder, renamed to end in `.plugdata`. Opening one installs the patch into your *Library*. See [.plugdata files](using-patches.md#plugdata-files).

### Abstraction

A patch saved as a file and used as an object in another patch: `hihat.pd` becomes `[hihat]`. Each copy runs separately. See [Abstractions](subpatches.md#abstractions).

### Aliasing

Unwanted tones that appear when a sound contains frequencies above half the *sample rate*: they fold back as lower frequencies. Band-limited oscillators and *oversampling* reduce it. See [A simple synth](first-patch.md#a-simple-synth).

### Argument

See *creation argument*.

### Array

A named list of numbers stored in a patch, shown as a graph. Used for sequences, wavetables and audio samples. See [Arrays and audio files](arrays.md).

### Bang

A message without a value, meaning "do it now". Sent by `[bng]` buttons, `[loadbang]` and `[metro]`, among others.

### Block

The group of samples Pd computes audio in, 64 by default. Messages are handled between blocks, never during one. Not the same as the audio buffer size set in the audio settings or by the DAW. See [DSP on and off](basic-principles.md#dsp-on-and-off).

### Canvas

The area you patch on. Every patch and subpatch has its own canvas.

### Cold inlet

Any inlet except the leftmost. It stores the value it receives, but doesn't make the object produce output. See *hot inlet*.

### Compiled mode

A mode that limits you to objects the Heavy compiler supports, so you can turn your patch into C++ code, a plugin or firmware. See [Compiling patches](compiling-patches.md).

### Connection

A line from an outlet to an inlet, along which messages or signals flow. Also called a *patch cord*.

### Console

The sidebar panel where objects print messages and errors. See [Basic principles](basic-principles.md#the-console-and-print).

### Control

Messages that are sent at a single moment, in response to an event, as opposed to *signals*. Control connections are drawn solid. See [Signal and control](basic-principles.md#signal-and-control).

### Creation argument

A word or number after an object's name, which sets the object up: in `[osc~ 440]`, `440` is the starting frequency.

### DAW

Digital audio workstation: a program for recording, arranging and mixing music, such as Ableton Live, Logic or Reaper. plugdata runs inside a DAW as a *plugin*. See [In a DAW](audio-setup.md#in-a-daw).

### Discover

plugdata's patch store, in the main menu, where you can find and install patches made by others. See [From Discover](using-patches.md#from-discover).

### DSP

Digital signal processing: the computing of audio. Signal objects only run while DSP is switched on. See [DSP on and off](basic-principles.md#dsp-on-and-off).

### Edit mode

The mode in which you place, move and connect objects. See *run mode*, and [Edit mode and run mode](basic-principles.md#edit-mode-and-run-mode).

### Envelope

A signal that shapes a sound over time, such as a note's volume rising when a key is pressed and fading out after it's released. `[adsr~]` makes one. See [A simple synth](first-patch.md#a-simple-synth).

### External

An object that isn't part of Pd vanilla. plugdata includes several libraries of them, and can install more with **Find externals**. See [The included libraries](how-to-continue.md#the-included-libraries).

### Float

A single number. In Pd, all numbers are floats, including whole numbers.

### Gate

A value that's above 0 while a note is held, and 0 when it's released. It starts and stops an *envelope*. `[voices~]` outputs one per *voice*: the velocity divided by 127. See [Going polyphonic](first-patch.md#going-polyphonic).

### Graph-on-parent

A setting that shows part of a subpatch or abstraction, such as its knobs and sliders, on the object in the parent patch. See [Graph-on-parent](subpatches.md#graph-on-parent).

### Heavy

A compiler that turns Pd patches into C/C++ code, used by compiled mode. Also called *hvcc*. See [Compiling patches](compiling-patches.md).

### Help file

A patch that explains an object, with working examples. Right-click an object and choose **Help**.

### Hot inlet

The leftmost inlet of an object. A message arriving there makes the object produce output, using the values stored in its cold inlets. See [Methods](basic-principles.md#methods).

### Inlet

A connection point at the top of an object, where it receives messages or signals.

### Inspector

The sidebar panel that shows the properties of the selected object, such as its range, colours and label. See [Inspector](sidebar.md#inspector).

### Library

Your installed patches, on the welcome screen: the patches in the `Patches` folder of the *plugdata folder*. See [The Library](using-patches.md#the-library).

### List

A message with several values, like `60 100`. A list arriving at the left inlet is spread over an object's inlets.

### Message

A list of words and numbers sent from one object to another at a single moment. Its type, the *selector*, is usually its first word.

### Message box

A clickable box containing a message, which it sends when clicked or when it receives a message.

### Message cascade

All the messages that follow from one event, such as one tick of `[metro]`. They all happen at the same moment in logical time. See [Message order](math-and-timing.md#message-order).

### Method

Something an object can do when it receives a particular message, such as `[metro]`'s `stop`. See [Methods](basic-principles.md#methods).

### Multichannel signal

A signal connection that carries several channels at once, so one chain of objects can process them all. See [Multichannel signals](first-patch.md#multichannel-signals).

### Number box

A box that shows a number, which you change by dragging it up or down in run mode. Add one with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>3</kbd>.

### Object

A box that does one job, such as generating a tone or adding two numbers. Its name and arguments are typed in the box.

### Outlet

A connection point at the bottom of an object, from where it sends messages or signals.

### Oversampling

Running the patch at 2, 4 or 8 times the *sample rate*, to reduce *aliasing*. CPU use goes up by about the same factor. See [Oversampling](interface.md#oversampling).

### Patch

A program in Pd or plugdata: objects and the connections between them, saved as a `.pd` file.

### Patch bounds

The rectangle of a patch that plugin mode shows. See [Choosing what plugin mode shows](building-plugins.md#choosing-what-plugin-mode-shows).

### plugdata folder

The folder where plugdata keeps your patches, installed externals, the Heavy toolchain and your settings, along with its own abstractions and help files. See [The plugdata folder](getting-started.md#the-plugdata-folder).

### plugdata-fx

The effect version of the plugdata plugin: it processes the audio of the track it's on. For instruments, use the *plugdata* plugin. See [In a DAW](audio-setup.md#in-a-daw).

### Plugin

An instrument or effect that runs inside a *DAW*, in a format such as VST3, AU, LV2 or CLAP. plugdata comes as a standalone app and as plugins. See [Installing plugdata](getting-started.md#installing-plugdata).

### Plugin mode

A view that shows only a patch's interface, at a fixed size, like a regular plugin. See [Plugin mode](building-plugins.md#plugin-mode).

### ppq

The DAW's playback position in quarter notes, as sent by `[playhead]`. See [Syncing to the DAW](building-plugins.md#syncing-to-the-daw).

### Presentation mode

A locked view of a patch that hides everything except the interface objects. See [Edit mode and run mode](basic-principles.md#edit-mode-and-run-mode).

### Run mode

The mode in which you play a patch: clicking an object operates it instead of selecting it. Toggle with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>.

### Sample rate

The number of samples per second that audio is computed at, such as 44100 or 48000 Hz. In the standalone app you set it under **Settings > Audio**. In a plugin, the DAW sets it.

### Selector

The type of a message, such as `stop`, `set`, `float` or `list`. In a message that starts with a word, that word is the selector. A single number has the selector `float`, and several values starting with a number, like `60 100`, have `list`. It decides which method of an object is called.

### Send and receive

Objects that pass messages or signals by name instead of through a connection: `[s volume]` and `[r volume]`. See [Sending without connections](subpatches.md#sending-without-connections).

### Signal

A continuous stream of numbers at the sample rate, used for audio. Signal objects end in `~`, and signal connections are drawn with stripes. See [Signal and control](basic-principles.md#signal-and-control).

### Subpatch

A patch inside an object, like `[pd hihat]`, saved in the same file as its parent. See [Subpatches](subpatches.md#subpatches).

### Symbol

A single word used as a value, like `symbol hello`.

### Toggle

A box that switches between 0 and a non-zero value (1 by default) when you click it in run mode. Add one with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd>.

### Trigger

`[trigger]`, or `[t]`: sends its input to its outlets one at a time, from right to left. Used to control the order of messages. See [Message order](math-and-timing.md#message-order).

### Vanilla

Pure Data as distributed by its author Miller Puckette, without additional libraries. Also used for the objects that come with it.

### Velocity

How hard a note is played, from 1 to 127. It usually sets how loud the note is. A note with velocity 0 is a note-off: the key was released.

### Voice

The part of a synth that plays one note: an oscillator and an envelope, for example. To play chords, a synth needs a voice for every note that sounds at once. See [Going polyphonic](first-patch.md#going-polyphonic).

### Workspace

A snapshot of all open patches and their settings, saved as a `.pdproj` file. See [Workspaces](interface.md#workspaces).
