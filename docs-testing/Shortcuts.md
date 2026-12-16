# Keyboard shortcuts

These are plugdata's default shortcuts. On macOS, use <kbd>Cmd</kbd>; on Windows and Linux, use <kbd>Ctrl</kbd>. <kbd>Alt</kbd> is the <kbd>Option</kbd> key on a Mac.

You can change any shortcut under **Settings > Shortcuts**. The **Reset to Pd defaults** and **Reset to Max defaults** buttons there reset all shortcuts to one of two styles, which only differ in the shortcuts for [placing objects](#placing-objects). plugdata asks which style you prefer when you first start it.

In [plugin mode](BasicPrinciples.md#edit-mode-and-run-mode), all shortcuts are off except the ones to leave plugin mode and to quit.

## File and window

| Action | Shortcut |
|---|---|
| New patch | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>N</kbd> |
| Open patch | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>O</kbd> |
| Save | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>S</kbd> |
| Save as | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> |
| Close tab | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>W</kbd> |
| Next tab | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>]</kbd> on macOS, <kbd>Ctrl</kbd>+<kbd>Page Down</kbd> on Windows and Linux |
| Previous tab | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>[</kbd> on macOS, <kbd>Ctrl</kbd>+<kbd>Page Up</kbd> on Windows and Linux |
| Settings | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>,</kbd> |
| Compile... | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> |
| Quit the standalone app | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Q</kbd> |

## Editing

These work in edit mode.

| Action | Shortcut |
|---|---|
| Undo | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Z</kbd> |
| Redo | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> |
| Cut | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>X</kbd> |
| Copy | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>C</kbd> |
| Paste | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>V</kbd> |
| Duplicate | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>D</kbd>, or <kbd>Alt</kbd>+drag |
| Delete | <kbd>Backspace</kbd> or <kbd>Delete</kbd> |
| Select all | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>A</kbd> |
| With one object or connection selected, select the next one | <kbd>Tab</kbd> |
| Move the selection by one grid step | Arrow keys |
| Move the selection by one pixel | <kbd>Shift</kbd>+arrow keys |
| Move the selection by four grid steps | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+arrow keys |
| Connect the selected objects | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>K</kbd> |
| Remove the selected objects' connections | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> |
| Encapsulate | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> |
| Triggerize | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>T</kbd> |
| Tidy | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> |
| Switch a connection between curved and segmented | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>L</kbd> |
| Tidy connection | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Y</kbd> |
| Toggle snapping | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>G</kbd> |

While you're making a connection:

| Action | Shortcut |
|---|---|
| Cancel it | <kbd>Esc</kbd> |
| Move its start to the object's next outlet (or next inlet, if you started from an inlet) | <kbd>Tab</kbd> |
| Make it and keep dragging, to make several in a row | Tap <kbd>Shift</kbd> while over the target inlet |

[Editing patches](EditingPatches.md) explains these in more detail.

## Placing objects

These place a new box under the mouse, in edit mode.

| To place a... | Pd style | Max style |
|---|---|---|
| Object | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>1</kbd> | <kbd>N</kbd> |
| Message | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>2</kbd> | <kbd>M</kbd> |
| Number box (`[floatatom]`) | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>3</kbd> | <kbd>F</kbd> |
| List box | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>4</kbd> | |
| Comment | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>5</kbd> | <kbd>C</kbd> |
| Bang | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> | <kbd>B</kbd> |
| Toggle | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> | <kbd>T</kbd> |
| `[nbx]` number box | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> | <kbd>I</kbd> |
| Vertical slider | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> | <kbd>S</kbd> |
| Horizontal slider | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>J</kbd> | |
| Vertical radio | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> | |
| Horizontal radio | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> | |
| VU meter | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd> | |
| Array | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> | |
| Graph | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd> | |

The Max style has no shortcuts for the empty cells. Use the [add object menu](Interface.md#adding-objects) for those, and for everything else.

On an AZERTY keyboard, the Pd-style shortcuts use the keys of the number row without <kbd>Shift</kbd> (<kbd>&</kbd> <kbd>é</kbd> <kbd>"</kbd> <kbd>'</kbd> <kbd>(</kbd> for 1 to 5), and the `[nbx]` number box is <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>, which leaves the horizontal radio without a shortcut.

## View and zoom

| Action | Shortcut |
|---|---|
| Zoom in | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>=</kbd>, or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+scroll |
| Zoom out | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>-</kbd>, or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+scroll |
| Zoom to 100% | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>0</kbd> |
| Zoom to fit | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>0</kbd> (see below) |
| Jump to origin | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>9</kbd> |
| Move around | Scroll, or drag with <kbd>Space</kbd> held or with the middle mouse button |
| Scroll sideways | <kbd>Shift</kbd>+scroll |
| Show or hide the sidebar | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>]</kbd> |
| Show or hide the left sidebar | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>[</kbd> |
| Search the patch | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>F</kbd> |
| Documentation browser | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>B</kbd> |
| Clear the console | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> |
| Object browser | <kbd>Shift</kbd>+<kbd>?</kbd> |
| Reference of the selected object | <kbd>F1</kbd> |
| Help patch of the selected object | <kbd>F2</kbd>, or <kbd>Alt</kbd>+click in edit mode |
| Show the overlays set to appear with the overlay button | Hold <kbd>Alt</kbd>+<kbd>Shift</kbd> |

Zoom to fit is set to <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>)</kbd>, which is <kbd>Shift</kbd>+<kbd>0</kbd> on a US keyboard layout. On layouts where <kbd>)</kbd> is on another key, it may not work: assign a different key under **Settings > Shortcuts**.

## Modes and audio

| Action | Shortcut |
|---|---|
| Switch between edit and run mode | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>E</kbd>, or <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+click on an empty part of the canvas |
| Use run mode while in edit mode | Hold <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> |
| Presentation mode | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>P</kbd> |
| Plugin mode | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> |
| DSP on or off | <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>.</kbd> |

The <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+click switch can be turned off under **Settings > Advanced**.

## Mouse and modifier keys

These work in edit mode.

| Action | How |
|---|---|
| Add to or remove from the selection | <kbd>Shift</kbd>+click |
| Move without snapping | Hold <kbd>Shift</kbd> while dragging |
| Insert an object into a connection | <kbd>Shift</kbd>+drag the object onto the connection |
| Take an object out of its connections | <kbd>Shift</kbd>+drag the connected object |
| Connect several selected objects at once | <kbd>Shift</kbd>+drag from an outlet of one of them |
