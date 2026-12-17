---
title: "Sidebar"
---

The sidebar holds panels with information about your patch. Pick one with the buttons along its right edge. Click the button of the open panel, or press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>]</kbd>, to hide the sidebar, and drag its edge to resize it.

To see two panels at once, right-click a panel's button and choose **Move to left sidebar**. The left sidebar only appears once it has a panel; <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>[</kbd> shows and hides it.

The text field at the bottom of the sidebar is the [command input](interface.md#command-input), for sending messages to objects and to Pd by typing.

## Console

The :icon-console: **console** shows errors, warnings and the output of `[print]` objects. Check it first when something doesn't work.

Right-click a message and choose **Show origin** to jump to the object that printed it, or **Copy** to copy it. The console's settings button filters messages and errors, and <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> clears it.

![Messages from [print] in the console](../../../images/screenshots/console.webp)

## Documentation browser

The :icon-documentation: **documentation browser** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>B</kbd>) lets you search and open the files in your [plugdata folder](getting-started.md#the-plugdata-folder), including tutorials and the help files of the included libraries. Double-click a patch to open it. From its settings button you can point it at another folder, for example your own patches.

![The documentation browser](../../../images/screenshots/documentation-browser.webp)

## Search

The :icon-search: **search panel** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>F</kbd>) finds objects in the current patch, including its subpatches. Click a result to jump to it. Type `send` or `receive` followed by a name to find where a symbol is sent or received.

![The search panel](../../../images/screenshots/search-panel.webp)

## Inspector

The :icon-inspector: **inspector** shows the properties of the selected object, such as its range, colours and label. With nothing to edit, it stays out of the way; it appears on its own when you select an object that has properties. To open it only when you want to, right-click its button and turn off **Auto-show inspector**.

![The inspector, showing the properties of a knob](../../../images/screenshots/inspector.webp)

## Automation parameters

The :icon-parameters: **automation parameters** panel manages the values your digital audio workstation (DAW) can automate. Add a parameter, then drag it onto the canvas to create a `[param]` object for it. Double-click its name to rename it. Click the `>` arrow at the left of a parameter to set its range and mode.

In the standalone app, you can test parameters with the sliders in this panel. [Building plugins](building-plugins.md) explains them in detail.

![The automation parameters panel](../../../images/screenshots/parameters-panel.webp)

## Reference panel

The :icon-reference: **reference panel** shows the documentation of the selected object, and follows your selection as you work.

![The reference panel](../../../images/screenshots/reference-panel.webp)

## Palettes

:icon-palettes: **Palettes** are collections of your own snippets, for things you build often. Drag an item onto the canvas to add it to your patch. To make your own, copy some objects, then choose **Add from clipboard** in a palette. Palettes can be exported and imported to share them.

![The palettes panel](../../../images/screenshots/palettes-panel.webp)
