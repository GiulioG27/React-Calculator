# Row Calculator

A React calculator built for a frontend interview exercise. Add a row for each number, choose whether to add or subtract it, and see the total update as you edit. Disable a row to exclude it from the total without losing its value, or delete it to remove it entirely.

| Operation | Value | Included |
| --------- | ----: | -------- |
| Add       |    12 | Yes      |
| Subtract  |     5 | Yes      |
| Add       |    20 | No       |

**Result: 7**

## How it works

The app keeps the rows in React state. Each row has an ID, a sign, a value, and an enabled or disabled status. The calculator derives the total from the enabled rows on each render, so editing, toggling, and deleting rows all update the same calculation.

Built with React, Vite, and Bootstrap.

## Run locally

From the project directory, with Node.js 24 and npm installed:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. If PowerShell blocks the npm script, use `npm.cmd` in place of `npm`.
