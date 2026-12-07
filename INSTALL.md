# Installing sketch-first (for Claude)

Someone asked you to install this skill. It is a folder of files. There is nothing to build.

## 1. Clone it into the skills folder

Bash (macOS, Linux, Git Bash on Windows):

```bash
git clone https://github.com/octooking-byte/sketch-first ~/.claude/skills/sketch-first
```

PowerShell:

```powershell
git clone https://github.com/octooking-byte/sketch-first "$HOME\.claude\skills\sketch-first"
```

If that folder already exists, stop and ask the person before you change it.

Check that `~/.claude/skills/sketch-first/SKILL.md` exists and that its front matter (the block between the first two `---` lines) has `name: sketch-first`.

## 2. Check Node.js

Run `node --version`.

- 22 or later: nothing to do.
- Missing or below 22: do not install it yourself. Tell the person that saving sketches as PNG files and tapping through real screens need Node.js 22 or later from https://nodejs.org (the LTS version). Sketches in the desktop app's chat work without it.

## 3. Tell the person

- Start a new session. The skill loads there.
- Use it with `/sketch-first` when a flow or an explanation is hard to follow as text, or before Claude builds a screen.

Do nothing else: no other downloads, no settings changes.
