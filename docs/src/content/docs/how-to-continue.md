---
title: "Learning more"
---

plugdata comes with over a thousand objects, from the Pure Data basics to large libraries like ELSE and cyclone.

## Finding objects

When you type in a new object, plugdata suggests matching objects, with a short description of each. Typing part of what you want, like `filter` or `delay`, is often enough to find it.

The :icon-add-object: **add object** button in the toolbar opens a menu with the most common objects, grouped into categories such as interface objects, MIDI, filters and effects. Drag one onto the canvas to place it.

The **object browser** lists *every* available object by library and category. Open it with the button at the bottom of the add object menu, or with <kbd>Shift</kbd>+<kbd>?</kbd>. Search it by name or description, and read the reference of each object before placing it.

![The object browser, with a search for lowpass](../../../images/plugdata/object-browser.webp)

The [object reference](reference.md) on this website has the same information as the object browser, so you can look things up without opening plugdata.

## The included libraries

The objects in plugdata come from several **libraries**. The object browser and the [object reference](reference.md) show which library each object comes from.

| Library | What it is |
|---|---|
| **Vanilla** | The objects built into Pure Data, such as `[osc~]` and `[dac~]`. |
| **[ELSE](https://github.com/porres/pd-else)** | The largest library, by Alexandre Porres: oscillators, filters, envelopes, effects, sequencing, MIDI and interface objects such as `[knob]` and `[keyboard]`. Many of the objects in this tutorial come from ELSE. |
| **[cyclone](https://github.com/porres/pd-cyclone)** | Pd versions of Max/MSP objects, such as `[coll]` and `[zl]`. Handy if you know Max, or are porting a Max patch. |
| **heavylib** | Abstractions starting with `hv.`, which fill gaps in what the [Heavy compiler](compiling-patches.md) supports. |
| **pd-lua** | Lets you write your own objects in Lua, including objects that draw their own graphics. See [Writing objects in Lua](lua.md). |
| **plugdata** | Use `[param]` for [automation](building-plugins.md#daw-parameters) and `[playhead]` to [sync a sequencer to the DAW](daw.md#syncing-to-the-daw). For `[plugin_latency]` and `[daw_storage]`, see their help files. |
| **[Gem](https://gem.iem.at/)** | Graphics and video. Its objects need the `Gem/` prefix, like `[Gem/gemwin]`, unless you turn on **Enable GEM** under **Settings > Paths**. Not available on iOS. |

### Which one to use

For most patches, use whichever object does the job.

[Compiled mode](compiling-patches.md) supports a subset of the vanilla objects, heavylib and a few others. If you plan to compile a patch, turn on compiled mode before you start, so plugdata only offers objects that work.

If you're sharing a patch with someone who uses Pure Data, sticking to vanilla objects means they can open it in a recent version of Pd without installing anything else. If you use objects from ELSE or cyclone, let them know which libraries to install with Pd's **Find externals**.

Libraries often offer a more convenient version of a vanilla object, such as ELSE's `[lowpass~]` compared to vanilla's `[lop~]`. Either works for a low-pass filter.

You can put the library name in front of an object, like `[else/count]` or `[cyclone/counter]`. This makes clear where an object comes from, and picks the right one if two libraries use the same name. Only a few names are used twice: `circle` and `rotate` exist in both ELSE and Gem, and `scale` in both cyclone and Gem.

## Learning an object

Right-click any object and choose **Help** to open its help file. You'll find a working example you can play with and copy from. Help files often point to related objects in the same library.

The :icon-reference: **reference panel** in the sidebar describes the selected object: its inlets and outlets, arguments and methods. Right-clicking an object and choosing **Reference** shows the same information in a dialog instead.

![The reference panel](../../../images/plugdata/reference-panel.webp)

The :icon-documentation: **documentation browser** in the sidebar lets you browse all help files and tutorials that come with plugdata.

![The documentation browser, with the Documentation folder open](../../../images/plugdata/documentation-browser.webp)

## Learning from other patches

The **Discover...** item in the main menu shows patches and plugins shared by the plugdata community, ready to download and open.

The ELSE library comes with the **Live Electronics Tutorial**, which covers synthesis, sampling, effects and more in hundreds of example patches. Find it in the documentation browser.

## Writing your own objects

If you can't find an object that does what you need, someone else may have made it. **Find externals...** in the main menu searches and installs objects made by the Pd community (see [Find externals](interface.md#find-externals)). You can also build it yourself as an [abstraction](subpatches.md#abstractions), or write it in Lua. See [Writing objects in Lua](lua.md).

Externals are usually written in C or C++, and those only load in the standalone app on the desktop. To write one yourself, see the [externals how-to](https://github.com/pure-data/externals-howto).

## Other documentation

Most Pure Data tutorials also work in plugdata. See [Resources](resources.md) for books, videos, manuals and classes.

## Getting help

Please report bugs on [GitHub](https://github.com/plugdata-team/plugdata/issues). For questions, or to share what you've made, join the [plugdata Discord](https://discord.gg/eT2RxdF9Nq), where both users and developers are active.
