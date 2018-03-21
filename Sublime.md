## Sublime Text3
Here are some helpful tips, shortcuts, and plugins to make using Sublime Text3 feel sublime.

### Keyboard Shortcuts 
#### Move to next matching brace
<kbd>^</kbd> (control) + <kbd>M</kbd>

#### Indent/Outdent (Edit>Line>Reindent)
<kbd>⌘</kbd> (command) + <kbd>[</kbd> or <kbd>]</kbd> 

#### Tab through open file windows
<kbd>^</kbd> (control)+tab <br>
This keyboard shortcut tabs through the open files in Sublime Text starting with the last used window.

#### Paste with proper indentation
<kbd>⇧</kbd> (shift) + <kbd>⌘</kbd> (command) + <kbd>V</kbd>

#### Paste from history
<kbd>⌘</kbd> (command) + <kbd>K</kbd> then <kbd>⌘</kbd> (command) + <kbd>V</kbd> 

#### Incremental find
<kbd>⌘</kbd> (command) + <kbd>I</kbd> <br>
Incremental find lets you jump to a place in the doc when you hit enter (cursor goes to that location) or <kbd>esc</kbd> (cursor returns to its original location before the search)

#### Expand selection by tag
<kbd>⇧</kbd> (shift) + <kbd>⌘</kbd> (command) + <kbd>A</kbd> <br>
This command expands your selection to the include the entire contents of a tag, working its way up the DOM each time you press it. Press once for contents of current tag. Press again to include surrounding tags. Press again for contents of parent tag, etc.

#### Expand selection by brackets (JS)
<kbd>^</kbd> (control) + <kbd>⇧</kbd> (shift) + <kbd>M</kbd> <br>
This command expands the selection to brackets in JS files (behaves like expand selection by tag in html files).

#### Expand selection by indentation
<kbd>⇧</kbd> (shift) + <kbd>⌘</kbd> (command) + <kbd>J</kbd>

#### Goto Anything
<kbd>⌘</kbd> (command) + <kbd>P</kbd> <br>
The goto anything command allows you to jump to anything quickly.  It will bring up a dialog showing all of the open files, from which you can select, but you can also use it to jump to different places in any of your files.  For example, if you want to go to a specific line number in the current file, use the keyboard command and then type : + the line number. 

#### Open the command palette
<kbd>⌘</kbd> (command) + <kbd>⇧</kbd> (shift) + <kbd>P</kbd>

#### Multiple cursors
<kbd>⌘</kbd> (command) + click **or** select all lines and press <kbd>⇧</kbd> (shift) + <kbd>⌘</kbd> (command) + <kbd>L</kbd> (split into lines command) <br>
This command creates a multiple editing selection (i.e., adds multiple cursors).

#### Add a matching element to the selection
<kbd>⌘</kbd> (command) + <kbd>D</kbd> 

#### Skip over adding an element to the selection
<kbd>⌘</kbd> (command) + <kbd>K</kbd>

### Plugins
These are my favorite plugins for Sublime Text:
- [Emmet](https://packagecontrol.io/packages/Emmet)
- [ColorPicker](https://packagecontrol.io/packages/ColorPicker)
- [Git Gutter](https://packagecontrol.io/packages/GitGutter)
- [Sidebar Enhancements](https://packagecontrol.io/packages/SideBarEnhancements)
- [FileIcons](https://packagecontrol.io/packages/FileIcons)

### Other Helpful Resources
GA Blog Post: [Sublime Text 3 Tips and Tricks](https://generalassemb.ly/blog/sublime-text-3-tips-tricks-shortcuts/)