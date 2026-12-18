# Setting it up

This takes about an hour the first time. You need someone comfortable with a
terminal for the first run. After that, a new event is mostly an edit to one file.

## What you need

- A **Cloudflare** account. The free plan is enough for a few hundred people.
- A **Resend** account (resend.com) for sending email, with your own domain
  verified there, so emails come from an address like `events@yourdomain.org`.
- **Node.js 20 or later** on the computer you set up from.
- Somewhere to host the public pages (the `site/` folder). Cloudflare Pages is
  free and is used below, but any static web host works.

## 1. Install the tools

```
cd worker
npm install
npx wrangler login
```

`wrangler login` opens a browser to connect to your Cloudflare account.

## 2. Create the database and storage

```
npx wrangler d1 create events
npx wrangler kv namespace create KV
```

Each command prints an ID. Copy them into `worker/wrangler.toml`:
`database_id` under `[[d1_databases]]` and `id` under `[[kv_namespaces]]`.

Then create the tables (they start empty):

```
npx wrangler d1 execute events --remote --file=schema.sql
```

## 3. Fill in wrangler.toml

Open `worker/wrangler.toml` and change every line marked `CHANGE ME`:

| Setting | What to put |
|---|---|
| `name` | A name for the server, such as `jci-lagos-events`. It becomes part of its web address. |
| `SITE_URL` | The address of the public pages, ending in `/`. Must match `URLS.site` in `event.config.js`. |
| `ALLOWED_ORIGINS` | The website the public pages are served from, such as `https://events.yourdomain.org`. Several can be listed with commas. |
| `MAIL_FROM` | The sender, on the domain you verified in Resend. |
| `REPLY_TO` | Where replies to emails should go. |
| `ADMIN_EMAILS` | Everyone who may sign in to the admin portal, separated by commas. |

## 4. Add the secrets

These are never written in a file. Run each command and paste the value when asked:

```
npx wrangler secret put RESEND_API_KEY     # from Resend, API Keys
npx wrangler secret put SESSION_SECRET     # any long random text, 40 characters or more
npx wrangler secret put VERIFIER_EMAILS    # optional: people who may only verify payments
```

## 5. Set up the event

Edit `site/event.config.js` for your event. [CONFIGURE.md](CONFIGURE.md) goes
through it section by section. At minimum, set `ORG`, `EVENT`, `DAYS`,
`TICKETS`, `BANK` and `URLS`.

The server reads this same file when you deploy it. **Every time you change
`event.config.js`, deploy both the server and the pages** (steps 6 and 7).

## 6. Deploy the server

```
npx wrangler deploy
```

This prints the server's address, such as `https://jci-lagos-events.yourname.workers.dev`.
Put that address in `URLS.api` in `event.config.js`, then deploy again.

The admin portal is at that address followed by `/admin`. Sign in with one of
the `ADMIN_EMAILS` addresses: a sign-in link arrives by email.

## 7. Publish the public pages

With Cloudflare Pages, from the `worker` folder:

```
npx wrangler pages deploy ../site --project-name jci-lagos-event
```

Or upload the contents of `site/` to any web host. Then make sure `URLS.site`,
`SITE_URL` and `ALLOWED_ORIGINS` all point at where the pages now live.

Two lines in `site/index.html` must be written out by hand, because link
previews on WhatsApp and social media do not run JavaScript: `og:url` and
`og:image` near the top. Replace `https://example.org/event/` with your address.

## 8. Check it works

1. Open the public page and register yourself with the Standard ticket.
2. In admin, under Registrations, find your booking, mark the payment as
   verified and send the ticket.
3. Check the ticket email arrives and its link opens your ticket.

## Trying it on your own computer first

You can run everything locally without a Cloudflare account or real email.
Emails are not sent: they are kept in local storage instead (the "dev outbox").

```
cd worker
npx wrangler d1 execute events --local --file=schema.sql
npx wrangler d1 execute events --local --file=../demo/seed.sql    # optional made-up people
```

Create `worker/.dev.vars` (it is never committed) with:

```
SESSION_SECRET="any-long-random-text-for-local-use"
ALLOWED_ORIGINS="http://localhost:8080"
SITE_URL="http://localhost:8080/"
```

Then, in two terminals:

```
cd worker && npx wrangler dev --local --port 8787
cd site && python3 -m http.server 8080
```

Open `http://localhost:8080` for the public pages. The pages automatically talk
to the local server when opened from `localhost`.

For admin, open `http://localhost:8787/admin` and ask for a sign-in link for an
address in `ADMIN_EMAILS`. Read the link from the dev outbox:

```
npx wrangler kv key list --binding KV --local
npx wrangler kv key get "outbox:..." --binding KV --local
```

## Every minute

The server wakes once a minute (the `crons` line in `wrangler.toml`) to send
scheduled lobby posts and phone notifications. If you switch off the
`teamRooms` module it does nothing on those runs.

## Starting a new event on the same setup

1. Download what you need from the old event first: the Master report link at
   the top of admin, and any CSV exports.
2. Create a fresh database (step 2) or empty the old one, and load `schema.sql`.
3. Update `event.config.js`, then deploy the server and the pages.
