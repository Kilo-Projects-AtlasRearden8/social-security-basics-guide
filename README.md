# Social Security Basics

A plain-English, beginner-friendly manual for people filing for Social Security retirement or disability benefits. Step by step: when to apply, what documents you need, how to check your claim status, and the basics of appealing a denial. Includes a printable document checklist you can take with you.

Education only — not legal advice.

Created by **Asdale Dynamics, LLC** (Dylan Asdale, founder — Indiana, formed Oct 2026).

## Who this is for

You don't need to be an expert to file for Social Security. This guide is written for:

* Adults approaching retirement who want to file for retirement benefits
* Working-age adults applying for Social Security Disability Insurance (SSDI) or Supplemental Security Income (SSI)
* Anyone who has never filed a government claim before and finds the official paperwork confusing
* People who want to handle their first application themselves instead of waiting on the SSA 1-800 line or paying an advocate

## What you'll learn

* When to apply for retirement benefits (age 62, full retirement age, or waiting to 70)
* When to apply for disability benefits (SSDI and SSI) and why filing early matters
* The three ways to apply: online at ssa.gov, by phone, or in person
* Which documents to gather, with a printable checklist
* How to check your claim status online instead of waiting on hold
* The four levels of appeal if your claim is denied, and the 60-day deadline for each

## What is inside

* `docs/01-applying.md` — When and how to apply for retirement and disability benefits
* `docs/02-documents.md` — Documents you need, plus a printable document checklist
* `docs/03-status-appeals.md` — How to check claim status and file an appeal
* `site/` — Static HTML versions of all three guides, linked together, with a printable checklist
* `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC

## Usage

Read the manual in your browser or directly in Markdown. Everything works offline — no internet needed once you have the files.

**Option 1 — open the static site in your browser:**

```bash
# From this folder, open the homepage in your default browser
open site/index.html

# On Linux:
xdg-open site/index.html
```

**Option 2 — serve the site locally and browse it:**

```bash
# Python 3 (built into macOS and most Linux systems)
python3 -m http.server 8000

# Then visit: http://localhost:8000/site/index.html
```

**Option 3 — read the Markdown guides directly:**

```bash
# Open any guide in a text editor
less docs/01-applying.md
less docs/02-documents.md
less docs/03-status-appeals.md
```

**Option 4 — run the verification tests:**

```bash
npm test
```

All three guides link to each other with working local links, and the printable checklist appears in both the Markdown and HTML versions.

## Style

This guide is written plain-English, step by step, never condescending — "like a friend would" explain it. It is education only, not legal advice. Rules change and your situation may differ, so always confirm current requirements and deadlines at [ssa.gov](https://www.ssa.gov) or by calling 1-800-772-1213 (TTY 1-800-325-0778).

## Credit

Created by Asdale Dynamics, LLC. Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
