---
title: "Learning more"
---

plugdata comes with over a thousand objects, from the Pure Data basics to large libraries like ELSE and cyclone.

## Finding objects

When you type in a new object, plugdata suggests matching objects, with a short description of each. Typing part of what you want, like `filter` or `delay`, is often enough to find it.

The :icon-add-object: **add object** button in the toolbar opens a menu with the most common objects, sorted by category: oscillators, filters, effects, MIDI, interface objects and more. Drag one onto the canvas to place it.

The **object browser** lists *every* available object by library and category. Open it with the button at the bottom of the add object menu, or with <kbd>Shift</kbd>+<kbd>?</kbd>. Search it by name or description, and read the reference of each object before placing it.

![The object browser](../../../images/screenshots/object-browser.webp)

The [object reference](reference.md) on this website has the same information as the object browser, so you can look things up without opening plugdata.

## The included libraries

The objects in plugdata come from several **libraries**. The object browser and the [object reference](reference.md) show which library each object comes from.

| Library | What it is |
|---|---|
| **Vanilla** | The objects built into Pure Data itself. Patches that use only vanilla objects run in any version of Pd. |
| **[ELSE](https://github.com/porres/pd-else)** | The largest library, by Alexandre Porres: oscillators, filters, envelopes, effects, sequencing, MIDI and interface objects such as `[knob]` and `[keyboard]`. Many of the objects in this tutorial come from ELSE. |
| **[cyclone](https://github.com/porres/pd-cyclone)** | Pd versions of Max/MSP objects, such as `[coll]` and `[zl]`. Handy if you know Max, or are porting a Max patch. |
| **heavylib** | Abstractions starting with `hv.`, which fill gaps in what the [Heavy compiler](compiling-patches.md) supports. |
| **pdlua** | Lets you write your own objects in Lua, including objects that draw their own graphics. See [Writing objects in Lua](lua.md). |
| **plugdata** | A few objects for working inside a DAW: `[param]`, `[playhead]` and `[plugin_latency]`. See [Building plugins](building-plugins.md). |
| **[Gem](https://gem.iem.at/)** | Graphics and video. It's off by default: turn on **Enable GEM** under **Settings > Paths**. Not available on iOS. |

### Which one to use

For most patches, use whichever object does the job.

[Compiled mode](compiling-patches.md) supports most vanilla objects, heavylib and a few others. If you plan to compile a patch, turn on compiled mode before you start, so plugdata only offers objects that work.

Apart from vanilla, these libraries come with plugdata but not with Pure Data. A Pd user who opens your patch needs to install ELSE and cyclone first, with Pd's **Find externals**. A patch that only uses vanilla objects runs anywhere.

Libraries often offer a more convenient version of a vanilla object, such as ELSE's `[lowpass~]` compared to vanilla's `[lop~]`. Both are fine; the help file of an object often points to related objects in other libraries.

You can put the library name in front of an object, like `[else/count]` or `[cyclone/counter]`. This makes clear where an object comes from, and picks the right one if two libraries use the same name.

## Learning an object

Right-click any object and choose **Help** to open its help patch: a working example you can play with, and copy from. This is the best way to learn what an object does.

The :icon-reference: **Reference** panel in the sidebar describes the selected object: its inlets and outlets, arguments and methods. You can also right-click an object and choose **Reference**.

![The reference panel](../../../images/screenshots/reference-panel.webp)

The :icon-documentation: **documentation browser** in the sidebar lets you browse all help files and tutorials that come with plugdata.

![The documentation browser](../../../images/screenshots/documentation-browser.webp)

## Learning from other patches

The **Discover...** item in the main menu shows patches and plugins shared by the plugdata community, ready to download and open.

The ELSE library comes with the **Live Electronics Tutorial**, which covers synthesis, sampling, effects and more in hundreds of example patches. Find it in the documentation browser.

## Writing your own objects

If you can't find an object that does what you need, you can build it as an [abstraction](subpatches.md#abstractions), or write it in Lua. See [Writing objects in Lua](lua.md).

The plugdata standalone app on the desktop can also use Pure Data **externals**, which are usually written in C or C++. See the [externals how-to](https://github.com/pure-data/externals-howto) to learn how to write one.

## Other documentation

Most Pure Data documentation applies to plugdata too, since plugdata runs Pure Data under the hood. Some good places to continue:

- [Pure Data documentation](https://puredata.info/docs): the official manual and documentation of Pure Data
- [Theory and Techniques of Electronic Music](https://msp.ucsd.edu/techniques/latest/book.pdf), by Miller Puckette, the creator of Pure Data: a free book on the theory of computer music, with examples in Pd
- [Sound Codex on YouTube](https://youtube.com/playlist?list=PLZYD2Edyty0BfJ1RAH2heamjJGVj0TEau): a video series on plugdata, from the core concepts to making music and DAW integration
- [pd-lua tutorial](https://agraef.github.io/pd-lua/tutorial/pd-lua-intro.html): the full guide to writing objects in Lua
- [Heavy](https://wasted-audio.github.io/hvcc/): compile patches to C++, for hardware and standalone plugins. See also [Compiling patches](compiling-patches.md)
- [Resources](resources.md): more books, video series and communities

## Getting help

Please report bugs on [GitHub](https://github.com/plugdata-team/plugdata/issues). For questions, or to share what you've made, join the [plugdata Discord](https://discord.gg/eT2RxdF9Nq), where both users and developers are active.
