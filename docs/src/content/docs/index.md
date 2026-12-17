---
title: "Introduction"
---

Welcome to the **plugdata** documentation.

**plugdata** is a visual programming environment for audio, built on Miller Puckette's [Pure Data](https://puredata.info) (Pd). You build instruments, effects and generative systems by connecting objects on a canvas, and hear the result as you patch. It runs as a standalone app, and as an audio plugin (VST3, AU, LV2 and CLAP) inside your digital audio workstation (DAW).

To play instruments and effects that others made, you don't need to learn patching: see [Using patches](using-patches.md).

![The plugdata window, with a synth patch and the console](../../../images/screenshots/overview.webp)

plugdata is fully compatible with the standard Pd distribution ("vanilla"), so existing patches open as-is, and anything you learn here carries over to Pd and the other way around. On top of that, it adds:

- **A modern interface**: tabs, split views, an object browser, themes and more
- **A larger object library**: the [ELSE](https://github.com/porres/pd-else) and [cyclone](https://github.com/porres/pd-cyclone) collections come included, so there's nothing extra to install
- **Scripting in Lua**: write your own objects in Lua, with the included pd-lua. See [Writing objects in Lua](lua.md).
- **DAW integration**: automatable parameters, tempo and transport sync, and MIDI in and out
- **Compilation**: turn patches into C++ code, audio plugins, Pd externals, web pages, or firmware for hardware like the Electro-Smith Daisy, using the Heavy compiler (hvcc). See [Compiling patches](compiling-patches.md).

plugdata runs on Windows, macOS, Linux, Raspberry Pi and iOS.

## Where to start

- To install plugdata and set up audio, read [Getting started](getting-started.md). Then work through the [tutorial](tutorial.md).
- [The interface](interface.md) describes every part of the window.
- If you know Pd, skim [Basic principles](basic-principles.md) for how plugdata's interface works (including Pd and Max shortcut modes), and use the [object reference](reference.md) to explore the extra objects.
- If something doesn't work, check the [FAQ](faq.md) and [Troubleshooting](troubleshooting.md).

## Getting help and contributing

plugdata is in active development, so you may run into bugs. Please report them on [GitHub](https://github.com/plugdata-team/plugdata/issues). For questions, or to share what you've made, join our [Discord server](https://discord.gg/eT2RxdF9Nq).

This documentation is a work in progress too, and contributions are very welcome. Its source is [on GitHub](https://github.com/plugdata-team/plugdata-team.github.io/tree/main/docs/src/content/docs). If you'd like to help but don't know where to start, [e-mail Timothy](mailto:timschoen123@gmail.com) or ask on Discord.

## Goals and values

- **Patching in every DAW**: plugdata should work as a plugin in as many hosts as possible.
- **A modern user experience**: approachable for newcomers, and fast for experienced patchers.
- **Cross-platform**: the same experience on every supported system.
- **Vanilla compatibility**: patches and skills move freely between plugdata and Pd.
- **Free and open source**: plugdata is, and will remain, free and open source.
- **Be nice**: we want a welcoming community for everyone, and don't tolerate discrimination of any kind, including sexism, racism, homophobia and transphobia.

## Other documentation

<div class="link-cards not-content">
  <a href="https://puredata.info/docs">
    <svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>
    <strong>Pure Data documentation</strong>
    <span>Most Pure Data documentation applies to plugdata too</span>
  </a>
  <a href="https://msp.ucsd.edu/techniques/latest/book.pdf">
    <svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>
    <strong>Theory and Techniques of Electronic Music</strong>
    <span>An excellent source of information by Miller Puckette, the original creator of Pure Data</span>
  </a>
  <a href="https://wasted-audio.github.io/hvcc/">
    <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/></svg>
    <strong>Heavy documentation</strong>
    <span>Compile patches to portable C++ for embedded targets, exported plugins and game engines</span>
  </a>
  <a href="https://agraef.github.io/pd-lua/tutorial/pd-lua-intro.html">
    <svg viewBox="0 0 24 24"><path d="M4 17l6-6-6-6"/><path d="M12 19h8"/></svg>
    <strong>Lua / pdlua</strong>
    <span>Extend plugdata with scripted objects in Lua</span>
  </a>
  <a href="https://youtube.com/playlist?list=PLZYD2Edyty0BfJ1RAH2heamjJGVj0TEau">
    <svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
    <strong>Video tutorials</strong>
    <span>Sound Codex’ series on plugdata, from core concepts to making music and DAW integration</span>
  </a>
</div>
