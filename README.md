# Social Security Basics

A plain-English beginner manual for people filing for Social Security retirement or disability benefits. Step by step: when to apply, documents needed, how to check claim status, and appeal basics. Includes a printable document checklist. Education only — not legal advice.

Created by **Asdale Dynamics, LLC** (Dylan Asdale, founder — Indiana, formed Oct 2026).

## What is inside

* `docs/01-applying.md` — When to apply for retirement and disability benefits, and the three ways to file
* `docs/02-documents.md` — Documents needed plus a printable document checklist
* `docs/03-status-appeals.md` — How to check claim status and the four levels of appeal
* `site/` — Static HTML versions of all three guides, linked together, with a printable checklist
* `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC

## Usage

Read the manual in your browser or directly in Markdown.

**Option 1 — open the static site in your browser:**

```bash
# From this folder, open the homepage in your default browser
open site/index.html

# On Linux:
xdg-open site/index.html

# On macOS:
open site/index.html
```

**Option 2 — serve the site locally and browse it:**

```bash
# Python 3 (built into macOS and most Linux systems)
python3 -m http.server 8000

# Then visit: http://localhost:8000/site/index.html
```

**Option 3 — read the Markdown guides directly:**

```bash
# View the guides with any Markdown reader, or just open them in a text editor
less docs/01-applying.md
less docs/02-documents.md
less docs/03-status-appeals.md
```

**Option 4 — run the verification tests:**

```bash
npm test
```

All three guides link to each other with working local links (for example, `02-documents.md` links to `01-applying.md` and `03-status-appeals.md`).

## Who this is for

Adults filing for Social Security retirement benefits, and working-age adults applying for SSDI or SSI, who want a free, beginner-friendly, printable guide before calling the SSA 1-800 line or paying an advocate.

## What this is not

This guide is general education only. It is not legal advice, and it is not a substitute for the Social Security Administration or a qualified representative. Rules change. Confirm current requirements and deadlines at [ssa.gov](https://www.ssa.gov) or by calling 1-800-772-1213 (TTY 1-800-325-0778).

## Credit

Created by Asdale Dynamics, LLC. Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
