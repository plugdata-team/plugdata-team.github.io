---
title: "Compiling patches"
---

The [Heavy compiler](https://wasted-audio.github.io/hvcc/latest/getting-started/) (hvcc), maintained by [Wasted Audio](https://wasted.audio/), turns a Pd patch into C/C++ code that runs without Pd or plugdata. From there you can build a plugin, flash a hardware device or play the patch in a browser.

Heavy supports a subset of Pd's objects. Try [your first export](#your-first-export) with a sine wave oscillator, or go straight to the [export targets](#export-targets) if you already have a patch ready.

## Installing the toolchain

To compile patches, you need the **Heavy toolchain**. It includes the Heavy compiler, DPF, libDaisy, OwlProgram and dfu-util. To build plugins and Pd externals, it uses a C++ compiler for your computer's processor. For Daisy and OWL it uses an Arm cross-compiler.

The toolchain is a separate download of about 85 to 260 MB. Once installed, it takes up about 430 MB on macOS, 760 MB on Linux and 1.2 GB on Windows. You can find it in the `Toolchain` folder of the [plugdata folder](getting-started.md#the-plugdata-folder).

To install it, turn on [compiled mode](#compiled-mode) and click **Install Heavy toolchain** in the [Heavy toolbar](#the-heavy-toolbar), or open the [compiler window](#the-compiler-window). plugdata checks once per session whether a newer toolchain is available for your version of plugdata. If there is one, you have to update before you can export again.

The toolchain is available for:

- **macOS**. Building plugins and externals also needs Apple's Command Line Tools. plugdata asks to install them if you don't have them.
- **Windows** (x64). The installer also sets up the USB driver to flash Daisy boards, which asks for administrator rights.
- **Linux** (x64). The installer adds a udev rule so you can flash Daisy boards without root, which asks for your password.

Compiling isn't available on iOS, or on Linux on ARM.

## Compiled mode

Turn on **Compiled mode** from the :icon-menu: main menu, under **Compiler**. It helps you build patches that Heavy can compile:

- objects that Heavy doesn't support get an orange outline and a warning in the console
- the [add object menu](interface.md#adding-objects) and autocompletion only offer supported objects
- the [Heavy toolbar](#the-heavy-toolbar) appears in the middle of the toolbar

![The Compiler submenu of the main menu](../../../images/plugdata/compiler-menu.webp)

## Your first export

Start with **C++ Code**. You can check the generated files without a DAW or a hardware board.

Create a new patch, click **Copy** below and paste it into the empty canvas.

```
#X obj 50 20 r freq @hv_param 110 880 440;
#X obj 50 60 sig~;
#X obj 50 100 osc~;
#X obj 50 140 *~ 0.1;
#X obj 50 180 dac~;
#X floatatom 250 20 5 110 880 0 - - - 0;
#X obj 250 60 s freq;
#X connect 0 0 1 0;
#X connect 1 0 2 0;
#X connect 2 0 3 0;
#X connect 3 0 4 0;
#X connect 3 0 4 1;
#X connect 5 0 6 0;
```

The float box sends the frequency to `[s freq]`. The matching `[r freq @hv_param 110 880 440]` passes it to the oscillator through `[sig~]`. The extra arguments let you [control the frequency after export](#parameters-and-events).

1. Save the patch as `tone.pd`. Heavy reads the saved file, so save again if you make changes.
2. Open **Compiler > Compile...** from the :icon-menu: main menu and select **C++ Code** on the left.
3. Set **Patch to export** to **Currently opened patch** and **Project Name** to `tone`.
4. Click **Export** and choose a folder.

When the window says **Export successful**, click **Continue** and open the export folder. The `c` subfolder contains the generated source files. If the export failed, check the end of the log before clicking **Continue**. See [Troubleshooting](#troubleshooting).

To play the same patch in a DAW, choose [DPF Audio Plugin](#dpf-audio-plugin) and export it as a binary.

## Export targets

| Target | What you get |
|---|---|
| **C++ Code** | C/C++ source code to use in your own projects |
| **Electro-Smith Daisy** | Firmware for [Daisy](https://daisy.audio/) boards, flashed straight to the device if you like |
| **DPF Audio Plugin** | An audio plugin in LV2, VST2, VST3 or CLAP format, or a standalone JACK app |
| **OWL Platform** | A patch for [OWL](https://www.openwarelab.org/) devices from Rebel Technology |
| **Pd External** | A Pd object that runs your patch as compiled code |
| **WebAssembly** | A JavaScript library and web page that play your patch in a browser |
| **MetaModule** | A plugin project for the [4ms MetaModule](https://metamodule.info/) Eurorack module |
| **FMOD Plugin** | A plugin project for the [FMOD](https://www.fmod.com/) game audio engine |
| **Unity Plugin** | A plugin project for the [Unity](https://unity.com/) game engine |
| **Wwise Plugin** | A plugin project for the [Wwise](https://www.audiokinetic.com/) game audio engine |

To make a plugin for your DAW, choose **DPF Audio Plugin**. Logic and GarageBand need Audio Units (AU). Heavy can build AU plugins on macOS, but plugdata doesn't offer that format.

## Writing patches for Heavy

### Supported objects

Heavy doesn't support multichannel signals or most ELSE and cyclone objects. The synths from the tutorial use objects such as `[voices~]`, `[adsr~]`, `[bl.square~]` and `[lowpass~]`, so they don't compile as they are.

Heavy supports many of Pd's basic objects for math, timing, messages, arrays, MIDI and signal processing. It also supports some objects from other libraries:

- the `hv.` abstractions from heavylib, which comes with plugdata, such as `[hv.reverb~]`, `[hv.compressor~]` and `[hv.lfo]`
- Cyclone's signal math, such as `[tanh~]`, `[bitand~]` and `[cartopol~]`
- a few ELSE objects and abstractions, such as `[knob]`, `[above]` and `[avg]`
- Pd's `[rev1~]`, `[rev2~]`, `[rev3~]`, `[hilbert~]` and `[complex-mod~]` abstractions

Abstractions you make yourself work too, as long as they only use supported objects. With [compiled mode](#compiled-mode) on, the add object menu and autocompletion show what you can use. You can also look up [which objects Heavy supports](https://wasted-audio.github.io/hvcc/latest/reference/objects/supported/).

Heavy doesn't support objects for files, the network or data structures, and it can't load externals. Some common objects are missing too, such as `[vline~]`, `[clone]`, `[text]`, `[key]`, `[switch~]` and `[fft~]`.

![An unsupported object in compiled mode](../../../images/plugdata/unsupported-object.webp)

![The console warning for an unsupported object](../../../images/plugdata/unsupported-object-warning.webp)

Compiled mode only checks object names. A patch without warnings can still fail to compile, for example when it uses an object in a way that Heavy doesn't support. [Verify](#the-heavy-toolbar) finds more of these problems, but only an export tells you for sure.

### Audio input and output

Use `[adc~]` and `[dac~]` for audio. The arguments set the number of channels, so `[dac~ 1 2 3]` has three outputs. A main patch that contains `[inlet~]` or `[outlet~]` doesn't compile.

### Parameters and events

To control your compiled patch from the outside, add `@hv_param` to a `[receive]`. This **exposes** the receive as a parameter:

```
[r cutoff @hv_param 20 20000 1000]
```

This creates a parameter called **cutoff**, with a range of 20 to 20000 and a starting value of 1000. Depending on the target, this becomes a plugin parameter or a slider on a web page. If several receives have the same name, add `@hv_param` to just one of them. A plain `[r cutoff]` gets the same values.

In plugdata, an exposed receive works like any other `[receive]`, so you can test your patch by sending it numbers with `[s cutoff]`. plugdata ignores the range and the starting value. Plugins and web pages do use the starting value, but in C++ code and Pd externals, the receive also outputs nothing until you send it a number.

In [your first export](#your-first-export), `[r freq @hv_param 110 880 440]` sets the range of the frequency control to 110–880 Hz. If you export that patch as a plugin, it starts at 440 Hz.

For [Daisy](#electro-smith-daisy), the parameter name must match a control on the selected board or the Daisy export fails. For example, `[r knob1 @hv_param]` reads the first knob on a Daisy Pod. The knob sends values from 0 to 1. Heavy ignores the range and starting value on Daisy, so scale the values in your patch. To get 110–880 Hz, connect the receive to `[* 770]` and then `[+ 110]`.

You can add a type after the starting value. The default is `float`. Only DPF and FMOD plugins use `int` for whole numbers and `bool` for switches. In DPF plugins, `trig` marks a momentary trigger for the DAW. The types `db`, `hz`, `log` and `log_hz` tell the DAW how to show the value. Write the type in lowercase, as in `[r gain @hv_param -60 6 0 db]`.

`@hv_param` on a `[send]` makes an **output parameter**, which sends values out of the patch, for example to drive a meter or an LED.

`@hv_event` makes a receive that responds to a bang, such as `[r trigger @hv_event]`. It becomes a button in the [generic DPF interface](#dpf-audio-plugin), in Unity and on the web page.

GUI objects with a **Receive symbol** work too. Set it to `cutoff @hv_param 20 20000 1000` in the [Inspector](sidebar.md#inspector), and the slider or knob becomes the parameter.

To use an array from outside the patch, add `@hv_table` after its size, as in `[table samples 1000 @hv_table]`.

`[param]` and `[playhead]` only work inside plugdata, not in a compiled patch. Use `@hv_param` in place of `[param]`. For the tempo and transport of the DAW, see [DPF Audio Plugin](#dpf-audio-plugin).

## The Heavy toolbar

In compiled mode, the middle of the toolbar shows the Heavy toolbar, for exporting your patch without leaving the canvas. If the window is too narrow to fit it, it's hidden.

![The Heavy toolbar, with its export settings open](../../../images/plugdata/heavy-toolbar.webp)

Until the toolchain is installed, the Heavy toolbar is a single **Install Heavy toolchain** button, which shows the download progress along its bottom edge. Once it's installed, it has three parts:

- the **run button** (▶) exports your patch. **Hold** it to choose a different export type for one run, such as Flash instead of Binary for a Daisy, without changing your settings. The same menu has **Verify**, which checks whether Heavy can generate code for the current target. For Daisy it also checks the names of the controls. For WebAssembly it runs the full build.
- the **target** in the middle shows what you export to. Click it to choose another one.
- the **settings arrow** opens the settings of the current target, which are the same as in the [compiler window](#the-compiler-window).

While an export runs, the run button turns into a spinner and the target shows the current step, such as compiling or flashing. Click the spinner to read the compiler's log. To stop the export, hover over the step and click **Cancel export**.

When the export is done, a green check on the right means it succeeded and a red cross means it failed. Click the check or cross to read the log again. When an export fails, the reason is near the end.

Most exports ask you to choose a folder. **Flash** for Daisy and **Load** or **Store** for OWL send the result straight to the device.

## The compiler window

**Compile...** in the :icon-menu: main menu, under **Compiler**, opens the compiler window (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>). It has the same targets and settings as the Heavy toolbar, with the targets listed on the left. Click **Export** (or **Flash**) at the bottom right to start.

![The compiler window, with C++ Code selected](../../../images/plugdata/compile-cpp.webp)

The settings are shared between the window and the toolbar, and plugdata keeps them, also after you quit.

### General settings

Every target has these settings:

- **Patch to export**: the patch in the current tab, or another patch file. plugdata exports the patch as it's saved on disk, so save your changes first. If there are unsaved changes, the settings show a warning, and so does the console when you export.
- **Project Name** (optional): the name of the plugin, external or firmware. Only letters, numbers and underscores are allowed. It starts out as the name of the patch file, but plugdata remembers it, so check it when you export another patch. Dashes and spaces are replaced by underscores when you export.
- **Project Copyright** (optional): a copyright notice to put in the generated source files. [Always fill it in](#licences) if you share what you export.

Heavy looks for abstractions in the patch's own folder and in plugdata's [search paths](settings.md#paths), so abstractions you use in your patch are compiled into it.

### C++ Code

Generates C/C++ source code, without building it. Use this to embed your patch in your own software, or on a platform that Heavy has no target for. The code has no dependencies. Heavy's documentation explains [how to use it](https://wasted-audio.github.io/hvcc/latest/reference/c/).

### Electro-Smith Daisy

Turns your patch into firmware for a Daisy board and can flash it onto the board for you.

![The compiler window, with the Electro-Smith Daisy settings](../../../images/plugdata/compile-daisy.webp)

| Setting | What it does |
|---|---|
| **Target board** | The board you're using. plugdata knows the official boards (Pod, Petal, Patch, Patch.Init(), Field and the Desktop, Eurorack and Pedal devkits) and some community boards (Versio, Terrarium, Hothouse and Simple Touch). To use the controls of other hardware, choose **Custom JSON...** and pick a [board file](https://wasted-audio.github.io/hvcc/latest/generators/daisy_json/) that describes them. |
| **Export type** | **Source code** saves a project you can build yourself, **Binary** saves the compiled firmware, **Flash** compiles the firmware and uploads it to a connected Daisy. **Flash Bootloader** only installs the Daisy bootloader. |
| **USB MIDI** | Receive and send MIDI over the Daisy's USB port. Boards with a MIDI jack always use it for MIDI. |
| **Debug printing** | Sends the output of `[print]` to the USB serial port. This turns off USB MIDI and makes the firmware larger. |
| **Blocksize** | The number of samples processed at once, up to 256. Smaller blocks mean less latency, but more CPU use. |
| **Samplerate** | The sample rate of the audio codec. |
| **Patch size** | Where the program is stored. See below. |

The Daisy's internal flash memory has room for only 128 KB of program. If your patch doesn't fit, choose a larger **patch size**:

| Patch size | Where the program goes |
|---|---|
| **Small** | The internal flash. Fast, but limited to 128 KB. |
| **Big** | The SRAM, loaded from the external flash by the Daisy bootloader. Still fast, with room for 480 KB. |
| **Huge** | Runs from the external flash, with room for almost 8 MB, but runs slower. |
| **Big + SDRAM**, **Huge + SDRAM** | Like Big and Huge, but the memory your patch allocates, such as tables and delay lines, goes in the 64 MB SDRAM. |
| **Custom Linker...** | Use your own linker script and the **App type** that goes with it. |

Every patch size except Small needs the Daisy bootloader. When you flash, plugdata checks whether it's on the board and installs it if it isn't.

To flash, connect the Daisy over USB and put it in bootloader mode. Hold the **BOOT** button, press and release **RESET**, then release BOOT.

Once the Daisy bootloader is installed, you can flash the larger patch sizes after pressing just RESET. The LED then pulses for about 2 seconds. That's usually too short, because plugdata compiles the patch first, so press BOOT while it pulses to keep the Daisy waiting. A Small patch overwrites the Daisy bootloader, so it always needs both buttons.

:::note[Error 74]
The flashing tool can print `Error 74` even after a successful transfer. You can ignore it if plugdata reports a successful export and adds the note `Error 74 is not fatal and may be ignored`. Otherwise, check the lines above the error in the log. For example, `No DFU capable USB device available` means the tool couldn't find your Daisy in bootloader mode.
:::

### DPF Audio Plugin

Builds an audio plugin for a digital audio workstation (DAW) with the [DISTRHO Plugin Framework](https://github.com/DISTRHO/DPF). Unlike a plugin [made with plugdata](building-plugins.md), it doesn't need plugdata to run.

![The compiler window, with the DPF Audio Plugin settings](../../../images/plugdata/compile-dpf.webp)

| Setting | What it does |
|---|---|
| **Maker Name** | Your name or company, as shown in your DAW. |
| **Project License** | The licence of your plugin, such as `GPL-3.0`. |
| **Export type** | **Binary** builds the plugin. For a binary, choose an export folder with no spaces in its path or the build can fail. **Source code** saves a project you can build yourself. |
| **Gui type** | **None** uses the DAW's own controls. **Generic (ImGui)** creates controls from your parameters. **Custom (NanoVG)** draws your patch's GUI objects, much like [plugin mode](building-plugins.md#plugin-mode). |
| **Use theme** | With a custom GUI, use the colours of your current plugdata theme. |
| **Plugin type** | **Effect** has no MIDI, **Instrument** receives MIDI. The audio inputs and outputs follow the `[adc~]` and `[dac~]` objects in your patch. **Custom** lets you turn MIDI input and output on yourself, with **Midi Input** and **Midi Output**. |
| **Plugin formats** | The formats to build (LV2, VST2, VST3, CLAP and JACK). JACK is a standalone app. |
| **Disable SIMD** | Leave this set to **Yes** (the default). SIMD processes several samples at once. With SIMD on, `[expr~]` and 19 of Cyclone's signal math objects, including `[tanh~]`, `[bitand~]` and `[cartopol~]`, can give wrong results without warning. |

**Generic (ImGui)** shows most parameters, including `trig`, as sliders. It uses a toggle for `bool` and a button for `@hv_event`.

With **Custom (NanoVG)**, put `@hv_param` or `@hv_event` in a control's [Receive symbol](#parameters-and-events) to show it in the plugin. For a read-only display, put the tag in the **Send symbol** instead. NanoVG skips `[popmenu]` even if it has a tag.

Your DAW can automate each [exposed input parameter](#parameters-and-events). Use `[notein]` and `[ctlin]` to receive MIDI, and `[midirealtimein]` to follow the DAW's transport. `[r __hv_dpf_bpm]` receives the tempo.

The plugin only works on the operating system and type of processor it was built on. To make a Windows plugin, compile it on Windows. A plugin built on a Mac with Apple Silicon doesn't load on an Intel Mac.

### OWL Platform

Builds a patch that the device's own firmware loads. Supported devices from Rebel Technology include the OWL Pedal, OWL Modular, Magus, Wizard and Alchemist.

| Setting | What it does |
|---|---|
| **Target board** | The hardware generation of your device (OWL1, OWL2 or OWL3). |
| **Export type** | **Source code** and **Binary** save to a folder, **Load** runs the patch on a connected device until it's turned off, **Store** saves it on the device. |
| **Store slot** | Where Store saves the patch on the device. |

On OWL, controls are assigned with `@raw` instead of `@hv_param`. For example, `[r freq @raw A 220 880 440]` receives parameter A, scaled from 220 to 880. Buttons and gates are named `B1` to `B11`, or `Push`. See [Heavy's OWL documentation](https://wasted-audio.github.io/hvcc/latest/generators/owl/) for details.

### Pd External

Turns your patch into an external, which is an object you can use in plugdata or Pd. It runs as compiled code, which can make a patch faster, and you can share it as a single object.

:::caution[Pd can crash when DSP starts]
The **Pd External** target has no **Disable SIMD** setting. On Apple Silicon, externals that use `[tanh~]` or `[bitand~]` can crash Pd 0.57 when DSP starts. To build without SIMD, choose **Source code** and run `make cflags=-DHV_SIMD_NONE` in the export folder.
:::

![The compiler window, with the Pd External settings](../../../images/plugdata/compile-pdexternal.webp)

| Setting | What it does |
|---|---|
| **Export type** | **Binary** builds the external, **Source code** saves a project you can build yourself. |
| **Copy to externals path** | Copies the external to the `Externals` folder in the [plugdata folder](getting-started.md#the-plugdata-folder), so you can use it straight away. |

The external is a signal object, so its name ends in `~`, and it only runs while DSP is on. It has one control inlet. To set `[r freq @hv_param]` in your patch, send it the message `freq 440`. To get messages out of the external, send them to `[s HV_TO_PD @hv_param]`.

Like other compiled externals, it works in the standalone app but not in plugdata's plugin. It only works on the operating system and type of processor it was built on.

### WebAssembly

Creates a JavaScript library, compiled to WebAssembly, and a web page that plays your patch with controls for its parameters. This target needs [Emscripten](https://emscripten.org/docs/getting_started/downloads.html), which isn't part of the toolchain. Install it, then set **EMSDK path** to its folder. Versions 3.1.42 to 3.1.47 don't work with Heavy.

The page only works from a web server, not when you open the file directly. If you have Python, run `python3 -m http.server` in the `js` folder of your export. Then open `http://localhost:8000` in your browser. Heavy's [examples](https://wasted-audio.github.io/hvcc-examples-js) show what you can make.

### MetaModule

Generates a plugin for the 4ms MetaModule. Exposed receives become the module's parameters, exposed sends become LEDs, and every audio input and output becomes a jack. Audio from -10 to 10 V arrives in your patch as -1 to 1.

You can set a **Panel Colour** and the information that the MetaModule shows about your plugin (brand, licence, version, description, email and homepage).

The result is a project, which you build with the [MetaModule plugin SDK](https://github.com/4ms/metamodule-plugin-sdk) into an `.mmplugin` file. Copy that to the MetaModule's SD card to load it. See [Heavy's MetaModule documentation](https://wasted-audio.github.io/hvcc/latest/generators/metamodule/).

### FMOD, Unity and Wwise

These targets generate source code for a plugin for a game audio engine, which you build yourself. FMOD and Unity exports build with CMake, and Wwise exports with Audiokinetic's build tools. FMOD and Wwise also need the engine's SDK. Exposed parameters become plugin parameters that the game can control. Heavy's documentation explains how to build them for [FMOD](https://wasted-audio.github.io/hvcc/latest/generators/fmod/), [Unity](https://wasted-audio.github.io/hvcc/latest/generators/unity/) and [Wwise](https://wasted-audio.github.io/hvcc/latest/generators/wwise/).

## Licences

The Heavy compiler is licensed under GPLv3. The support code included in each export uses the ISC licence.

**Project Copyright** sets the copyright notice in the files generated from your patch. Always fill it in if you share what you export. If you leave it empty, Heavy adds an old licence notice from Enzien Audio, which requires you to credit Heavy in your product.

Before sharing an export, check [which libraries and licences your target uses](https://wasted-audio.github.io/hvcc/latest/getting-started/#licensing). For example, Heavy builds OWL patches with the GPL-licensed [OwlProgram](https://github.com/Wasted-Audio/OwlProgram/blob/d6e84b382685b18c49c88a7d67e387d839d19b37/LICENSE). FMOD, Unity and Wwise have their own licensing terms.

## Differences from Pd

A patch can behave differently in Heavy than in plugdata. Heavy doesn't warn you about these differences, so check them first if your export sounds wrong:

- `[delay]`, `[metro]` and `[timer]` ignore tempo and unit settings, so `[metro 1 120 permin]` bangs every millisecond. A `tempo` message in the left inlet still starts `[delay]`, starts or restarts `[metro]` or resets the start time of `[timer]`.
- Heavy ignores the numbers in `[list append 1 2]`. Use `[loadbang]` to send the message `1 2` to the right inlet of `[list append]` instead.
- Heavy can reduce a multichannel signal to a single channel. For example, `[sig~ 1 2]` outputs only the value 1.
- A message box that starts with `;` sends nothing. Put something before it, such as `_; volume 1` instead of `; volume 1`.
- Arrays ignore `resize`, `sinesum` and `const` messages.
- A bang in the left inlet of `[+]`, `[*]` and other math objects does nothing. Store the number in `[f]` and bang that instead.
- Some signal objects, such as `[tanh~]`, ignore numbers in their left inlet. Convert the numbers with `[sig~]`.
- `[snapshot~]` outputs its value 1 to 8 samples after the bang. Other messages triggered immediately by the same bang arrive first.

These only give a warning in the compiler's log:

- `[block~]` is ignored.
- `[unpack]` ignores starting values, so `[unpack 0 0]` works like `[unpack f f]`.
- The right inlet of `[select]` and `[route]` does nothing, so you can't change their arguments.

These stop the export with an error:

- numbers that go into `[dac~]` or `[expr~]`. Convert them with `[sig~]`.
- a symbol in the first inlet of `[pack]`, as in `[pack s f]`
- `list` or `pointer` in `[trigger]`
- a message that joins `$1` to other text, such as `foo-$1`
- symbols in `[expr]` and `[expr~]`, and functions like `mtof()` in `[expr~]`
- array names with spaces
- objects Heavy doesn't recognise, such as `[snake~]`

The following errors only show up when the C++ compiler runs. **Verify** catches them only for WebAssembly, where it runs the full build.

- functions like `mtof()`, `sum()` and `size()` in `[expr]`
- `[list fromsymbol]`, `[list tosymbol]` and `[list]` with values but no operation, such as `[list 1 2]`

Heavy uses 32-bit floats for audio on every target. Some filters can become unstable at very low or very high cutoff frequencies.

For more examples of how Pd objects behave differently after export, see [Heavy's known limitations](https://wasted-audio.github.io/hvcc/latest/getting-started/patching/#known-limitations).

Heavy is optimised for signal processing. Its documentation advises keeping as much of your patch as you can in the signal domain, with control logic only at the start or end of the chain. Make the order of messages explicit with `[trigger]`.

## Troubleshooting

- **The export fails.** Click the red cross in the Heavy toolbar to read the compiler's log. The compiler window shows the log during the export and keeps it open until you click **Continue**. Heavy's own errors usually name the object that caused the problem. Errors from the C++ compiler don't, but they're often caused by [`[expr]` or `[list]`](#differences-from-pd).
- **Flashing a Daisy fails.** Check that the Daisy is in bootloader mode and connected with a USB cable that carries data, not just power. On Windows, the Daisy needs the WinUSB driver. The toolchain installer sets it up, but that doesn't always work. To install it by hand, put the Daisy in bootloader mode and open [Zadig](https://zadig.akeo.ie/). Select **DFU in FS Mode** in the device list (turn on **Options > List All Devices** if it isn't there), choose **WinUSB** as the driver and click **Install Driver** or **Replace Driver**.
- **The patch behaves differently.** See [Differences from Pd](#differences-from-pd).

For help, ask on the [plugdata Discord](https://discord.gg/eT2RxdF9Nq), or report problems with Heavy on its [issue tracker](https://github.com/Wasted-Audio/hvcc/issues).
