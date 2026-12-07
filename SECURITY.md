# Security policy

## Supported versions

Only the latest version on `main` gets fixes. To update, run `git pull` in the skill folder.

## Reporting a vulnerability

Please do not open a public issue. Use the private report form instead:
https://github.com/octooking-byte/sketch-first/security/advisories/new

If that page does not open, open an issue titled "Security contact" with no details, and the maintainer will reply with a private way to send them.

Include what you ran, what happened, and your Node.js version. Expect a first reply within 7 days.

## What the project runs

- `뽑기.js` reads the template and your data file, then writes one HTML file. It runs the template's own drawing code inside Node.js. Only pass it data files you wrote or trust.
- `눌러찍기.mjs` starts Edge or Chrome without a window, with a new empty profile in your temp folder. It opens the address you give, taps the steps in your steps file, and saves screenshots to the folder you name. It talks to the browser on a local port (9300 to 9799). It turns on `--allow-file-access-from-files`, so a local `file://` page you open can read other local files; open only pages you trust. It closes the browser and deletes the profile when it ends, also after an error.
- Nothing in this project sends data anywhere. The browser only loads the address you pass in.
