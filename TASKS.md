# TASKS.md

Checklist of features and fixes for the portfolio site. See [AGENTS.md](./AGENTS.md) for how to claim and check off tasks.

## Layout & design
- [ ] Make the whole site work and look good on every screen size, including phones: navbar, home page, project grid, modals, footer, and phones held sideways (claimed: claude-responsive, 2026-12-02)

## Accessibility
- [ ] Give the home page profile photo (`assets/me.jpg`) `alt` text
- [ ] Fix the task app carousel's image `alt` text: most slides are labelled "Dashboard" or "Analytics" instead of the screen they show
- [ ] Give the footer's GitHub and LinkedIn icon buttons accessible names (`aria-label`)
- [ ] Give the modal close buttons accessible names (`aria-label="Close"`)

## Housekeeping
- [ ] Add `rel="noopener"` to the external links that open in a new tab (footer GitHub/LinkedIn and the repo links in the modals)
