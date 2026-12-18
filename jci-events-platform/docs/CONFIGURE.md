# Configuring an event

Everything about an event lives in `site/event.config.js`. Open it in any text
editor. Each section is commented. This guide explains what each one controls
and what to watch out for.

After any change, deploy both the server and the pages (see SETUP.md, steps 6 and 7).

## Placeholders

Most wording in the pages, emails, admin and PDFs is written with placeholders
in double braces, such as `{{event}}` or `{{venue}}`. They are filled in from
this file when a page loads or an email goes out. So when you change the venue
here, it changes in every email, page and certificate at once.

The full list is at the top of `event.config.js`. The ones you will meet most:

| Placeholder | Comes from | Example |
|---|---|---|
| `{{org}}` | `ORG.name` | JCI Lagos |
| `{{event}}` | `EVENT.display` | Summit 2027 |
| `{{event_name}}` | `EVENT.name` | Leadership Summit 2027 |
| `{{dates}}` | `EVENT.dates` | 5 and 6 November 2027 |
| `{{venue}}` | `EVENT.venue` | Main Hall, Example Centre |
| `{{main_day}}` | `DAYS.main.label` | Saturday 6 November |
| `{{main_time}}` | `DAYS.main.time` | 8:30am |
| `{{ref}}` | `EVENT.refPrefix` | EVT27 |
| `{{price_standard}}` | `TICKETS.standard.price` | ₦10,000 |

You can use placeholders in your own text too, for example in an email you
write from the Email tab, or in the role brief templates on the Briefings tab.

## ORG: your organisation

Name, a short form for tight spaces, website, a contact email shown to the
public, city, and the address and phone printed on invoices.

## EVENT: the event itself

- `name`, `display` and `short` are three lengths of the event name. `short`
  appears on buttons and as the phone app's name, so keep it to one word.
- `dates` is written the way it should read in a sentence.
- `refPrefix` starts every ticket reference (EVT27-001). Change it for each
  event so references never repeat. It is saved with each booking, so do not
  change it once registration has opened.
- `timezone`: `offsetHours` is hours ahead of UTC (West Africa Time is 1),
  `iana` is the standard zone name (Africa/Lagos). All times on screen use it.
- `currency` is the symbol put in front of amounts.
- `privacy` is the line shown under the registration form.

## DAYS: the programme

- `online` is an optional online session before the main day. If your event
  has none, switch off the `onlineDay` module (see MODULES.md). The online
  parts then disappear from pages, tickets and emails.
- `main` is the in-person day: `label`, `short`, `date` (YYYY-MM-DD), doors
  open `time` and `end`.
- `calendarStartUtc` and `calendarEndUtc` are the start and end in UTC for the
  calendar invitation advisers receive. Format: `20271106T073000Z` means
  6 November 2027 at 07:30 UTC, which is 8:30am in Lagos.
- `teamReveal` says in words when teams are announced.

The detailed timetable for the day (when the challenge opens, presentations,
arrival times for each role) is set in the admin portal under Settings, not here.

## MODULES: switching features on and off

See [MODULES.md](MODULES.md). Set a module to `false` and its admin tab, its
public page sections and its server routes all go away.

## TICKETS and payment

- `standard` and `member` prices.
- `corporate.prices` maps team size to price. The registration page offers
  sizes 3 and 5. To offer other sizes, change the prices here and the two
  option cards in `site/index.html` (search for `price_corp_3`).
- `sponsored`: price per seat and the smallest and largest number of seats.
- `groupMax`: the most standard tickets one person can book together.
- `BANK`: the account people transfer to. It appears on the payment screen,
  in emails and on invoices.
- `CLOSES_AT`: when registration closes, in UTC. Admin can move it later on
  the Registrations tab.
- `ADVISERS_CLOSE_AT`: advisers can still confirm until this time.
- `RELEASE_AFTER_DAYS`: unpaid bookings are flagged for release after this many days.

## INVITERS

The choices on the adviser sign-up form for "Who invited you". Keep
`"Someone else"` as the last one.

## SEATING

Seats per table, how many tables exist from the start, and the table names.
More tables open automatically as people register. Names run out after the
list ends and then read "Table 9", "Table 10" and so on.

## SPONSOR_LEVELS, LEAD_SPONSOR_REFS and SPEAKERS

- Each sponsor level has a name, an amount and the seats it includes. Invoices
  and the Sponsors tab use these.
- `LEAD_SPONSOR_REFS` lists booking references to show as lead sponsors on
  the stage screen before their payment lands.
- `SPEAKERS` are people the stage coordinator can put on screen while they
  speak, each linked to a sponsor's logo. Leave it empty if you don't need it.

## CERTIFICATE

Titles and wording for the certificates of participation and achievement.
`**double stars**` make words bold. `{team}` becomes the team name and
`{placeWords}` the wording for first, second or third place.

There are exactly two signatories. Change their `name` and `role`, but leave
the `key` values (`president` and `chair`) as they are: signature images are
stored under those keys. Upload the signatures on the E-certificates tab.

## THEME and URLS

`THEME` sets the colours and fonts. See [STYLING.md](STYLING.md).

`URLS.site` is where the public pages live (ending in `/`) and `URLS.api` is
the server's address. Both must match `wrangler.toml`.

## Wording that is not in this file

A few things are edited inside the admin portal instead, and stored in the database:

- Role briefs, run sheets and judging criteria: Briefings tab. The defaults are
  a sample for a timed team challenge. Rewrite them for your format.
- The challenge tasks: six placeholder tasks to edit on the Tables page.
- The day's timetable, arrival times and when briefs open: Settings.
- Thank-you email wording for certificates: E-certificates tab.

The remaining fixed sentences are in the code. Search `site/` and
`worker/src/` for the words you want to change. Most are in `site/index.html`
(public pages), `worker/src/emails.js` (emails) and `worker/src/templates.js`
(brief defaults).
