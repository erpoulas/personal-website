# AGENTS.md

Guidance for AI coding agents working in this repo.

## Project at a glance

This is Erasmia Poulassichidis's personal portfolio site, served at **erpoulas.com** (see `CNAME`). It is a small static site built by **GitHub Pages with Jekyll**: every push to `main` rebuilds and redeploys the live site within a minute or two. There is no local build step, no package manager and no test suite.

- **Pages:** `index.html` (home: heading, photo, short intro) and `projects.html` (a wide featured card for The Mindful Planner, then a grid of project cards with a cover image, title, short description and tags; clicking anywhere on a card opens a Bootstrap modal with the project's video, live demo, image carousel or poster).
- **Shared pieces:** `_includes/head.html` (meta tags, fonts, Bootstrap, scripts, analytics), `_includes/nav.html` and `_includes/footer.html`. Pages pull them in with `{% include ... %}`. Each page starts with Jekyll front matter (`title:`), which `head.html` uses for the `<title>`.
- **Stack:** plain HTML, [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/) loaded from a CDN, one stylesheet (`styles.css`) and one script (`script.js`). Analytics: GoatCounter and Umami (both in `head.html`).
- **Styles:** `styles.css` starts with design tokens (`--brand-blue`, `--bg-cream`, the fonts...). Reuse them instead of hard-coding colours or fonts. Display fonts ("Seriously Nostalgic" and its italic) load from showit.co; body text is Archivo from Google Fonts.
- **Scripts:** `script.js` keeps `--footer-height` in sync with the fixed footer, and loads modal iframes (YouTube, p5.js, the Mindful Planner demo) only while their modal is open. Put embeds in `data-src`, not `src`, so they don't load with the page and stop playing when the modal closes. It also adds the "Previous / Next" buttons to the bottom of each project modal, following the order of the cards on the page, so never write those by hand.
- **Assets:** images live in `assets/`.
- **3D models:** the espresso cups popup uses [`<model-viewer>`](https://modelviewer.dev/) with `.glb` files in `assets/cups/` (exported from Blender and cut to about 24,000 faces). `script.js` loads the viewer from a CDN when the popup first opens, and each model when its slide comes up, so put models in `data-src`, not `src`. The image inside each viewer shows until its model loads.
- **p5.js sketches:** `sketches/<name>/` holds copies of the p5.js editor sketches shown in the projects popup (`index.html` plus `sketch.js`), so they embed without the editor's header bar. Each draws on a fixed 400×400 canvas, and `.sketch-frame` scales it to fit. If a sketch changes in the editor, copy its `sketch.js` over again.
- `_config.yml` keeps repo-only files (`AGENTS.md`, `TASKS.md`) out of the published site. Add any new Markdown or notes file to its `exclude` list, or GitHub Pages will publish it as a page.

### Adding a project
1. Add a card to the grid in `projects.html` (copy an existing `.col` block). Keep the description to one or two lines and give it two or three tags (`.project-tags`): what kind of project it is first (Web app, Animation...), then the main tools.
2. Give the card a cover image in `assets/covers/`: a screenshot, video frame or the artwork itself, as a 16:9 JPEG at 1440×810 so it stays sharp on high-resolution phone screens. Take screenshots at 2× pixel density, and put portrait images on a blurred copy of themselves, like `waterbottle-poster.jpg`. Add `width`/`height`, `loading="lazy"` and `alt` text.
3. The card's title link (`.stretched-link`) is what makes the whole card clickable. Its `href` and `data-bs-target` must match the modal's `id`.
4. Add its modal below the grid, with that unique `id`. Use the same `modal-dialog` classes as the other modals (`modal-lg modal-dialog-centered modal-fullscreen-sm-down`) so it goes full-screen on phones.
5. Videos and other embeds go in a `.ratio` wrapper with `data-src`. Images get `alt` text and `loading="lazy"`.

### Screen sizes
The site must work **and look good** from a 320px-wide phone up to a wide desktop. Bootstrap's breakpoints are used throughout (`sm` 576px, `md` 768px, `lg` 992px, `xl` 1200px). Phone-specific styles are grouped at the bottom of `styles.css`. Hover-only effects go inside `@media (hover: hover)` so they don't stick after a tap on a touchscreen.

## Working agreements

### Task list (TASKS.md)
- [TASKS.md](./TASKS.md) is the checklist of features and fixes. Read it before starting work.
- If the user asks for work that isn't in TASKS.md, first check that nothing similar is already there. If a match turns up, add to that task instead of making a duplicate. Otherwise add a new `[ ]` line in the matching section.
- Only start a task that has no `(claimed: ...)` on its line. Claim it **before** writing code by adding `(claimed: <agent label>, <date>)`, for example `(claimed: agent-1, 2026-12-02)`. Use the label the user gave you, or a short description of your session if they gave none. Commit the claim on its own.
- When a task is finished and committed, check it off (`[ ]` to `[x]`), remove the claim and add the commit hash, for example `(done: 14f9e51)`.
- A claim more than 2 days old may have been abandoned. Ask the user before taking it over.
- Don't check off, re-word or remove a task someone else claimed unless the user asks.

### Checking your work
There are no automated tests, so look at the result:
- Check every change at phone (375px and 320px wide), tablet (about 820px) and desktop (about 1440px) widths, plus a phone held sideways (about 812 × 375). Open the modals you touched as well.
- Jekyll isn't installed on this machine. To preview, either push to a branch and look at it some other way, or render the pages yourself by pasting the `_includes` files into the pages (only `{% include %}`, `{{ page.title }}` and the `{% if page.url == ... %}` in `nav.html` need handling) and screenshot them with headless Chrome. Headless Chrome on Windows won't make its window narrower than about 500px, so to test phone widths load the page in a fixed-width `<iframe>` inside a wider window.
- Keep anything you generate for previews (rendered pages, screenshots, scripts) outside the repo.

### Git
- **Never add Claude/Anthropic attribution** to commit messages or pull request descriptions: no `Co-Authored-By: Claude ...` trailer, no "Generated with Claude Code" line, nothing similar. Author commits as the user only.
- Work goes straight to `main`, which is what the live site is built from.
- **Pushing to `main` redeploys erpoulas.com**, so only push when the user says to. Before pushing, run `git pull --rebase` so your commits sit on top of anything new.
- Before starting work, run `git fetch` and check `git log HEAD..origin/main` for changes you don't have yet.
- Keep commits small: one change or one feature per commit.
- Commit messages follow the existing history: a short, capitalised summary in the imperative mood with no trailing period (`Add The Mindful Planner project card with live demo embed`). Add a body when the *why* isn't obvious from the summary.
- Stage files by name. Don't use `git add -A`, `git add .` or `git commit -a`.

### Design principles
- **Keep the look.** The palette (brand blue on cream), the gradient image in the nav and footer, the display fonts and the pill-shaped buttons are deliberate. Change them only when the task asks.
- **KISS:** pick the simplest thing that works. Bootstrap classes first, a few lines of `styles.css` second, JavaScript last.
- **DRY:** reuse the design tokens and existing classes instead of repeating values.
- No unrequested cleanup. Change only what the task needs; note anything else you spot as a new line in TASKS.md.

### Safety and boundaries
- Don't read files outside this repo directory without asking first.
- Don't add or change analytics, tracking or third-party scripts without asking.

### Process and communication
- After finishing a task, recap any real bugs or difficulties you hit and how you fixed them, and show (or describe) how the change looks on a phone and on desktop.
- Explain things plainly, define terms the first time you use them, and say *why*, not just *what*.
