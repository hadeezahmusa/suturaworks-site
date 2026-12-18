# Modules

Each feature can be switched off in `MODULES` in `site/event.config.js`. Set it
to `false` and deploy the server and the pages. What happens then:

- its tab disappears from the admin portal;
- its parts of the public pages are hidden;
- its server routes refuse requests, so nobody can reach it with a saved link.

Registration, bank-transfer payment with proof upload, ticket emails and the
Registrations tab are the core. They are always on.

| Module | What it is | Admin tab |
|---|---|---|
| `memberCodes` | A cheaper member ticket, unlocked by a personal code you email to each member | Member codes |
| `corporate` | Companies book a team of seats in one go, with a free judge or mentor seat | (on Registrations) |
| `groups` | One person books several standard tickets together | (on Registrations) |
| `sponsoredSeats` | Someone pays for a block of seats and shares a link; each person claims their own seat | (on Registrations) |
| `sponsors` | Sponsor levels, their included seats, logos and the logo wall on the stage screen | Sponsors, On screen |
| `partnerCodes` | Free tickets for partners who do not pay, by code | (on Sponsors) |
| `advisers` | The sign-up page for invited advisers and judges | (on Registrations) |
| `survey` | Three anonymous questions after registering, used to shape the challenge tasks | Answers |
| `onlineDay` | An online session before the main day, with its meeting link and email | (on Team rooms) |
| `seating` | Tables, automatic placement as people register, and rebalancing | Tables |
| `checkin` | The check-in desk on the day | Check-in |
| `badges` | Badge export, name stickers and print packs | Badge export |
| `teamRooms` | The lobby and team rooms on people's phones, with notifications | Team rooms |
| `challenge` | A timed team challenge: tasks, mentors, role briefs and print packs | Staff, Briefings |
| `judging` | Judges score on their phones; results are worked out | Scoring |
| `stage` | The projector screen and its controls | Stage |
| `certificates` | Certificates and thank-you emails | E-certificates |
| `feedback` | A feedback form after the event; certificates arrive with it | Feedback |
| `money` | Income and spending, with receipts | Money |
| `invoices` | Invoices for sponsors and groups | Invoices |
| `email` | Write emails to groups of people from admin | Email |
| `board` | A read-only view of admin for board members, behind a passcode | (admin) |
| `dashboard` | The infographic dashboard | Dashboard |
| `report` | The Master report download | (top of admin) |

## Things that depend on each other

Some modules only make sense together. Nothing stops you switching one off
without the other, but check the result.

- `judging`, `stage` and `certificates` use the teams that `seating` makes.
  The achievement certificate goes to the top teams from `judging`.
- `challenge` hands tasks to tables, so it needs `seating`.
- `feedback` sends the certificate link, so switch both on or both off.
- `teamRooms` shows each person their team, which comes from `seating`.
- `partnerCodes` gives out seats belonging to `sponsors`.

## A few common setups

**A simple paid conference, no teams:** switch off `seating`, `challenge`,
`judging`, `teamRooms`, `onlineDay`, `survey` and `stage`. You keep
registration, check-in, badges, certificates and the money tools.

**A free internal training day:** as above, and switch off `memberCodes`,
`corporate` and `sponsoredSeats`. Keep `sponsors` and `partnerCodes` on:
create one non-paying partner on the Sponsors tab with enough seats, and send
people its codes. Each code gives one free ticket.

**The full format** (an online kick-off, then a day of team challenges with
judging and awards): leave everything on.
