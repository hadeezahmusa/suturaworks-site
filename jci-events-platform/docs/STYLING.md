# Styling

The platform ships with a plain, neutral look and placeholder logos, so it can
carry any organisation's brand. There are four places to change.

## 1. Logos and icons: `site/assets/`

Replace these files, keeping the same names and roughly the same proportions:

| File | Used for | Suggested size |
|---|---|---|
| `org-logo.png` | Your organisation's logo on light backgrounds | 600 px wide, transparent |
| `org-logo-white.png` | The same logo in white, for dark headers, emails and PDFs | 600 px wide, transparent |
| `event-logo.png` | The event's own mark on light backgrounds | 600 px wide, transparent |
| `event-logo-white.png` | The event mark in white | 600 px wide, transparent |
| `favicon.png` | The browser tab icon | 64 × 64 |
| `app-180.png`, `app-192.png`, `app-512.png` | The phone app icon when people add the team app to their home screen | Square, at those sizes |
| `app-badge.png` | The small icon on phone notifications | 96 × 96, white on transparent |
| `og-card.png` | The preview picture when the link is shared on WhatsApp or social media | 1200 × 630 |

If your event has no logo of its own, put your organisation's logo in both pairs.

Emails load the white logos from your public site, so they only appear once the
pages are published.

## 2. Main colours and fonts: `THEME` in `site/event.config.js`

```
primary    headers, buttons, dark panels
secondary  links, labels, secondary buttons
accent     highlights and the main call to action
support    confirmations, success, member labels
ink        main text
muted      secondary text
line       borders
panel      soft background boxes
fontHeading, fontBody, fontMono
```

These reach everything: the public pages, the admin portal, emails, printed
packs, certificates, invoices and name stickers. Use colours written as
`#RRGGBB`.

Buttons in the `accent` colour use `primary` for their text, so pick two that
contrast well. Check that white text is readable on `primary`.

## 3. Finer control of the public pages: `site/theme.css`

`theme.css` holds every colour and font the public pages use, as CSS
variables. The main ones are set from `THEME` when a page loads, and the
lighter and darker shades are worked out from them automatically. Edit
`theme.css` to fine-tune a shade or add a variable of your own.

Each page also has its own stylesheet for layout:

| File | Page |
|---|---|
| `main.css` | Registration and tickets |
| `landing.css` | The opening animation on the registration page |
| `my/my.css` | The lobby and team rooms |
| `p2.css` | Briefs, judges' scoring and feedback |
| `stage.css` | The projector screen |

They use only the variables from `theme.css`, so colour changes belong in
`theme.css` or `THEME`, not in these files.

## 4. Fonts

The pages load Poppins, Source Sans 3 and IBM Plex Mono from Google Fonts (the
`<link>` lines in each page's `<head>` and in `worker/src/admin.js`). To use
other web fonts, change those links and the `font...` values in `THEME`.

Certificates, invoices and stickers are PDFs drawn in the browser. They embed
the font files in `site/vendor/fonts/`. To change those fonts, replace the
files with TTF files of your choice under the same names, and check their
licence allows embedding.

## The certificate, invoice and sticker layouts

These are drawn by `site/certificate.js`, `site/invoice.js` and
`site/stickers.js`. Their colours, logos and wording come from the config.
Their layout (positions and sizes) is in the code. Change it there if you need
a different arrangement, then test by previewing from the admin tab.
