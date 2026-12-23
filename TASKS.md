# TASKS.md

Checklist of features and fixes for the portfolio site. See [AGENTS.md](./AGENTS.md) for how to claim and check off tasks.

## Layout & design
- [x] Make the whole site work and look good on every screen size, including phones: navbar, home page, project grid, modals, footer, and phones held sideways (done: 4a0f543)
- [x] Fit the p5.js sketches in the projects popup: they are fixed 400x400 canvases shown in 16:9 boxes, so they sit off-centre on desktop and get cut off on phones (done: d7c1a9b)
- [x] Redesign the project cards: a cover image on every card, the whole card clickable (no "View" button), short tags under each title, and The Mindful Planner as a wide featured card at the top (done: bfe0cc2)
- [x] Make the project cover images sharp: The Mindful Planner's was captured at 1x and looks pixelated, and the others are too small and too compressed for high-resolution screens (done: b7d341b)
- [x] Add "Previous / Next" buttons to the project popups so visitors can flip through projects without closing them (done: ebcc123)
- [x] Update The Mindful Planner cover image to show the app's new design (done: 0e9401f)
- [x] Add a pixel art favicon with my initials (done: 79a5900)
- [x] Add a preview image and description for when the site is shared on LinkedIn and elsewhere (done: 971dab1)
- [ ] Keep a copy of the Unsplash nav and footer photo in `assets/` and show it when the Unsplash one doesn't load (claimed: footer-image session, 2026-12-23)

## Projects
- [x] Add three projects from the Form class: Stackable Pillow Ottoman, Trojan Horsey and the espresso cups (done: 4dcbb40, d49ca76, f6d06cf)
- [x] Update The Mindful Planner's repo link to the renamed repo (done: 81f3d0b)
- [x] Add photos of the finished ottoman to its popup (done: 5333233)
- [x] Turn the espresso cups into 3D models you can rotate, and drop the Heart cup (done: 1b92b8c)
- [x] Go back to still images for the espresso cups (the 3D models were removed) (done: 1830f64)
- [x] Add Relay, the CS capstone project (done: da0a32a)
- [x] Put the two animations first in the project grid (done: 9d5d5c6)
- [x] Show the new design of the Spruce task app: cover, screenshots and description (done: c7d5fb6)
- [x] Add the Spruce live demo to its popup once the app is online (done: a18ddde)
- [x] Add the Galton board once its update is finished (done: 1846f3f)
- [x] Say that the Galton board was an undergraduate research project (done: f6ba71c)
- [x] Show the Galton board first, then the task app, then p5.js (done: 1088375)
- [x] Add the quantum portfolio project, with a chart and a corrected notebook (done: e733124)
- [x] Add a "Computer fabrication" tag to the Stackable Pillow Ottoman card (done: 84b7320)
- [x] Link the quantum project popup to its own GitHub repo and slides (done: a9614d8)
- [x] Add the QAOA pick, a title and clearer labels to the quantum project graphs (done: 4b13409)
- [x] Say that the Waterbottle Pitch Poster was designed in Photoshop (done: 2db6a5c)
- [x] Add the Sorted Mac app once it is cleaned up and on GitHub, maybe with a simulated demo visitors can click through (done: 0b8afb2)
- [x] Add badges that filter the projects, above the big grid and beside the small one (done: 737678f)
- [x] Rethink how the projects are displayed, after the projects above are added (done: 45135fe)
- [x] Replace the "All projects" button beside an open project with a Back link in the display font (done: 86937de)
- [x] Bring back previous and next links, above the open project's title, with more space under the navbar (done: 24d7055, 3a51add)
- [x] Swipe left or right to move between projects on touchscreens (done: de9393d)
- [x] Start Relay with its demo and put the screenshots last, like the task app (done: aaa61c3)
- [x] List the live site beside the GitHub link for every project that has one (done: 6b088ec)
- [ ] Embed Relay's demo instead of linking to it, if the Relay team lets erpoulas.com frame their site: then remove `new_tab` in `_data/projects.yml`

## About & resume
- [ ] Write more about me and my interests on the home page
- [x] ~~Add the updated resume as a PDF~~: decided not to put the resume on the site, as it feels too personal (2026-12-20)

## Accessibility
- [x] Give the home page profile photo (`assets/me.jpg`) `alt` text (done: c03a4d9)
- [x] Fix the task app carousel's image `alt` text: most slides are labelled "Dashboard" or "Analytics" instead of the screen they show (done: 58cbfee)
- [x] Give the footer's GitHub and LinkedIn icon buttons accessible names (`aria-label`) (done: c03a4d9)
- [x] Give the modal close buttons accessible names (`aria-label="Close"`) (done: 45135fe)
- [x] Make the whole site easy to use with a keyboard or screen reader: skip link, visible focus, named videos, nothing that moves or plays by itself (done: c03a4d9)

## Printing
- [x] Make the pages print well: whole cards, no missing pictures, and one project at a time when a project is open (done: 26bb999)

## Housekeeping
- [x] Add `rel="noopener"` to the external links that open in a new tab (footer GitHub/LinkedIn and the repo links in the modals) (done: c03a4d9, 45135fe)
- [x] Add a README for people who find the repo on GitHub (done: 0103c26)
