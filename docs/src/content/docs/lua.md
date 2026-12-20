---
title: "Writing objects in Lua"
---

plugdata includes [pd-lua](https://github.com/agraef/pd-lua), which lets you write your own objects in the Lua programming language. A Lua object is a text file with the extension `.pd_lua`. You use it in a patch like any other object, and it works in the standalone app and in the plugin.

This chapter is optional, and assumes you've written a little code before, in any language.

## A first object

Our first object is a counter. Each bang adds 1, and the message `reset` sets the count back to 0. Both send the new count out of the outlet.

Create a text file called `tally.pd_lua` with the code below, in the same folder as the patch you'll use it in. If that patch is new, save it first, so it has a folder. Once the file exists, you can [edit it inside plugdata](#editing-and-reloading).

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
   self:outlet(1, "float", {self.count})
end
```

Here's what each part does:

- The first line registers the object under the name `tally`. This name must be the same as the file name, without `.pd_lua`.
- `initialize` runs when the object is created, and sets it up. It must return `true`, or the object isn't created. `atoms` holds the object's creation arguments, if it has any.
- `self.inlets` and `self.outlets` set how many inlets and outlets the object has.
- `self` is the object itself. Every `[tally]` in a patch has its own `self`, and what you store in it, like `self.count`, is kept for as long as the object exists.
- `in_1_bang` runs when a bang arrives at inlet 1. The name of such a method is `in_`, the inlet number, an underscore and the selector of the message: `in_1_float(f)` receives a number, `in_1_list(atoms)` a list, and `in_1_reset` any message that starts with `reset`.
- `self:outlet(1, "float", {self.count})` sends a number out of outlet 1. The values always go between curly brackets, since a message can have more than one.

To print to the [console](basic-principles.md#the-console-and-print), use `pd.post("some text")`. Errors in the script also show up in the console.

:::note[.pd_lua or .pd_luajit]
Save your object as `.pd_lua` to use Lua 5.5. If your object processes audio or does a lot of drawing, try [LuaJIT](https://luajit.org/) by changing the extension to `.pd_luajit`, as in `tally.pd_luajit`. LuaJIT can speed up your code by compiling it to machine code as it runs.

LuaJIT uses Lua 5.1 syntax. plugdata includes `compat53`, which adds parts of the Lua 5.3 standard library. If your code uses newer syntax such as integer division (`//`) or bitwise operators, stick with `.pd_lua`.
:::

## Where to save it

plugdata looks for `.pd_lua` files in the same places as [abstractions](subpatches.md#abstractions):

- the folder of the patch that uses the object. Save the patch first, so it has a folder.
- the folders listed under [Settings > Paths](settings.md#paths). Add a folder there for Lua objects that you want to use in all your patches.

In both places, a `.pd_lua` file can also be in a subfolder with the same name, like `tally/tally.pd_lua`.

If you share a patch that uses your object, include the `.pd_lua` file and put it next to the patch.

## Using it in a patch

Paste this example into the patch you saved next to `tally.pd_lua`. In run mode, click the `[bng]` button a few times. The float box should show 1, 2, 3 and so on. Click `reset` to see it go back to 0.

```
#X obj 50 20 bng 25 250 50 0 empty empty empty 0 -8 0 12 #dfdfdf #000000 #000000;
#X msg 110 20 reset;
#X obj 50 70 tally;
#X floatatom 50 110 5 0 0 0 - - - 0;
#X connect 0 0 2 0;
#X connect 1 0 2 0;
#X connect 2 0 3 0;
```

To make another counter, type `tally` in an empty object box. plugdata suggests `.pd_lua` files from the patch's folder and your search paths while you type, just like other objects.

To give your object a help file, save a patch called `tally-help.pd` in the same folder as your patch and `tally.pd_lua`. Right-click the object and choose **Help** to open it.

## Editing and reloading

plugdata has a built-in editor for Lua objects. Right-click the object and choose **Open lua editor**. In [run mode](basic-principles.md#edit-mode-and-run-mode), clicking a Lua object that doesn't draw [graphics](#graphics) opens it too.

Save your changes with <kbd>Cmd</kbd>/<kbd>Ctrl</kbd>+<kbd>S</kbd>, or with the save button in the editor. plugdata writes the file and reloads the script, so changes to methods like `in_1_bang` work right away.

`initialize` only runs when an object is created. After you change it, for example to add an inlet, right-click the object and choose **Reload lua object**: this reloads the script and creates the object again.

The editor also has a button to open the file in your system's default text editor. If you edit the file there, use **Reload lua object** afterwards to load your changes.

## Graphics

A Lua object can draw its own interface, and react to the mouse. Give it a `paint` method, set its size in `initialize`, and call `self:repaint()` whenever the drawing should change. Replace everything below the first line of `tally.pd_lua` with this:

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

function tally:in_1_bang()
   self.count = self.count + 1
   self:outlet(1, "float", {self.count})
   self:repaint()
end

function tally:in_1_reset()
   self.count = 0
   self:outlet(1, "float", {self.count})
   self:repaint()
end
```

Save the file, then right-click `[tally]` and choose **Reload lua object**. Click `reset` in run mode. Both the object and the float box should show 0 and count up together as you click `[bng]`.

Methods like `mouse_down(x, y)` and `mouse_drag(x, y)` handle mouse input.

## More about pd-lua

- The [pd-lua tutorial](https://agraef.github.io/pd-lua/tutorial/pd-lua-intro.html) covers creation arguments, receivers, clocks, arrays, signal processing and graphics. Its graphics examples call `g:set_color(0)` and `g:set_color(1)`, which don't work in plugdata. Use `g:set_color(pd.bg_color())` and `g:set_color(pd.fg_color())` instead, as in the example above.
- plugdata comes with the pd-lua help files and examples. Find them in the `Documentation/13.pdlua` folder of the :icon-documentation: [documentation browser](sidebar.md#documentation-browser).

Next: [Learning more](how-to-continue.md).
