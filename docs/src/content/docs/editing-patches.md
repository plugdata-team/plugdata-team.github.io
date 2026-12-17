---
title: "Editing patches"
---

Everything on this page happens in [edit mode](basic-principles.md#edit-mode-and-run-mode). Most actions are also in the menu that appears when you right-click an object or the canvas. All shortcuts are listed in [Keyboard shortcuts](shortcuts.md).

![The right-click menu of an object](../../../images/plugdata/context-menu.webp)

## Creating, renaming and deleting objects

To **create** an object, press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>1</kbd>, or <kbd>N</kbd> with [Max-style shortcuts](basic-principles.md#pd-or-max-shortcuts), and it appears under your mouse. Messages, comments, sliders and other boxes have their own shortcuts, listed under [Placing objects](shortcuts.md#placing-objects). To browse for objects instead, use the [add object menu](interface.md#adding-objects): it shows the most common ones, and its search field finds the rest.

For an object, type its name and any arguments, then press <kbd>Enter</kbd> or click elsewhere. Suggestions appear as you type. If plugdata can't create the object, for example because of a typo, the console shows an error.

To **rename** an object, or edit a message or comment, click it to select it, then click it again. Changing an object's text replaces the object; connections that still fit are kept.

To **delete** objects, select them and press <span class="pc-only"><kbd>Backspace</kbd> or </span><kbd>Delete</kbd>.

## Selecting and moving

Click to select, <kbd>Shift</kbd>+click to add to or remove from the selection, or drag a box around several items on an empty part of the canvas. <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>A</kbd> selects everything.

Drag to move, or use the arrow keys to move by one grid step. Add <kbd>Shift</kbd> to move by a single pixel, or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> to move by four grid steps. Some objects can be resized by dragging their corners.

While dragging, hold <kbd>Shift</kbd> to turn off [snapping](interface.md#grid).

## Creating and deleting connections

Drag between an outlet and an inlet, starting from either end (or only from the outlet, if **Patch downwards only** is on in the [advanced settings](settings.md#advanced)). You can also click one, then the other; <kbd>Esc</kbd> cancels.

- While dragging a new connection onto an inlet, tap <kbd>Shift</kbd> to make it and keep dragging, so you can make several in a row.
- With several objects selected, <kbd>Shift</kbd>+drag from an outlet to connect all of them at once.
- To move one end of a connection, select it, click or drag the round handle at that end, then click the new inlet or outlet.
- <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>K</kbd> connects the selected objects, and <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> removes their connections.

To **delete** a connection, select it and press <kbd>Backspace</kbd>.

To **insert** an object into an existing connection, hold <kbd>Shift</kbd> and drag the object onto it. <kbd>Shift</kbd>+dragging a connected object takes it out again.

## Copy, paste and duplicate

| Action | Shortcut |
|---|---|
| Cut | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>X</kbd> |
| Copy | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>C</kbd> |
| Paste | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>V</kbd> |
| Duplicate | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>D</kbd>, or <kbd>Alt</kbd>+drag |

Copied objects are [plain text](basic-principles.md#patches-as-text), so you can paste them into a forum post or chat, and paste patches from there back onto the canvas.

## Undo and redo

Use the undo and redo buttons in the toolbar, or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Z</kbd> and <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>.

## Properties, help and reference

Right-click an object to find:

- **Properties**: settings such as a slider's range or colour. These are edited in the [inspector](sidebar.md#inspector).
- **Help** (<kbd>F2</kbd>, or <kbd>Alt</kbd>+click): opens the object's help patch, with working examples you can try.
- **Reference** (<kbd>F1</kbd>): a summary of the object's inlets, outlets, arguments and methods.

For subpatches and abstractions, the menu also has **Open**, to look inside.

## Order and align

When objects overlap, **Order** in the right-click menu moves one to the front or the back.

**Align** lines up the selected objects by their edges or centers, or spaces them evenly. **Tidy** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>) straightens objects that are roughly in a row or column.

## Encapsulate and triggerize

**Encapsulate** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>) moves the selected objects into a new [subpatch](subpatches.md), and keeps them connected to the rest of your patch.

**Triggerize** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>T</kbd>) inserts a `[trigger]` object. When one outlet has several connections, this makes the [order in which they fire](math-and-timing.md) explicit. With a single connection selected, it inserts a `[trigger]` into that connection.

## Curved and tidy connections

Select one or more connections, then:

- **Curved Connection** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>L</kbd>, not shown in the menu) switches between a curved cord and a segmented one, made of straight lines. Drag a segment to move it, and double-click to add or remove a corner.
- **Tidy connection** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Y</kbd>) routes a segmented cord around the objects in its way.

![A curved connection, and one routed around an object](../../../images/plugdata/tidy-connection.webp)

## Autopatching

*This section is still to be written.*
