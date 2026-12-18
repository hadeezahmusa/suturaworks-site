# Events platform

A registration and event-day system for member organisations. People register
and pay by bank transfer, get an emailed ticket and join a lobby and team room on
their phones. On the day the team runs check-in, seating, a timed team challenge,
judging, a projector screen and certificates from one admin portal.

Every event is set up from **one file**, `site/event.config.js`. Names, dates,
prices, wording and colours all live there, and any feature can be switched off.
No code changes are needed to run a different kind of event.

## What is in this folder

| Folder | What it is |
|---|---|
| `site/` | The public pages: registration, the team app (`my/`), the stage screen, briefs, judges' scoring and feedback. Plain HTML, CSS and JavaScript with no build step. |
| `site/event.config.js` | The settings for your event. Start here. |
| `site/theme.css` | Colours and fonts for the public pages. |
| `worker/` | The server: a Cloudflare Worker with a D1 database and KV storage. It also serves the admin portal at `/admin`. |
| `worker/schema.sql` | Creates every table the platform needs, empty. |
| `demo/` | Made-up people for trying the platform locally. Never load this into a live database. |
| `docs/` | Setup, configuration, styling and module guides. |

## Start here

1. [docs/SETUP.md](docs/SETUP.md) puts it online: Cloudflare, the database, email and hosting the pages.
2. [docs/CONFIGURE.md](docs/CONFIGURE.md) walks through `event.config.js` for a new event.
3. [docs/MODULES.md](docs/MODULES.md) says what each switchable feature does.
4. [docs/STYLING.md](docs/STYLING.md) covers logos, colours, fonts and the printed material.

## Running the tests

```
cd worker
node --test test/*.mjs
```

## Licence

Copyright 2026 Sutura Works Limited. This software is licensed, not sold. See
[LICENCE.md](LICENCE.md). The bundled third-party libraries and fonts keep their
own licences, which are in `site/vendor/`.
