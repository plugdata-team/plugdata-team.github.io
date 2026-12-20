---
title: "Introduction"
---

**plugdata** is a visual programming environment for audio, built on Miller Puckette's [Pure Data](https://puredata.info) (Pd). It's a complete programming language, in which you connect objects on a canvas instead of writing code, and hear the result while you work. Musicians and sound designers use it to build their own instruments, effects and generative music. It runs as a standalone app, and as an audio plugin (VST3, AU, LV2 and CLAP) inside your digital audio workstation (DAW).

![The plugdata window, with a synth patch and the console](../../../images/plugdata/overview.webp)

plugdata is largely compatible with the standard Pd distribution ("vanilla"): most existing patches open as they are, and what you learn here carries over to Pd and the other way around. The FAQ lists [the differences](faq.md#how-does-plugdata-differ-from-pure-data). On top of that, it adds:

- **A modern interface**: tabs, split views, an object browser and themes
- **A larger object library**: the [ELSE](https://github.com/porres/pd-else) and [cyclone](https://github.com/porres/pd-cyclone) collections come included
- **Scripting in Lua**: write your own objects in Lua, with the included pd-lua. See [Writing objects in Lua](lua.md).
- **DAW integration**: automatable parameters, tempo and transport sync, and MIDI in and out
- **Compilation**: turn patches into C++ code, audio plugins, Pd externals, web pages, or firmware for hardware like the Electro-Smith Daisy, using the Heavy compiler (hvcc). See [Compiling patches](compiling-patches.md).

plugdata runs on Windows, macOS, Linux (including the Raspberry Pi) and iOS.

This documentation describes plugdata 0.9.4. The [release notes](https://github.com/plugdata-team/plugdata/releases) list what's new in each version.

## Where to start

- To play instruments and effects that others made, you don't need to learn patching: see [Using patches](using-patches.md).
- To learn patching, start with [Installation](getting-started.md) and [Audio setup](audio-setup.md). Then read [Basic principles](basic-principles.md) and work through the [tutorial](tutorial.md).
- If you know Pd or Max, start with [The interface](interface.md) and choose your [keyboard shortcuts](basic-principles.md#keyboard-shortcuts). The FAQ has a [comparison for Max users](faq.md#i-know-max-how-does-plugdata-compare).
- Look up an object in the [object reference](reference.md) or an unfamiliar term in the [glossary](glossary.md).
- If something doesn't work, check the [console](sidebar.md#console) for errors and see [Troubleshooting](troubleshooting.md).
- For books, videos and other ways to learn, see [Resources](resources.md).

## Getting help and contributing

Ask questions or share your patches on [Discord](https://discord.gg/eT2RxdF9Nq). Please report bugs on [GitHub](https://github.com/plugdata-team/plugdata/issues).

You can help improve these guides [on GitHub](https://github.com/plugdata-team/plugdata-team.github.io/tree/main/docs/src/content/docs). If you're unsure where to start, [e-mail Timothy](mailto:timschoen123@gmail.com) or ask on Discord.

Everyone is welcome in the plugdata community. We don't tolerate discrimination of any kind, including sexism, racism, homophobia and transphobia.
