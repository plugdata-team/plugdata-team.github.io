# Introduction

Welcome to the **plugdata** documentation.

**plugdata** is a visual programming environment for audio, built on Miller Puckette's [Pure Data](https://puredata.info) (Pd). You build instruments, effects and generative systems by connecting objects on a canvas, and hear the result as you patch. It runs as a standalone app, and as an audio plugin (VST3, AU, LV2 and CLAP) inside your digital audio workstation (DAW).

To play instruments and effects that others made, you don't need to learn patching: see [Using patches](UsingPatches.md).

![The plugdata window, with a synth patch and the console](images/screenshots/overview.png)

plugdata is fully compatible with the standard Pd distribution ("vanilla"), so existing patches open as-is, and anything you learn here carries over to Pd and the other way around. On top of that, it adds:

- **A modern interface**: tabs, split views, an object browser, themes and more
- **A larger object library**: the [ELSE](https://github.com/porres/pd-else) and [cyclone](https://github.com/porres/pd-cyclone) collections come included, so there's nothing extra to install
- **Scripting in Lua**: write your own objects in Lua, with the included pd-lua. See [Writing objects in Lua](Lua.md).
- **DAW integration**: automatable parameters, tempo and transport sync, and MIDI in and out
- **Compilation**: turn patches into C++ code, audio plugins, Pd externals, web pages, or firmware for hardware like the Electro-Smith Daisy, using the Heavy compiler (hvcc). See [Compiling patches](CompilingPatches.md).

plugdata runs on Windows, macOS, Linux, Raspberry Pi and iOS.

## Where to start

- To install plugdata and set up audio, read [Getting started](GettingStarted.md). Then work through the [tutorial](Tutorial.md).
- [The interface](Interface.md) describes every part of the window.
- If you know Pd, skim [Basic principles](BasicPrinciples.md) for how plugdata's interface works (including Pd and Max shortcut modes), and use the [object reference](https://plugdata.org/reference.html) to explore the extra objects.
- If something doesn't work, check the [FAQ](FAQ.md) and [Troubleshooting](Troubleshooting.md).

## Getting help and contributing

plugdata is in active development, so you may run into bugs. Please report them on [GitHub](https://github.com/plugdata-team/plugdata/issues). For questions, or to share what you've made, join our [Discord server](https://discord.gg/eT2RxdF9Nq).

This documentation is a work in progress too, and contributions are very welcome. Its source is [on GitHub](https://github.com/plugdata-team/plugdata-team.github.io/tree/main/docs). If you'd like to help but don't know where to start, [e-mail Timothy](mailto:timschoen123@gmail.com) or ask on Discord.

## Goals and values

- **Patching in every DAW**: plugdata should work as a plugin in as many hosts as possible.
- **A modern user experience**: approachable for newcomers, and fast for experienced patchers.
- **Cross-platform**: the same experience on every supported system.
- **Vanilla compatibility**: patches and skills move freely between plugdata and Pd.
- **Free and open source**: plugdata is, and will remain, free and open source.
- **Be nice**: we want a welcoming community for everyone, and don't tolerate discrimination of any kind, including sexism, racism, homophobia and transphobia.
