---
title: "Editing patches"
---

Everything on this page happens in [edit mode](basic-principles.md#edit-mode-and-run-mode). Most actions are also in the menu that appears when you right-click an object or the canvas. All shortcuts are listed in [Keyboard shortcuts](shortcuts.md).

![The right-click menu of an object](../../../images/plugdata/context-menu.webp)

## Creating, renaming and deleting objects

To **create** an object, press <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>1</kbd>, or <kbd>N</kbd> with [Max/MSP style shortcuts](basic-principles.md#keyboard-shortcuts), and it appears under your mouse. If one object is selected, it appears right below that object instead, and is connected to it (see [Autopatching](#autopatching)). Messages, comments, sliders and other boxes have their own shortcuts, listed under [Placing objects](shortcuts.md#placing-objects). To browse for objects instead, use the [add object menu](interface.md#adding-objects).

Type the object's name and any arguments, then click an empty spot on the canvas to finish and clear the selection. If plugdata suggests the rest of the name in grey, <kbd>Enter</kbd> accepts the suggestion. Otherwise, <kbd>Enter</kbd> finishes the object and leaves it selected. If plugdata can't create the object, for example because of a typo, the console shows an error.

To **rename** an object, or edit a message or comment, double-click it. If it's already selected, one click is enough. Changing an object's text replaces the object; connections that still fit are kept.

To **delete** objects, select them and press <span class="pc-only"><kbd>Backspace</kbd> or </span><kbd>Delete</kbd>.

## Selecting and moving

Click to select, <kbd>Shift</kbd>+click to add to or remove from the selection, or drag a selection rectangle around several items, starting on an empty part of the canvas. <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>A</kbd> selects everything.

A selection rectangle that touches an object only selects objects, and skips the connections. That rarely matters, because deleting an object removes its connections too. To select only connections, hold <kbd>Alt</kbd> while you drag the rectangle.

Drag a selected object to move the whole selection, or use the arrow keys to move it by one grid step. Hold <kbd>Shift</kbd> with an arrow key to move by a single pixel, or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> to move by four grid steps. Most objects can be resized by dragging their corners.

While dragging, hold <kbd>Shift</kbd> to turn off [snapping](interface.md#grid). Take care with a single connected object: <kbd>Shift</kbd>+dragging it also takes it out of its connections.

## Creating and deleting connections

To connect two objects, drag from an outlet of one to an inlet of the other, or from the inlet to the outlet. You can also click one, then the other; <kbd>Esc</kbd> cancels.

- To make several connections in a row, drag to the first inlet and tap <kbd>Shift</kbd> instead of releasing the mouse. The connection is made and you keep dragging.
- With several objects selected, <kbd>Shift</kbd>+drag from the first outlet of one of them to an inlet. The first outlet of each selected object connects to that same inlet. Starting from the second outlet uses each object's second outlet, and so on.
- To move one end of a connection, select it, click or drag the round handle at that end, then click the new inlet or outlet.
- <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>K</kbd> connects the selected objects, and <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> removes the selected connections.

To **delete** a connection, select it and press <span class="pc-only"><kbd>Backspace</kbd> or </span><kbd>Delete</kbd>.

To **insert** an object into an existing connection, hold <kbd>Shift</kbd> and drag the object onto it. <kbd>Shift</kbd>+dragging a connected object takes it out again.

## Copy, paste and duplicate

| Action | Shortcut |
|---|---|
| Cut | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>X</kbd> |
| Copy | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>C</kbd> |
| Paste | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>V</kbd> |
| Duplicate | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>D</kbd>, or <kbd>Alt</kbd>+drag |

Copied objects are [plain text](basic-principles.md#patches-as-text), so you can paste them into a forum post or chat. Only paste patches from sources you trust. They can start running as soon as you paste them onto the canvas.

## Undo and redo

Use the undo and redo buttons in the toolbar, or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Z</kbd> and <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>.

## Properties, help and reference

Right-click an object to find:

- **Properties**: settings such as a slider's range or colour. These are edited in the [Inspector](sidebar.md#inspector).
- **Help** (<kbd>F2</kbd>, or <kbd>Alt</kbd>+click): opens the object's help file, with working examples you can try.
- **Reference** (<kbd>F1</kbd>): a summary of the object's inlets, outlets, arguments and methods.

For subpatches and abstractions, the menu also has **Open**, to look inside.

## Order and align

When objects overlap, **Order** in the right-click menu moves one to the front or the back.

**Align** lines up the selected objects by their edges or centres, or spaces them evenly. **Tidy** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>) straightens objects that are roughly in a row or column.

## Encapsulate and triggerize

**Encapsulate** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>) moves the selected objects into a new [subpatch](subpatches.md), and keeps them connected to the rest of your patch.

**Triggerize** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>T</kbd>) inserts a `[trigger]` object. When one outlet has several connections, this makes the [order in which they fire](math-and-timing.md#message-order) explicit. With a single connection selected, it inserts a `[trigger]` into that connection.

## Curved and tidy connections

Select one or more connections, then:

- **Curved Connection** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>L</kbd>; the menu doesn't show this shortcut) switches between a curved cord and a segmented one, made of straight lines. Drag a segment to move it, and double-click to add or remove a corner.
- **Tidy connection** (<kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Y</kbd>) turns the cord into a segmented one and routes it around the objects in its way.

![A curved connection, and one routed around an object](../../../images/plugdata/tidy-connection.webp)

## Autopatching

With autopatching, new objects connect themselves. It is on by default.

- With one object selected, a new object appears right below it, and the first outlet of the selected object is connected to its first inlet. This only happens if both are signal, or both are control.
- With one connection selected, a new object is inserted into that connection.

So to build a chain, place the first object, and keep adding objects while the previous one is still selected. To turn autopatching off, see **Enable auto patching** under [Settings > Advanced](settings.md).
