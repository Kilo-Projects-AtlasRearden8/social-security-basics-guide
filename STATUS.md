STATUS.md — Social Security Basics Guide

What was built
--------------
A beginner manual for people filing for Social Security retirement or disability benefits, created by Asdale Dynamics, LLC. It explains when to apply, what documents are needed, how to check claim status, and appeal basics, with a printable document checklist. Education only — not legal advice. Written plain-English, step by step, never condescending.

Files in the project
--------------------
- idea.md — quality-gate idea record (VERDICT: BUILD)
- README.md — project overview with Usage section, copy-paste commands, Who this is for, What you'll learn, Style, Credit, License
- LICENSE — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- package.json — npm project with `npm test` script
- test/validate.mjs — offline test suite (node --test), 15 tests
- docs/01-applying.md — when and how to apply for retirement and disability benefits
- docs/02-documents.md — documents needed and printable checklist
- docs/03-status-appeals.md — checking claim status and the four appeal levels
- site/index.html — static site homepage
- site/applying.html — HTML version of the applying guide
- site/documents.html — HTML version of the documents guide with printable checklist
- site/status-appeals.html — HTML version of the status and appeals guide
- site/style.css — shared stylesheet for the static site

How to run it
-------------
1. Open site/index.html in any web browser (works offline, no internet needed).
2. Or serve locally: python3 -m http.server 8000, then visit http://localhost:8000/site/index.html
3. Or read the Markdown guides directly in docs/.
4. Print the checklist from docs/02-documents.md or site/documents.html.
5. Run verification: npm test

Verification results
--------------------
- `npm test` (node --test): 15 tests, 15 pass, 0 fail.
- Tests cover: required files exist, README Usage section with copy-paste commands, exact LICENSE copyright line "Copyright (c) 2026 Asdale Dynamics, LLC", README credits Asdale Dynamics, LLC, docs contain 3000+ words total (3,768), no stubs/TODOs/placeholders, working local links in docs and site HTML, stylesheet present, site credits Asdale Dynamics, LLC, each doc has the not-legal-advice disclaimer, each doc includes the SSA phone number (1-800-772-1213), documents guide has a printable checklist with checkboxes, applying guide covers when to apply and full retirement age, status and appeals guide covers the 60-day deadline and all appeal levels.

Known gaps
----------
- Content reflects U.S. Social Security rules as understood at time of writing; rules change, so readers must confirm at ssa.gov or 1-800-772-1213.
- No SSI-specific appeal form details beyond a note; SSI-specific steps confirmed at ssa.gov.
- Static HTML was hand-written from the Markdown; future edits should be mirrored in both docs/ and site/.
- Not legal advice; no attorney or representative review performed.
