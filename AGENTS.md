# AGENTS.md

Guidance for AI coding agents working in this repo.

## Project at a glance

This is Erasmia Poulassichidis's personal portfolio site, served at **erpoulas.com** (see `CNAME`). It is a small static site built by **GitHub Pages with Jekyll**: every push to `main` rebuilds and redeploys the live site within a minute or two. There is no local build step, no package manager and no test suite.

- **Pages:** `index.html` (home: heading, photo, short intro) and `projects.html` (a grid of picture cards with a bigger featured one; clicking a card swaps the grid for that project, without reloading, beside a small grid for jumping to any other). Each project has its own address, like `projects.html#sorted`.
- **Projects:** `_data/projects.yml` is the one list of projects. `projects.html` loops over it to build the grid, the small grid and each project (`_includes/project.html`, with picture slides from `_includes/slides.html`). Each project's story is in `_includes/projects/<slug>.html`.
- **Badges:** `_data/badges.yml` lists the badges visitors can filter by, and each project names its own under `badges`. `_includes/badge-filter.html` is used above the big grid and beside the small one, and `script.js` keeps the two in step. The previous and next links above an open project follow the chosen badge too.
- **Shared pieces:** `_includes/head.html` (meta tags, fonts, Bootstrap, scripts, analytics), `_includes/nav.html` and `_includes/footer.html`. Pages pull them in with `{% include ... %}`. Each page starts with Jekyll front matter (`title:`), which `head.html` uses for the `<title>`.
- **Stack:** plain HTML, [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/) loaded from a CDN, one stylesheet (`styles.css`) and one script (`script.js`). Analytics: GoatCounter and Umami (both in `head.html`).
- **Styles:** `styles.css` starts with design tokens (`--brand-blue`, `--bg-cream`, the fonts...). Reuse them instead of hard-coding colours or fonts. Display fonts ("Seriously Nostalgic" and its italic) load from showit.co; body text is Archivo from Google Fonts.
- **Scripts:** `script.js` keeps `--footer-height` in sync with the fixed footer, opens and closes projects when the address changes, and loads iframes (YouTube, p5.js, live demos) only while their project is open. Put embeds in `data-src`, not `src`, so they don't load with the page and stop playing when the project closes.
- **Assets:** images live in `assets/`.
- **p5.js sketches:** `sketches/<name>/` holds copies of the p5.js editor sketches shown on the projects page (`index.html` plus `sketch.js`), so they embed without the editor's header bar. Each draws on a fixed 400×400 canvas, and `.sketch-frame` scales it to fit. If a sketch changes in the editor, copy its `sketch.js` over again.
- **Sorted demo:** `demos/sorted/` is a small plain-JavaScript walk through the Sorted Mac app. `recording.js` holds real results recorded from the app, so don't edit the AI's answers by hand.
- `_config.yml` keeps repo-only files (`AGENTS.md`, `TASKS.md`) out of the published site. Add any new Markdown or notes file to its `exclude` list, or GitHub Pages will publish it as a page.

### Adding a project
1. Make a cover image in `assets/covers/`: a screenshot, video frame or the artwork itself, as a 16:9 JPEG at 1440×810 (1920×1080 for the featured project) so it stays sharp on high-resolution screens. Take screenshots at 2× pixel density, and put portrait images on a blurred copy of themselves, like `waterbottle-poster.jpg`.
2. Add the project to `_data/projects.yml`. The comment at the top explains each field.
3. Write its story in `_includes/projects/<slug>.html`: one `<section>` per heading, with an `<h2>` and one or more `<p>`. The file must exist or the site won't build.
4. The grid is made for 13 projects: the featured card takes the space of four, so 13 fill the rows evenly. With a different number, check for gaps at the end.

### Accessibility and printing
- Every picture needs `alt` text, every icon-only button or link an `aria-label`, and every iframe a `title`. No video or slideshow should start by itself.
- Everything must work with the keyboard alone, with a visible outline on whatever is selected.
- The `@media print` rules at the end of `styles.css` print the projects page as a short handout, or one project when it is open. Check both (Cmd+P or Ctrl+P) after changing the layout.

### Screen sizes
The site must work **and look good** from a 320px-wide phone up to a wide desktop. Bootstrap's breakpoints are used throughout (`sm` 576px, `md` 768px, `lg` 992px, `xl` 1200px). Phone styles for the projects page sit right after its other styles in `styles.css`; the rest are grouped near the bottom, above the print styles. Hover-only effects go inside `@media (hover: hover)` so they don't stick after a tap on a touchscreen.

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
- Check every change at phone (375px and 320px wide), tablet (about 820px) and desktop (about 1440px) widths, plus a phone held sideways (about 812 × 375). Open the projects you touched as well.
- Jekyll isn't installed on this machine. To preview, either push to a branch and look at it some other way, or render the pages yourself with a Liquid library such as `liquidjs` (with `jekyllInclude` on, and `_data/projects.yml` passed in as `site.data.projects`) and screenshot them with headless Chrome. Headless Chrome on Windows won't make its window narrower than about 500px, so to test phone widths load the page in a fixed-width `<iframe>` inside a wider window.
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
