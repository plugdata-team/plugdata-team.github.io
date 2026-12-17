---
title: "FAQ"
---

## Can I open my Pure Data patches in plugdata?

Yes. plugdata runs Pure Data (currently version 0.57) under the hood, and opens and saves regular `.pd` files. If a patch uses externals that plugdata doesn't include, install them with **Find externals** in the main menu (see [Find externals](interface.md#find-externals)).

The other way around works too, as long as Pd has the same objects available: install ELSE and cyclone in Pd if your patch uses them. The objects plugdata adds for use in a digital audio workstation (DAW), such as `[param]` and `[playhead]`, only exist in plugdata. See [The included libraries](how-to-continue.md#the-included-libraries).

## Can I use externals in plugdata?

plugdata comes with the ELSE, cyclone, heavylib and pdlua libraries built in. You can install other externals with **Find externals**, but externals with compiled code only load in plugdata's standalone app on the desktop, not inside a DAW or on iOS. Find externals is also in the iOS menu, but compiled externals installed there won't load. Libraries made only of abstractions work everywhere.

## I know Max. How does plugdata compare?

Pure Data and Max share their origins (both started with Miller Puckette), so the basics are the same: objects, inlets and outlets, hot and cold inlets, message boxes, and signal objects ending in `~`. Miller explains the differences in [Pd vs. MAX](https://msp.ucsd.edu/Pd_documentation/2.theory.of.operation.htm#s2.11) in the Pd manual. Some differences that matter most in practice:

- In Pd, the position of objects never affects the order of messages. Use `[trigger]` whenever the order matters (see [Message order](math-and-timing.md#message-order)).
- A subpatch is `[pd name]` instead of `[p name]`, and graph-on-parent does the job of `[bpatcher]`. See [Subpatches and abstractions](subpatches.md).
- The included [cyclone](how-to-continue.md#the-included-libraries) library has Pd versions of many Max objects, such as `[coll]`, `[zl]` and `[counter]`.
- You can switch to Max-style shortcuts for placing objects (see [Pd or Max shortcuts](basic-principles.md#pd-or-max-shortcuts)).
- plugdata can't open Max patches (`.maxpat`). You'll have to rebuild them.
- [Compiling patches](compiling-patches.md) with Heavy is the closest equivalent to exporting with RNBO.

## What can I use in compiled mode?

A subset of Pd's own objects, plus the `hv.` abstractions and a few objects from cyclone and ELSE. See [Writing patches for Heavy](compiling-patches.md#writing-patches-for-heavy).

## What are the differences on iOS?

The iOS app is mostly the same as plugdata on the desktop, with a few exceptions:

- Compiling patches isn't available.
- The Gem library, for graphics and video, isn't available.
- Externals with compiled code can't be loaded.
- Patches are stored in the `Patches` folder of plugdata, in the Files app (see [Installing patches](using-patches.md#installing-patches)).
- Patches in plugin mode are always scaled to fit the screen.
- Discover only shows free patches.

plugdata and plugdata-fx are also available as AUv3 plugins, so you can use them in iOS apps that host plugins.

## plugdata doesn't show up in my DAW

See [plugdata is missing in the DAW](troubleshooting.md#plugdata-is-missing-in-the-daw).

## plugdata doesn't respond to keyboard input in my DAW

See [Keyboard input in DAW not working](troubleshooting.md#keyboard-input-in-daw-not-working).
