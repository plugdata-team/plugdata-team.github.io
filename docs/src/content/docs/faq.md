---
title: "FAQ"
---

## Is plugdata free?

Yes, on every system, including iOS. It's also open source: plugdata's own code has the GPL-3.0 licence, and the app you download is distributed under the AGPL-3.0, the licence of the JUCE framework it's built with. The included libraries have their own licences. The README has [the details](https://github.com/plugdata-team/plugdata#licensing).

If you'd like to support its development, you can do so through [GitHub Sponsors](https://github.com/sponsors/timothyschoen).

## Can I open my Pure Data patches in plugdata?

Yes. plugdata is built on Pure Data (currently version 0.57), and opens and saves regular `.pd` files. If a patch uses externals that plugdata doesn't include, install them with **Find externals** in the main menu (see [Find externals](interface.md#find-externals)).

The other way around works too, as long as Pd has the same objects available: install ELSE and cyclone in Pd if your patch uses them. The objects plugdata adds for use in a digital audio workstation (DAW), such as `[param]` and `[playhead]`, only exist in plugdata. See [The included libraries](how-to-continue.md#the-included-libraries).

## How does plugdata differ from Pure Data?

plugdata uses Pure Data's engine, but draws its own interface. A patch should behave the same in both. The differences are in how it looks, which matters when you move a patch between the two:

- **Text size.** Text in objects and comments is slightly larger in plugdata than in Pure Data, so text can overlap and a layout can turn out a little differently.
- **Interface objects.** Sliders, toggles and other interface objects are drawn differently in plugdata, which changes how a patch looks.
- **Overlapping objects.** Where objects overlap, a click in plugdata goes to the object on top. In Pure Data, it goes to the object underneath.
- **Graph-on-parent.** plugdata cuts objects off exactly at the edge of the graph area. Pure Data hides an object completely when it crosses the edge, so an object that is partly visible in plugdata doesn't show at all in Pd.
- **Externals with their own interface.** plugdata can't show the interface of an external written in C that draws its own.

## Can I use externals in plugdata?

plugdata comes with the ELSE, cyclone, heavylib and pd-lua libraries built in, and Gem on desktop. You can install other externals with **Find externals**, but externals with compiled code only load in plugdata's standalone app on the desktop, not inside a DAW or on iOS. Libraries made only of abstractions work everywhere.

## I know Max. How does plugdata compare?

Pure Data and Max share their origins (both started with Miller Puckette), so the basics are the same: objects, inlets and outlets, hot and cold inlets, message boxes, and signal objects ending in `~`. Puckette explains the differences in [Pd vs. MAX](https://msp.ucsd.edu/Pd_documentation/2.theory.of.operation.htm#s2.11) in the Pd manual. Some differences that matter most in practice:

- In Pd, the position of objects never affects the order of messages. Use `[trigger]` whenever the order matters (see [Message order](math-and-timing.md#message-order)).
- A subpatch is `[pd name]` instead of `[p name]`, and graph-on-parent does the job of `[bpatcher]`. See [Subpatches and abstractions](subpatches.md).
- The included [cyclone](how-to-continue.md#the-included-libraries) library has Pd versions of many Max objects, such as `[coll]`, `[zl]` and `[counter]`.
- You can switch to [Max/MSP style keyboard shortcuts](basic-principles.md#keyboard-shortcuts) for placing objects.
- plugdata can't open Max patches (`.maxpat`). You'll have to rebuild them.
- [Compiling patches](compiling-patches.md) with Heavy is the closest equivalent to exporting with RNBO.

## What can I use in compiled mode?

A subset of Pd's own objects, plus the `hv.` abstractions and a few objects from cyclone and ELSE. See [Writing patches for Heavy](compiling-patches.md#writing-patches-for-heavy).

## What are the differences on iOS?

The iOS app is mostly the same as plugdata on the desktop, with a few exceptions:

- Compiling patches isn't available.
- The Gem library, for graphics and video, isn't available.
- **Find externals** isn't available, and externals with compiled code can't be loaded. Libraries made only of abstractions work if you put their files next to your patch.
- Discover only shows free patches.
- plugdata can only read its own folder, and the files and folders you open. This matters for patches that use abstractions or samples: see [Opening patches on iOS](interface.md#opening-patches-on-ios).
- Search paths you add under **Settings > Paths** are removed when plugdata restarts. Keep abstractions next to your patch instead.
- There's no right-click menu on a touch screen. In edit mode, the buttons in the middle of the bottom bar open the selected object, show its help file or delete it. The last button opens a menu with the other actions, such as **Copy**, **Paste**, **Align** and **Properties**.
- Pinch to zoom, and drag with two fingers to move around the canvas.
- Patches in plugin mode are always scaled to fit the screen. On an iPhone, plugdata only works in landscape.
- The sound stops when you switch to another app. To use plugdata together with other music apps, load it as a plugin.
- `[keycode]` doesn't output anything.

plugdata-instrument and plugdata-fx are also available as AUv3 plugins, so you can use them in iOS apps that host plugins.

## plugdata doesn't show up in my DAW

See [plugdata is missing in the DAW](troubleshooting.md#plugdata-is-missing-in-the-daw).

## plugdata doesn't respond to keyboard input in my DAW

See [Keyboard input in DAW not working](troubleshooting.md#keyboard-input-in-daw-not-working).
