# sketch-first

**sketch-first** is a Claude Code skill. Claude uses it to show, in one picture, what text or a flow description alone cannot make clear.

[한국어](README.ko.md)

<img src="docs/demo_en.gif" width="720" alt="Four sketches in turn: a gym booking flow, four delivery-app options, a bookshop flow, and four desktop options for a crystal-geometry site">

*Made-up apps with example data. The data files in `보기/` are in Korean. For the English sketch, their screen labels were translated.*

## Why use it

- **See the flow in one picture.** Claude draws the order in which screens change. An arrow leaves each button and points to the screen it opens. You see the flow without reading ten lines of text.
- **Fix the plan before the code.** Claude shows the sketch before it builds a screen. A change at the sketch stage leaves no code to redo.
- **Works in the chat.** In the Claude desktop app, the sketch appears in the conversation. Elsewhere, Claude saves the sketch as a PNG file.

## When to use it

1. Before building a screen or a feature, to see the flow first
2. To explain how one screen changes, step by step
3. To compare several options for one screen side by side
4. When there is no earlier example and Claude has to work out a plan alone
5. To see the flow of a task: what is being done now and what comes next

**Work with no screen** is not drawn as screens. Hooks, data flow and servers are examples. For that work, the skill tells Claude to draw a folder tree or a flowchart.

## Install

Pick the line for where you use Claude Code.

1. Terminal on macOS or Linux, or Git Bash:
   ```bash
   git clone https://github.com/octooking-byte/sketch-first ~/.claude/skills/sketch-first
   ```
2. Windows PowerShell:
   ```powershell
   git clone https://github.com/octooking-byte/sketch-first "$HOME\.claude\skills\sketch-first"
   ```
3. Claude desktop app (Code tab) or VS Code: send Claude the sentence below. Then start a new session.
   ```
   Install the skill at https://github.com/octooking-byte/sketch-first
   ```

**Claude, installing this for someone?** Follow [INSTALL.md](INSTALL.md).

### Node.js

**Sketching in the desktop app's chat** needs no other program. Saving a sketch as a PNG needs [Node.js](https://nodejs.org) 22 or later. Tapping through a real screen needs it too. Both jobs also need Edge or Chrome.

1. In a terminal, run `node --version`.
2. If it says "not found" or shows a version below 22, install the LTS version from https://nodejs.org.
3. Close and reopen the terminal, then check again.

## Usage

Ask Claude like this:

```
/sketch-first Sketch the booking flow before you build it.
```

```
/sketch-first Show how the order status screen changes, step by step.
```

Claude reads your code or plan and draws the sketch. **Before building**, Claude asks one question: build it as shown, or fix the flow first. Claude does not build until you answer.

The skill's own instructions are in Korean. Claude follows them in any language. Screen labels use your words, and `D.ui` sets the template's own text (feature 15).

## Features

1. **Screen flow.** Claude shrinks phone (`kind:"phone"`) or desktop (`kind:"desk"`) screens and lays them out in tap order. A numbered arrow leaves the button you press.
2. **Screens off the main flow.** The template puts screens off the main flow (`side:1`) in dashed frames. A settings screen is an example. Claude adds one line that says which screen leads there.
3. **How a screen opens.** A small tag sits next to each screen title. The tag is one of: same view, sheet, new tab, outside site, reload, zoom or push notification. A sheet is a panel that covers part of the screen.
4. **Changed cells.** The template fills cells that change at this step (`on:1`) light red. The legend adds "Changed this step" by itself.
5. **Options side by side.** With `alt:1`, the template puts several options for one screen next to each other. No arrows run between options. Same parts stay in the same place, so only the differences stand out.
6. **Step by step.** With `step:1`, the template shows one screen changing over time. In the chat, you click Back and Next. Each step gets a title and a one-sentence note. Changed parts (`ch:1`) get a red outline.
7. **Note length check.** A step note is one sentence of 40 characters or less. In the chat, a long note turns red. `뽑기.js` stops with exit code 1 and names the steps.
8. **Your own parts.** Built-in parts include photo, box, button, tabs, map and grid. When they cannot show a screen, Claude writes a new part in `const EX`. The template file stays as it is.
9. **Legend for your symbols.** Put the marks your parts use in `legend`. The legend draws them the same way as the sketch.
10. **Fits the width.** The template measures the panel and fits as many screens per row as it can. An 880 px panel holds 4 phones or 2 desktops. The template shrinks long text down to 9 px to fit.
11. **Repeats in one card.** When a screen appears ten times, Claude draws it once. The card name shows the count, like "Question × 10".
12. **Save as a file.** In the skill folder, run `node 뽑기.js 틀_화면흐름.html out.html data.js`. The command writes an HTML file and prints its width and height. Claude then opens the file in Edge or Chrome and takes a PNG.
13. **Tap through a real screen.** In the skill folder, run `node 눌러찍기.mjs <address> <out-folder> <steps.json> [phone|desk]`. The command opens the page without a window, taps each step and saves screenshots. Claude draws from those screenshots, not from memory.
14. **One question before building.** Claude ends the sketch with one question: build it as shown, or fix it. If you fix the flow, Claude shows a new sketch.
15. **Template text in your language.** The template writes the legend, the Back and Next buttons and the long-note warning itself. It also writes the labels a screen reader reads. This text is Korean by default. Add `D.ui` to `const D` to change it. An example is `ui:{tap:"Tap order",chg:"Changed this step",prev:"Back",next:"Next"}`. `SKILL.md` lists all nine keys. Screen labels in your data stay in your own words.

`보기/` holds **five example data files**: one gym booking flow, two delivery-app sketches and two crystal-geometry desktop sketches. Crystal geometry is the study of crystal shapes. The data built into the template is a bookshop flow.

## Troubleshooting

- **`node: command not found` or `WebSocket is not defined` appears.** Install Node.js 22 or later (see [Node.js](#nodejs)).
- **`틀에서 const D 자리를 못 찾음` appears.** It means "could not find the const D spot in the template". The data spot in the template file changed. Download `틀_화면흐름.html` again.
- **`뽑기.js` shows `SyntaxError` or `ReferenceError`.** Your data file has a typo. It must contain `const D={…};`. The screens list must end in `]};`. Helper constants before it are fine.
- **`설명이 없거나 한 문장 40자를 넘는 장` appears.** It means "a step has no note, or its note is over 40 characters". Shorten the `note` of each named step to one sentence of 40 characters or less.
- **`브라우저를 못 찾음` appears.** It means "browser not found". Set the `BROWSER` environment variable to the full path of Chrome or Edge.
- **`\` shows as `₩` in the PNG.** Korean Windows fonts draw `\` as `₩`. Use `/` in labels.

## How it works

- `SKILL.md` tells Claude when to sketch and how to draw.
- `틀_화면흐름.html` is the template. Claude changes only the `const D` data and the `const EX` parts at the top.
- In the desktop app, Claude passes the filled template to its in-chat visual tool.
- Elsewhere, `뽑기.js` runs the template in Node.js and writes one HTML file. Then Edge or Chrome turns the file into a PNG.
- `눌러찍기.mjs` starts Edge or Chrome with a temporary profile and drives it through a port on your own computer. When the job ends, it closes the browser and deletes the profile. It does the same when it stops on an error.
- This skill sends nothing outside your computer. Details are in [SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE](LICENSE).
