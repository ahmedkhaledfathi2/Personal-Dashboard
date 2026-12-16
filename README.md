# Personal Dashboard

A personal dashboard built with plain HTML, CSS and JavaScript — no build step, no framework.

## What it does

- **Projects** — cards for the real projects, each with a screenshot taken from the live site. Click a card for details, tech tags and links.
- **Skills** — a radar chart (Chart.js) of a self-assessed skill level.
- **Digital status** — GitHub account stats and a live local clock.
- **Weekly progress** — bars drawn from the focus sessions you actually recorded this week (60 focused minutes fills a day).
- **Goals** — add and tick off goals, saved in the browser.
- **Notes** — a small rich-text note pad that saves as you type.
- **Focus timer** — 25/45 minute sessions, with a history of past sessions.
- **Timeline** — project milestones.
- **Theme** — light/dark, an accent colour picker, and Arabic/English switching.

Everything the user creates (goals, notes, sessions, theme, colour, language) is stored in `localStorage`. There is no backend.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Markup and panel layout |
| `style.css` | All styling, including the mobile layout |
| `script.js` | Behaviour: chart, timer, goals, notes, clock, progress, theme, language |
| `projects.js` | Project data and the timeline entries |
| `translations.js` | Arabic and English strings |
| `assets/shots/` | Project screenshots (800×500) |
| `assets/favicon.svg` | Favicon |

## External dependencies

Loaded from a CDN at runtime: Chart.js, Font Awesome, and the Inter webfont. The GitHub stats panel calls the public GitHub API from the browser.
