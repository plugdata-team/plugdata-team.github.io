---
title: "Writing objects in Lua"
---

plugdata includes [pd-lua](https://github.com/agraef/pd-lua), which lets you write your own objects in the Lua programming language. A Lua object is a text file with the extension `.pd_lua`. You use it in a patch like any other object, and it works in the standalone app and in the plugin. Lua objects can't be [compiled](compiling-patches.md) with Heavy.

## A first object

This object counts: each bang adds 1 to the count and sends the new count out of its outlet. The message `reset` sets the count back to 0.

Create a text file called `tally.pd_lua`, with this code:

```lua
local tally = pd.Class:new():register("tally")

function tally:initialize(sel, atoms)
   self.inlets = 1
   self.outlets = 1
   self.count = 0
   return true
end

function tally:in_1_bang()
   self.count = self.count + 1
   self:outlet(1, "float", {self.count})
end

function tally:in_1_reset()
   self.count = 0
end
```

Here's what each part does:

- The first line registers the object under the name `tally`. This name must be the same as the file name, without `.pd_lua`.
- `initialize` runs when the object is created. It sets the number of inlets and outlets, and the starting count. It must return `true`, or the object isn't created. `atoms` holds the object's creation arguments, if it has any.
- `in_1_bang` runs when a bang arrives at inlet 1. Methods for other messages follow the same pattern: `in_1_float(f)` receives a number, `in_1_list(atoms)` a list, and `in_1_reset` any message that starts with `reset`.
- `self:outlet(1, "float", {self.count})` sends a number out of outlet 1. The values always go between curly brackets, since a message can have more than one.

To print to the [console](basic-principles.md#the-console-and-print), use `pd.post("some text")`. Errors in the script also show up in the console.

## Where to save it

plugdata looks for `.pd_lua` files in the same places as [abstractions](subpatches.md#abstractions):

- the folder of the patch that uses the object. Save the patch first, so it has a folder.
- the folders listed under [Settings > Paths](settings.md#paths). Add a folder there for Lua objects that you want to use in all your patches.

In both places, a `.pd_lua` file can also be in a subfolder with the same name, like `tally/tally.pd_lua`.

If you share a patch that uses your object, include the `.pd_lua` file and put it next to the patch.

## Using it in a patch

Type `tally` in an empty object box. plugdata suggests `.pd_lua` files from the patch's folder and your search paths while you type, just like other objects. In this patch, each click on the `[bng]` button adds 1, and clicking the message `reset` sets the count back to 0:

```
#X obj 50 20 bng 25 250 50 0 empty empty empty 0 -8 0 12 #dfdfdf #000000 #000000;
#X msg 110 20 reset;
#X obj 50 70 tally;
#X floatatom 50 110 5 0 0 0 - - - 0;
#X connect 0 0 2 0;
#X connect 1 0 2 0;
#X connect 2 0 3 0;
```

To give your object a help patch, save a patch called `tally-help.pd` in the same folder as your patch and `tally.pd_lua`. Right-click the object and choose **Help** to open it.

## Editing and reloading

plugdata has a built-in editor for Lua objects. Right-click the object and choose **Open lua editor**. In [run mode](basic-principles.md#edit-mode-and-run-mode), clicking a Lua object that doesn't draw [graphics](#graphics) opens it too.

Save your changes with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>S</kbd>, or with the save button in the editor. plugdata writes the file and reloads the script, so changes to methods like `in_1_bang` work right away.

`initialize` only runs when an object is created. After you change it, for example to add an inlet, right-click the object and choose **Reload lua object**: this reloads the script and creates the object again.

The editor also has a button to open the file in your system's default text editor. If you edit the file there, use **Reload lua object** afterwards to load your changes.

## Graphics

A Lua object can draw its own interface, and react to the mouse. Give it a `paint` method, and set its size in `initialize`:

```lua
function tally:initialize(sel, atoms)
   self.inlets = 1
   self.outlets = 1
   self.count = 0
   self:set_size(60, 30)
   return true
end

function tally:paint(g)
   g:set_color(pd.bg_color())
   g:fill_all()
   g:set_color(pd.fg_color())
   g:draw_text(tostring(self.count), 6, 8, 50, 12)
end
```

Call `self:repaint()` whenever the drawing should change, for example at the end of `in_1_bang` and `in_1_reset`. Then choose **Reload lua object** to turn the object into a graphical one. Methods like `mouse_down(x, y)` and `mouse_drag(x, y)` handle mouse input.

## Learning more

- The [pd-lua tutorial](https://agraef.github.io/pd-lua/tutorial/pd-lua-intro.html) covers creation arguments, receivers, clocks, arrays, signal processing and graphics, and ends with a reference of all functions.
- plugdata comes with the pd-lua help patches and examples. Find them in the `Documentation/13.pdlua` folder of the :icon-documentation: [documentation browser](sidebar.md#documentation-browser).

Next: [Learning more](how-to-continue.md).
