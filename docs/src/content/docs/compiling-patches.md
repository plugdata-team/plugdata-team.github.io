---
title: "Compiling patches"
---

Normally your patch runs inside plugdata. With the **Heavy** compiler, you can turn it into something that runs on its own: a plugin, firmware for a hardware device, a web page, or C++ code for your own project.

[Heavy](https://wasted-audio.github.io/hvcc/latest/getting-started/) (also called hvcc) is maintained by [Wasted Audio](https://wasted.audio/). It reads a Pd patch and generates optimised C/C++ code from it, which doesn't depend on Pd or plugdata at all. plugdata then builds that code for the target you choose. Because Heavy generates new code instead of running Pd, it supports only a subset of Pd's objects; see [Writing patches for Heavy](#writing-patches-for-heavy).

## Export targets

| Target | What you get |
|---|---|
| **C++ Code** | C/C++ source code to use in your own projects |
| **Electro-Smith Daisy** | Firmware for [Daisy](https://electro-smith.com/daisy) boards, flashed straight to the device if you like |
| **DPF Audio Plugin** | An audio plugin in LV2, VST2, VST3 or CLAP format, or a standalone JACK app |
| **OWL Platform** | Firmware for [OWL](https://www.openwarelab.org/) devices from Rebel Technology |
| **Pd External** | A Pd object that runs your patch as compiled code |
| **WebAssembly** | A JavaScript library and web page that play your patch in a browser |
| **MetaModule** | A plugin project for the [4ms MetaModule](https://metamodule.info/) Eurorack module |
| **FMOD Plugin** | A plugin for the [FMOD](https://www.fmod.com/) game audio engine |
| **Unity Plugin** | A plugin for the [Unity](https://unity.com/) game engine |
| **Wwise Plugin** | A plugin for the [Wwise](https://www.audiokinetic.com/) game audio engine |

## Installing the toolchain

Compiling needs the **Heavy toolchain**: the Heavy compiler, plus the compilers and libraries to build plugins and firmware (Arm GCC, DPF, libDaisy, OwlProgram and dfu-util). It's a separate download, because it's large: about 430 MB on macOS, 760 MB on Linux and 1.2 GB on Windows.

To install it, turn on [compiled mode](#compiled-mode) and click **Install Heavy toolchain** in the [Heavy toolbar](#the-heavy-toolbar), or open the [compiler window](#the-compiler-window). plugdata checks once per session whether a newer toolchain is available for your version of plugdata, and offers to update it.

The toolchain is available for:

- **macOS**. Building native plugins also needs Apple's Command Line Tools: plugdata asks to install them if you don't have them.
- **Windows** (x64). The installer also sets up the USB driver to flash Daisy boards, which asks for administrator rights.
- **Linux** (x64). The installer adds a udev rule so you can flash Daisy boards without root, which asks for your password.

Compiling isn't available on iOS, or on Linux on ARM.

## Compiled mode

Turn on **Compiled mode** from the :icon-menu: main menu, under **Compiler**. It helps you build patches that Heavy can compile:

- objects that Heavy doesn't support get an orange outline, and a warning in the console
- the [add object menu](interface.md#adding-objects) and autocompletion only offer supported objects
- the [Heavy toolbar](#the-heavy-toolbar) appears in the middle of the toolbar

![The Compiler submenu of the main menu](../../../images/screenshots/compiler-menu.webp)

<sub>Compiled mode and Compile... in the main menu</sub>

![An unsupported object in compiled mode](../../../images/screenshots/unsupported-object.webp)

<sub>An unsupported object in compiled mode</sub>

![The console warning for an unsupported object](../../../images/screenshots/unsupported-object-warning.webp)

<sub>The console warning for an unsupported object</sub>

Compiled mode only checks object names. A patch without warnings can still fail to compile, for example when it uses an object in a way that Heavy doesn't support. Use [Verify](#the-heavy-toolbar) to be sure.

## The Heavy toolbar

In compiled mode, the toolbar has a widget for exporting your patch without leaving the canvas. If the window is too narrow to fit it, it's hidden.

![The Heavy toolbar, with its export settings open](../../../images/screenshots/heavy-toolbar.webp)

Until the toolchain is installed, the widget is a single **Install Heavy toolchain** button, which shows the download progress along its bottom edge. Once it's installed, the widget has three parts:

- the **run button** (▶) exports your patch. **Hold** it to choose a different export type for one run, such as Source code instead of Binary, without changing your settings. The same menu has **Verify**, which only checks whether your patch compiles, without creating any files.
- the **target**, the name in the middle: click it to choose what to export to
- the **settings arrow** opens the settings of the current target, which are the same as in the [compiler window](#the-compiler-window)

While an export runs, the run button turns into a spinner and the target shows the step it's on: generating code, compiling or flashing. Click the spinner to see the output of the compiler. To stop the export, hover over the step and click **Cancel export**.

When the export is done, a green check or a red cross appears to the right, and the console says whether the export succeeded. Click the check or cross to see the output again: when an export fails, the reason is near the end.

When you export to a folder, plugdata asks where to save. Flashing a Daisy or OWL goes straight to the device instead.

## The compiler window

**Compile...** in the :icon-menu: main menu, under **Compiler**, opens the compiler window (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>). It has the same targets and settings as the Heavy toolbar, with the targets listed on the left. Click **Export** (or **Flash**) at the bottom right to start.

![The compiler window](../../../images/screenshots/compile-cpp.webp)

The settings are shared between the window and the toolbar, and plugdata remembers them for next time.

### General settings

Every target has these settings:

- **Patch to export**: the patch in the current tab, or another patch file. plugdata exports the patch as it's saved on disk, so save your changes first: it warns you when there are unsaved changes.
- **Project Name** (optional): the name of the plugin, external or firmware. Only letters, numbers and underscores are allowed. If you leave it empty, plugdata uses the name of the patch file, with dashes and spaces replaced by underscores.
- **Project Copyright** (optional): a copyright notice to put in the generated source files.

Heavy looks for abstractions in the patch's own folder and in plugdata's [search paths](settings.md), so abstractions you use in your patch are compiled into it.

### C++ Code

Generates C/C++ source code, without building it. Use this to embed your patch in your own software, or on a platform that Heavy has no target for. The code has no dependencies; Heavy's documentation explains [how to use it](https://wasted-audio.github.io/hvcc/latest/reference/c/).

### Electro-Smith Daisy

![Daisy options](../../../images/screenshots/compile-daisy.webp)

Turns your patch into firmware for a Daisy board, and can flash it onto the board for you.

| Setting | What it does |
|---|---|
| **Target board** | The board you're using. plugdata knows the official boards (Pod, Petal, Patch, Patch.Init(), Field and the Desktop, Eurorack and Pedal devkits) and some community boards (Versio, Terrarium, Hothouse and Simple Touch). For anything else, choose **Custom JSON...** and pick a [board file](https://wasted-audio.github.io/hvcc/latest/generators/daisy_json/) that describes your hardware. |
| **Export type** | **Source code** saves a project you can build yourself, **Binary** saves the compiled firmware, **Flash** compiles the firmware and uploads it to a connected Daisy. **Flash Bootloader** only installs the Daisy bootloader. |
| **USB MIDI** | Receive and send MIDI over the Daisy's USB port. Boards with a MIDI jack always use it for MIDI. |
| **Debug printing** | Sends the output of `[print]` to the USB serial port. This turns off USB MIDI, and makes the firmware larger. |
| **Blocksize** | The number of samples processed at once, up to 256. Smaller blocks mean less latency, but more CPU use. |
| **Samplerate** | The sample rate of the audio codec. |
| **Patch size** | Where the program is stored. See below. |

The Daisy's internal flash memory has room for only 128 KB of program. If your patch doesn't fit, choose a larger **patch size**:

| Patch size | Where the program goes |
|---|---|
| **Small** | The internal flash. The fastest option, but limited to 128 KB. |
| **Big** | The SRAM, loaded from the external flash by the Daisy bootloader. Still fast, with room for 480 KB. |
| **Huge** | Runs from the external flash, with room for almost 8 MB, but runs slower. |
| **Big + SDRAM**, **Huge + SDRAM** | Like Big and Huge, but the memory your patch allocates, such as tables and delay lines, goes in the 64 MB SDRAM. |
| **Custom Linker...** | Use your own linker script, and choose the **App type** that goes with it. |

Every patch size except Small needs the Daisy bootloader. When you flash, plugdata checks whether it's on the board, and installs it if it isn't.

To flash, connect the Daisy over USB and put it in bootloader mode: hold the **BOOT** button, press and release **RESET**, then release BOOT. With the Daisy bootloader installed, pressing RESET is enough: the LED pulses for a few seconds, during which you can flash.

:::note[Error 74]
If the output ends with `Error 74`, the firmware was still flashed successfully: you can ignore it. plugdata adds a note saying so.
:::

### DPF Audio Plugin

![Plugin options](../../../images/screenshots/compile-dpf.webp)

Builds an audio plugin for a digital audio workstation (DAW) with the [DISTRHO Plugin Framework](https://github.com/DISTRHO/DPF). Unlike a plugin [made with plugdata](building-plugins.md), it doesn't need plugdata to run.

| Setting | What it does |
|---|---|
| **Maker Name** | Your name or company, as shown in your DAW. |
| **Project License** | The license of your plugin, such as `GPL-3.0`. |
| **Export type** | **Binary** builds the plugin, **Source code** saves a project you can build yourself. |
| **Gui type** | **None** has no interface of its own: your DAW shows its generic controls. **Generic (ImGui)** shows a slider for every parameter. **Custom (NanoVG)** draws your patch's GUI objects, much like [plugin mode](building-plugins.md#plugin-mode). |
| **Use theme** | With a custom GUI, use the colours of your current plugdata theme. |
| **Plugin type** | **Effect** has audio inputs and outputs, **Instrument** also receives MIDI. **Custom** lets you turn MIDI input and output on yourself, with **Midi Input** and **Midi Output**. |
| **Plugin formats** | The formats to build: LV2, VST2, VST3, CLAP and JACK, which is a standalone app. |
| **Disable SIMD** | Turns off the use of SIMD instructions, for CPUs that don't support them. |

Each [exposed parameter](#parameters-and-events) becomes a plugin parameter that your DAW can automate. Use `[notein]` and `[ctlin]` to receive MIDI, and `[midirealtimein]` to follow the DAW's transport. `[r __hv_dpf_bpm]` receives the tempo.

The plugin is built for the platform you're on: to make a Windows plugin, compile it on Windows.

### OWL Platform

Firmware for the OWL devices from Rebel Technology, such as the OWL Pedal, OWL Modular, Magus, Wizard and Alchemist.

| Setting | What it does |
|---|---|
| **Target board** | OWL1, OWL2 or OWL3: the hardware generation of your device. |
| **Export type** | **Source code** and **Binary** save to a folder, **Load** runs the patch on a connected device until it's turned off, **Store** saves it on the device. |
| **Store slot** | Where Store saves the patch on the device. |

On OWL, controls are assigned with `@raw` instead of `@hv_param`: `[r freq @raw A 220 880 440]` receives parameter A, scaled from 220 to 880. Buttons and gates are named `B1` to `B11`, or `Push`. See [Heavy's OWL documentation](https://wasted-audio.github.io/hvcc/latest/generators/owl/) for details.

### Pd External

![Pd external options](../../../images/screenshots/compile-pdexternal.webp)

Turns your patch into an external: an object you can use in plugdata or Pd, which runs as compiled code. This makes a patch faster, and lets you share it as a single object.

| Setting | What it does |
|---|---|
| **Export type** | **Binary** builds the external, **Source code** saves a project you can build yourself. |
| **Copy to externals path** | Copies the external to the `Externals` folder in the [plugdata folder](getting-started.md#the-plugdata-folder), so you can use it straight away. |

The external is a signal object, so its name ends in `~`, and it only runs while DSP is on. It has one control inlet: to set `[r freq @hv_param]` in your patch, send it the message `freq 440`. To get messages out of the external, send them to `[s HV_TO_PD @hv_param]`.

Like all externals, it works in the standalone app but not in plugdata's plugin.

### WebAssembly

Creates a JavaScript library, compiled to WebAssembly, and a web page that plays your patch with controls for its parameters. This target needs [Emscripten](https://emscripten.org/docs/getting_started/downloads.html), which isn't part of the toolchain: install it, then set **EMSDK path** to its folder.

Browsers don't load WebAssembly from a file on your disk, so open the page from a web server. Heavy's [examples](https://wasted-audio.github.io/hvcc-examples-js) show what you can make.

### MetaModule

Generates a plugin for the 4ms MetaModule. Exposed receives become knobs, exposed sends become LEDs, and every audio input and output becomes a jack. Audio from -10 to 10 V arrives in your patch as -1 to 1.

You can set a **Panel Colour**, and the information that the MetaModule shows about your plugin: brand, license, version, description, email and homepage.

The result is a project, which you build with the [MetaModule plugin SDK](https://github.com/4ms/metamodule-plugin-sdk) into an `.mmplugin` file. Copy that to the MetaModule's SD card to load it. See [Heavy's MetaModule documentation](https://wasted-audio.github.io/hvcc/latest/generators/metamodule/).

### FMOD, Unity and Wwise

These targets generate source code for a plugin for a game audio engine, which you build with that engine's tools. Exposed parameters become plugin parameters that the game can control. Heavy's documentation explains how to build them for [FMOD](https://wasted-audio.github.io/hvcc/latest/generators/fmod/), [Unity](https://wasted-audio.github.io/hvcc/latest/generators/unity/) and [Wwise](https://wasted-audio.github.io/hvcc/latest/generators/wwise/).

## Writing patches for Heavy

### Supported objects

Heavy supports most of Pd's basic objects for math, timing, messages, arrays, MIDI and signal processing. It also supports some objects from other libraries:

- the `hv.` abstractions that come with Heavy, such as `[hv.reverb~]`, `[hv.compressor~]` and `[hv.lfo]`
- Cyclone's signal math, such as `[tanh~]`, `[==~]` and `[cartopol~]`
- a few ELSE objects and abstractions, such as `[knob]`, `[above]` and `[avg]`
- Pd's `[rev1~]`, `[rev2~]`, `[rev3~]`, `[hilbert~]` and `[complex-mod~]` abstractions

Abstractions you make yourself work too, as long as they only use supported objects. With [compiled mode](#compiled-mode) on, the add object menu and autocompletion show exactly what you can use. The full list is in [Heavy's documentation](https://wasted-audio.github.io/hvcc/latest/reference/objects/supported/).

Unsupported are, among others, objects for files, the network, and data structures, and most externals.

### Audio input and output

Use `[adc~]` and `[dac~]` for audio. The arguments set the number of channels: `[dac~ 1 2 3]` has three outputs. The main patch can't have `[inlet~]` or `[outlet~]`.

### Parameters and events

To control your compiled patch from the outside, add `@hv_param` to a `[receive]`:

```
[r cutoff @hv_param 20 20000 1000]
```

This creates a parameter called **cutoff**, ranging from 20 to 20000, that starts at 1000. Depending on the target, this becomes a plugin parameter, a knob on a Daisy, or a slider on a web page. If more than one receive has the same name, they must all have the same range.

You can add a type after the range. `float` is the default; `int` and `bool` make whole numbers and switches. DPF plugins also understand `dB`, `Hz`, `log` and `log_hz`, which tell the DAW how to show the value: `[r gain @hv_param -60 6 0 dB]`.

`@hv_param` on a `[send]` makes an **output parameter**, which sends values out of the patch, for example to drive a meter or an LED.

`@hv_event` makes a receive that responds to a bang, which becomes a button in DPF plugins, Unity and the web page: `[r trigger @hv_event]`.

GUI objects with a receive name work too. Set the receive name to `cutoff @hv_param 20 20000 1000` in the [inspector](sidebar.md#inspector), and the slider or knob becomes the parameter.

To use an array from outside the patch, add `@hv_table` to its name: `[table samples 1000 @hv_table]`.

### Differences from Pd

A patch can behave differently in Heavy than in plugdata. The most common differences are:

- Many signal objects don't accept numbers in their left inlet. Use `[sig~]`: `[osc~]` needs `[sig~ 440]` before it, instead of a number box.
- `[block~]` is ignored, and `[snapshot~]` outputs its value one audio block later than in Pd.
- `[delay]`, `[metro]` and `[timer]` don't accept tempo messages or units.
- `[pack]` doesn't take a symbol in its first inlet, and `[unpack]` only takes `f` and `s` as arguments: use `[unpack f f]`, not `[unpack 0 0]`.
- `[trigger]` doesn't support `list` or `pointer`, and `[list]` only accepts an operation as argument.
- `[select]` and `[route]` can't change their arguments with their right inlet.
- `[expr]` and `[expr~]` don't support symbols, or functions like `sum()`, `size()` and `mtof()`.
- A message box can't start with `;`: put something before it, such as `_; volume 1` instead of `; volume 1`.
- Array names can't contain spaces, and arrays can't be resized or filled with `sinesum` or `const` messages.
- Multichannel signals aren't supported.

Heavy is optimised for signal processing. Its documentation advises keeping as much of your patch as you can in the signal domain, with control logic only at the start or end of the chain. Make the order of messages explicit with `[trigger]`. On 32-bit hardware like Daisy and OWL, filters can become unstable at very low or high frequencies.

[Heavy's documentation](https://wasted-audio.github.io/hvcc/latest/getting-started/patching/#known-limitations) has the complete list.

### Licenses

Heavy's license lets you use the code it generates in your own projects. The support code that every export includes has the permissive ISC license, and **Project Copyright** sets the copyright notice in the files generated from your patch. Some targets use libraries with their own license, which applies to what you distribute: for example, OWL firmware includes the GPL-licensed OwlProgram, and FMOD, Unity and Wwise need a license from their makers. Heavy's documentation [lists them](https://wasted-audio.github.io/hvcc/latest/getting-started/#licensing).

## Troubleshooting

- **The export fails.** Click the red cross in the Heavy toolbar, or look at the console, to see the output of the compiler. Heavy's errors name the object that caused the problem.
- **The output folder.** Make sure the path you export to doesn't contain spaces.
- **Flashing a Daisy fails.** Check that the Daisy is in bootloader mode and connected with a USB cable that carries data, not just power. On Windows, the USB driver must be installed: reinstall the toolchain if needed.
- **The patch behaves differently.** See [Differences from Pd](#differences-from-pd).

For help, ask on the [plugdata Discord](https://discord.gg/eT2RxdF9Nq), or report problems with Heavy on its [issue tracker](https://github.com/Wasted-Audio/hvcc/issues).
