# Package Sort

A React + Vite + TypeScript app that categorizes packages by volume and mass (STANDARD, SPECIAL, or REJECTED). The bulk of the initial build was made via an AI prompt with Cursor, starting in plan mode, and detailed in `./starting_instructions.md`, leaving time for review and improving on the UI. ✨ It follows the specifications [listed here](https://thoughtfulautomation.notion.site/Core-Engineering-Technical-Screen-b61b6f6980714c198dc49b91dd23d695).

## Node version (NVM)

This project requires **Node.js 22+** (for Vite 7, Vitest 4, and related tooling). The version is specified in [`.nvmrc`](.nvmrc) so [nvm](https://github.com/nvm-sh/nvm) can enforce it.

### First-time setup

1. **Install nvm** (if you don’t have it): follow [nvm’s install instructions](https://github.com/nvm-sh/nvm#installing-and-updating).

2. **Install and use the correct Node version** in this repo:

   ```bash
   nvm install    # installs the version from .nvmrc (Node 22)
   nvm use        # switches to that version in this shell
   ```

3. **Optional: auto-switch when you `cd` into the project**  
   Add this to your shell profile (e.g. `~/.bashrc` or `~/.zshrc`):

   ```bash
   # NVM: use .nvmrc when entering a directory that has one
   autoload -U add-zsh-hook
   load-nvmrc() {
     local nvmrc_path=".nvmrc"
     if [ -f "$nvmrc_path" ]; then
       nvm use
     fi
   }
   add-zsh-hook chpwd load-nvmrc
   load-nvmrc
   ```

   (For Bash, see [nvm’s “Deeper Shell Integration”](https://github.com/nvm-sh/nvm#deeper-shell-integration).)

4. **Confirm Node version** (optional):

   ```bash
   node -v   # should be v22.x.x
   ```

Then run `npm install` and use the app as described below.

## Installation

```bash
npm install
```

## Running the app

```bash
npm run dev
```

Then open the URL shown in the terminal (typically http://localhost:5173).

## Running tests

```bash
npm run test
```

To run tests in watch mode:

```bash
npm run test:watch
```

## Type-checking

```bash
npm run typecheck
```

## Linting

```bash
npm run lint
```

## Formatting

```bash
npm run format
```

Formats source files with Prettier.

## Calling the sort function from the terminal

You can run the **sort** logic from the CLI (metric only: dimensions in cm, mass in kg):

```bash
npm run sort -- <width> <height> <length> <mass>
```

**Example:**

```bash
npm run sort -- 10 10 10 10
# STANDARD

npm run sort -- 100 100 100 20
# REJECTED
```

- **Arguments (in order):** width (cm), height (cm), length (cm), mass (kg).
- **Output:** One of `STANDARD`, `SPECIAL`, or `REJECTED` (printed to stdout).
- **Errors:** Invalid or missing arguments print a message to stderr and exit with code 1.

## Sort function

The core `sort` function (in `src/lib/sort.ts`) takes package dimensions in cm and mass in kg, and returns one of:

- **STANDARD** — neither bulky nor heavy
- **SPECIAL** — bulky or heavy (but not both)
- **REJECTED** — both bulky and heavy

Rules: volume = width × height × length (cm³); _bulky_ = volume ≥ 1,000,000 or any dimension ≥ 150 cm; _heavy_ = mass ≥ 20 kg.

## Single-page app

The app includes a form (Metric/Imperial toggle, width, height, length, mass) and a results table. Values are always converted to metric before calling the sort function. The table shows results in the currently selected unit (metric or imperial); toggling the unit updates the table display. Results are kept in memory only and are lost on refresh.

## Polish

Code has been reviewed for refactors, accessibility (labels, ARIA, keyboard support, color + icons for categories), and edge cases (e.g. table pagination reset when results are cleared). Run `npm run lint`, `npm run typecheck`, and `npm run test` to verify.
