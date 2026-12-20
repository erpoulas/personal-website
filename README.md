# erpoulas.com

My portfolio site, with web apps, 3D animation, fabrication and data science projects.

**[Visit the site](https://erpoulas.com)**

![The Mindful Planner, the featured project on the site](assets/covers/mindful-planner.jpg)

## How it's built

- **HTML, CSS and JavaScript** with Bootstrap 5.3
- **Jekyll on GitHub Pages**, which rebuilds the site on every push to `main`
- **No build tools or packages to install**

## Details

- Projects open instantly on the same page, with a small grid for jumping to any other one
- Each project has its own link, such as [erpoulas.com/projects.html#sorted](https://erpoulas.com/projects.html#sorted)
- Embedded demos and videos only load while their project is open, so the page stays fast
- It can be used with a keyboard or a screen reader, and no video or slideshow starts by itself
- It prints as a short handout, or as a single project when one is open
- The layout works from 320px-wide phones up to wide desktops

## Where things are

| Path | What it holds |
|---|---|
| `index.html`, `projects.html` | The two pages |
| `_data/projects.yml` | The list of projects that the projects page is built from |
| `_includes/` | The navbar, footer and page head that both pages share, and each project's story |
| `styles.css`, `script.js` | Styles and behavior |
| `assets/` | Images |
| `sketches/` | p5.js sketches shown on the projects page |
| `demos/` | The clickable Sorted demo |
