---
title: "Sidebar"
---

The sidebar holds panels with information about your patch. Pick one with the buttons along its right edge. Click the button of the open panel, or press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>]</kbd>, to hide the sidebar, and drag its edge to resize it.

To see two panels at once, right-click a panel's button and choose **Move to left sidebar**. The left sidebar only appears once it has a panel; <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>[</kbd> shows and hides it.

The text field at the bottom of the sidebar is the [command input](#command-input), for sending messages to objects and to Pd by typing.

## Console

The :icon-console: **console** shows errors, warnings and the output of `[print]` objects. Check it first when something doesn't work.

Right-click a message and choose **Show origin** to jump to the object that printed it, or **Copy** to copy it. Use the three dots at the top left of the panel to filter messages and errors or clear the console. <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> also clears the console.

![Messages from [print] in the console](../../../images/plugdata/console.webp)

## Documentation browser

The :icon-documentation: **documentation browser** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>B</kbd>) lets you search and open the files in your [plugdata folder](getting-started.md#the-plugdata-folder), including tutorials and the help files of the included libraries. Double-click a patch to open it, or a folder to show it in your system's file browser. From its settings button, the three dots at the top left of the panel, you can point it at another folder, for example your own patches.

![The documentation browser, with the Documentation folder open](../../../images/plugdata/documentation-browser.webp)

## Search

The :icon-search: **search panel** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>F</kbd>) finds objects in the current patch, including its subpatches. Click a result to select it and scroll to it. For a result inside a subpatch, double-click to open the subpatch and jump to the object there. Type `send` or `receive` followed by a name to find where a symbol is sent or received.

![The search panel, showing where the name note is sent](../../../images/plugdata/search-panel.webp)

## Inspector

The :icon-inspector: **Inspector** shows the properties of the selected object, such as its range, colours and label. With nothing to edit, it stays out of the way; it appears on its own when you select an object that has properties, unless the search or reference panel is open. To open it only when you want to, right-click its button and turn off **Auto-show inspector**.

![The Inspector, showing the properties of a knob](../../../images/plugdata/inspector.webp)

## Automation parameters

The :icon-parameters: **automation parameters** panel manages the values your digital audio workstation (DAW) can automate. Add a parameter, then drag it onto the canvas to create a `[param]` object for it. Double-click its name to rename it. Click the `>` arrow at the left of a parameter to set its range and mode. In LV2, the name, range and mode can't be edited here.

In the standalone app, you can test parameters with the sliders in this panel. [Building plugins](building-plugins.md) explains them in detail.

![The automation parameters panel, with a parameter named cutoff](../../../images/plugdata/parameters-panel.webp)

## Reference panel

The :icon-reference: **reference panel**, titled **Object Reference** in the app, shows the documentation of the selected object, and follows your selection as you work.

![The reference panel](../../../images/plugdata/reference-panel.webp)

## Palettes

:icon-palettes: **Palettes** are collections of ready-made snippets. plugdata comes with a few (Generators, Filters, Effects, Sequencers and Extra), and you can add your own for things you build often. Drag an item onto the canvas to add it to your patch. To make your own, copy some objects, then choose **Add from clipboard** in a palette. Palettes can be exported and imported to share them.

![The palettes panel, showing the Filters palette](../../../images/plugdata/palettes-panel.webp)

## Command input

The **command input** is the text field at the bottom of the sidebar. Use it to quickly send commands to objects, to Pd or to the canvas. You don't need it to use plugdata: it's an extra tool for experienced users. Type a command and press <kbd>Enter</kbd>. The up and down arrow keys bring back earlier commands.

The prompt at the start of the field shows `>` when nothing is selected. Select a toggle and the prompt shows its object type, `tgl >`. Enter `1` to turn the toggle on. Enter `deselect`, or `>` for short, to deselect it again.

### Commands

To address a specific object without selecting it, use its ID. For example, `tgl_1` is the first toggle and `osc~_440_1` is the first `[osc~ 440]`. Enter `ls` to see all the IDs.

With nothing selected, you can use these commands. `deselect`, `>` and `clear` also work while an object is selected.

| Command | What it does |
|---|---|
| `help` or `?` | Show the built-in help |
| `man <command>` | Explain a command |
| `list` or `ls` | List the IDs of all objects on the canvas |
| `search <text>` or `find <text>` | Search for an object ID |
| `select <id>` or `sel <id>` | Select an object |
| `deselect` or `>` | Deselect all objects |
| `<id> > <message>` | Send a message to an object, for example `tgl_1 > 1` |
| `canvas <message>` or `cnv <message>` | Send a message to the canvas |
| `pd <message>` | Send a message to Pd |
| `clear` | Clear the console and command history |

For example, enter `canvas obj 20 50 metro 200` with nothing selected to create a `[metro 200]` at position 20, 50.
