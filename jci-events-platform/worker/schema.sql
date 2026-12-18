-- Database structure for the events platform. Run once on a new, empty D1 database:
--   npx wrangler d1 execute <database-name> --remote --file schema.sql
-- It holds no event data. Load demo/seed.sql afterwards if you want sample records to try it out.

CREATE TABLE IF NOT EXISTS counters (
  name TEXT PRIMARY KEY,
  n INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS registrations (
  ref TEXT PRIMARY KEY,
  secret TEXT NOT NULL,
  tier TEXT NOT NULL,
  size INTEGER NOT NULL DEFAULT 1,
  amount INTEGER NOT NULL,
  status TEXT NOT NULL,
  name TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  organisation TEXT,
  situation TEXT,
  member_no TEXT,
  member_year TEXT,
  contact_person TEXT,
  named_publicly INTEGER,
  role TEXT,
  invited_by TEXT,
  mode TEXT,
  attendees TEXT,          -- corporate: JSON list of {name, email, role, situation, judge}
  proof_type TEXT,
  proof_size INTEGER,
  proof_at TEXT,
  query_note TEXT,
  claim_token TEXT UNIQUE, -- sponsored: the link the sponsor forwards
  manage_token TEXT UNIQUE,-- sponsored: the sponsor's private tracker
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  verified_at TEXT,
  verified_by TEXT,        -- the admin or verifier who pressed Payment verified
  sent_at TEXT,
  queried_at TEXT,
  released_at TEXT
);

CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  token TEXT NOT NULL UNIQUE,
  reg_ref TEXT NOT NULL REFERENCES registrations (ref),
  ticket_ref TEXT NOT NULL,
  kind TEXT NOT NULL,      -- standard, member, corporate, judge, sponsored, adviser
  seat_no INTEGER,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  role TEXT,
  situation TEXT,
  created_at TEXT NOT NULL,
  sent_at TEXT
, table_index INTEGER, table_seat INTEGER, seated_at TEXT, org_key TEXT, organisation TEXT, badge_name TEXT, partner_id INTEGER, days TEXT, cancelled_at TEXT, late_after_freeze INTEGER, intending INTEGER NOT NULL DEFAULT 0, via TEXT, late_addition INTEGER, late_added_at TEXT, seated_by TEXT, seated_by_user TEXT);

CREATE TABLE IF NOT EXISTS answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  holder TEXT NOT NULL,
  branch TEXT NOT NULL,
  a1 TEXT,
  a2 TEXT,
  a3 TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS email_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT,
  kind TEXT NOT NULL,
  recipient TEXT NOT NULL,
  ok INTEGER NOT NULL,
  detail TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS members (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT
, status TEXT NOT NULL DEFAULT 'member', added_at TEXT, added_by TEXT);

CREATE TABLE IF NOT EXISTS partners (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reg_ref TEXT UNIQUE,          -- a registrations row of tier 'partner' that their tickets hang from
  name TEXT NOT NULL,
  level TEXT NOT NULL,          -- lead, supporting, community
  amount INTEGER NOT NULL,      -- copied from the level when created
  seats_total INTEGER NOT NULL,
  status TEXT NOT NULL,         -- awaiting_payment, confirmed
  confirmed_at TEXT,
  payment_note TEXT,
  contact_name TEXT,
  contact_email TEXT NOT NULL,
  created_at TEXT NOT NULL,
  created_by TEXT
);

CREATE TABLE IF NOT EXISTS partner_seats (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  partner_id INTEGER NOT NULL REFERENCES partners (id),
  seat_no INTEGER NOT NULL,
  token TEXT NOT NULL UNIQUE,
  ticket_id INTEGER UNIQUE,     -- set when claimed
  voided_at TEXT,
  sent_at TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS export_snapshots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  created_by TEXT NOT NULL,
  locked INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS ledger (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,           -- spend (cash out), in_kind (given, no cash), income (other cash in)
  entry_date TEXT NOT NULL,     -- YYYY-MM-DD: when it was paid, given or received
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  party TEXT,                   -- paid to, given by, or received from
  party_type TEXT,              -- member, organisation, individual (in-kind and income)
  amount INTEGER NOT NULL,      -- naira; for in-kind, the estimated value
  value_basis TEXT,             -- in-kind: how the value was worked out
  status TEXT,                  -- spend: paid or owed
  method TEXT,                  -- transfer, cash, pos, card
  paid_from TEXT,               -- spend: which account or person paid
  reference TEXT,               -- transfer reference, invoice or receipt number
  notes TEXT,
  receipt_type TEXT,            -- the file itself is in KV under receipt:<id>
  receipt_size INTEGER,
  receipt_at TEXT,
  created_at TEXT NOT NULL,
  created_by TEXT NOT NULL,
  updated_at TEXT,
  updated_by TEXT,
  deleted_at TEXT,              -- removed entries are kept for the record, never counted
  deleted_by TEXT
);

CREATE TABLE IF NOT EXISTS member_changes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  old_code TEXT NOT NULL,
  code TEXT NOT NULL,           -- the member's current code; kept up to date if it changes again
  old_name TEXT,
  new_name TEXT,
  old_email TEXT,
  new_email TEXT,
  changed_at TEXT NOT NULL,
  changed_by TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS access (
  email TEXT PRIMARY KEY,
  role TEXT NOT NULL,            -- desk, stage
  added_at TEXT NOT NULL,
  added_by TEXT NOT NULL
, name TEXT);

CREATE TABLE IF NOT EXISTS rebalances (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  option TEXT NOT NULL,          -- spread, even
  moves TEXT NOT NULL,           -- JSON: [{ id, name, from, to }]
  applied_at TEXT NOT NULL,
  applied_by TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS checkins (
  ticket_id INTEGER PRIMARY KEY,
  arrived_at TEXT NOT NULL,
  marked_by TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS staff_roles (
  ticket_id INTEGER PRIMARY KEY,
  mentor INTEGER NOT NULL DEFAULT 0,
  judge INTEGER NOT NULL DEFAULT 0,
  facilitator_type TEXT,         -- lead, floor (facilitators only)
  tables TEXT,                   -- JSON array of table indexes: a mentor's route or a facilitator's tables
  start_table INTEGER,           -- where a mentor starts at 10:50
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tasks (
  table_index INTEGER PRIMARY KEY,
  title TEXT,
  situation TEXT,
  problem TEXT,
  constraints TEXT,
  updated_at TEXT NOT NULL,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS templates (
  key TEXT PRIMARY KEY,
  body TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS packs (
  ticket_id INTEGER NOT NULL,
  role TEXT NOT NULL,            -- facilitator, mentor, judge
  content TEXT NOT NULL,         -- JSON: the filled documents
  content_hash TEXT NOT NULL,
  generated_at TEXT NOT NULL,
  sent_at TEXT,
  sent_hash TEXT,
  stale INTEGER NOT NULL DEFAULT 0, -- tables changed since it was generated: generate again
  PRIMARY KEY (ticket_id, role)
);

CREATE TABLE IF NOT EXISTS access_tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id INTEGER,             -- null for the display
  kind TEXT NOT NULL,            -- brief, scoring, display
  token TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  revoked_at TEXT,
  opened_at TEXT
);

CREATE TABLE IF NOT EXISTS scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  judge_ticket_id INTEGER NOT NULL,
  table_index INTEGER NOT NULL,
  c1 INTEGER NOT NULL, c2 INTEGER NOT NULL, c3 INTEGER NOT NULL, c4 INTEGER NOT NULL, c5 INTEGER NOT NULL,
  total INTEGER NOT NULL,
  submitted_at TEXT NOT NULL,
  locked INTEGER NOT NULL DEFAULT 1,
  unlocked_by TEXT,
  unlocked_at TEXT,
  unlock_reason TEXT,
  UNIQUE (judge_ticket_id, table_index)
);

CREATE TABLE IF NOT EXISTS score_unlocks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  judge_ticket_id INTEGER NOT NULL,
  table_index INTEGER NOT NULL,
  previous TEXT NOT NULL,        -- JSON of the five values and the total before the unlock
  reason TEXT NOT NULL,
  unlocked_by TEXT NOT NULL,
  unlocked_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS stage_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  state TEXT NOT NULL,           -- JSON, see src/stage.js
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS screen_logos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source TEXT NOT NULL,        -- partner, sponsor or member
  source_ref TEXT,             -- partner id or registration ref; null for a member's business
  name TEXT,                   -- name on screen; null means the registered name
  owner TEXT,                  -- the member behind a member's business
  logo_type TEXT,
  logo_size INTEGER,
  logo_at TEXT,
  created_at TEXT NOT NULL,
  created_by TEXT,
  deleted_at TEXT
);

CREATE TABLE IF NOT EXISTS lobby_access (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id INTEGER NOT NULL,
  token TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  revoked_at TEXT,
  notified_at TEXT,           -- when the link reached them
  notified_by TEXT,           -- welcome (email) or ticket (inside the ticket email)
  announced_at TEXT,          -- the "Meet your team" email
  last_opened_at TEXT,
  installed INTEGER NOT NULL DEFAULT 0,
  push_state TEXT             -- on, off or denied, as the phone reports it
);

CREATE TABLE IF NOT EXISTS lobby_intros (
  ticket_id INTEGER PRIMARY KEY,
  what_you_do TEXT,
  hoping_for TEXT,
  hide_org INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS lobby_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  space TEXT NOT NULL,        -- lobby, or t:<table index>
  ticket_id INTEGER,
  sender_role TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL,
  hidden INTEGER NOT NULL DEFAULT 0,
  hidden_by TEXT,
  hidden_at TEXT
);

CREATE TABLE IF NOT EXISTS lobby_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  audience TEXT NOT NULL,     -- lobby or rooms
  body TEXT NOT NULL,
  send_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled',  -- scheduled, sent or cancelled
  sent_at TEXT,
  notified INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS lobby_reads (
  ticket_id INTEGER NOT NULL,
  space TEXT NOT NULL,
  last_read_at TEXT NOT NULL,
  PRIMARY KEY (ticket_id, space)
);

CREATE TABLE IF NOT EXISTS push_subs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id INTEGER NOT NULL,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  created_at TEXT NOT NULL,
  last_success_at TEXT
);

CREATE TABLE IF NOT EXISTS push_queue (
  ticket_id INTEGER NOT NULL,
  space TEXT NOT NULL,
  pending INTEGER NOT NULL DEFAULT 0,
  last_sent_at TEXT,
  PRIMARY KEY (ticket_id, space)
);

CREATE TABLE IF NOT EXISTS lobby_team (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TEXT NOT NULL,
  created_by TEXT,
  removed_at TEXT
, marshal INTEGER NOT NULL DEFAULT 0);

CREATE TABLE IF NOT EXISTS sprint_tasks (
  id TEXT PRIMARY KEY,          -- T1 to T6
  sort INTEGER NOT NULL,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  sector TEXT,
  situation TEXT,               -- list of paragraphs
  people TEXT,                  -- list of [role, number, what they do now, spare capacity]
  problem TEXT,
  work TEXT,                    -- list of [label, text]
  out_of_bounds TEXT,           -- list
  working TEXT,
  vulnerability TEXT,
  strong TEXT,                  -- list, judges only
  watch TEXT,                   -- list, judges only
  updated_at TEXT NOT NULL,
  updated_by TEXT
);

CREATE TABLE IF NOT EXISTS table_tasks (
  table_index INTEGER PRIMARY KEY,
  task_id TEXT NOT NULL,
  assigned_by TEXT NOT NULL,    -- auto or admin
  assigned_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS print_downloads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,           -- table, all, spares, judge, mentor
  target TEXT NOT NULL,
  signature TEXT NOT NULL,
  downloaded_at TEXT NOT NULL,
  downloaded_by TEXT
);

CREATE TABLE IF NOT EXISTS partner_codes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  logo_id INTEGER NOT NULL REFERENCES screen_logos (id),
  name TEXT NOT NULL,           -- the partner's name when the code was made
  ticket_id INTEGER UNIQUE,     -- set when redeemed
  redeemed_at TEXT,
  voided_at TEXT,
  created_at TEXT NOT NULL,
  created_by TEXT
);

CREATE TABLE IF NOT EXISTS certificates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,   -- certificate numbers count up from 1
  ticket_id INTEGER NOT NULL UNIQUE,
  printed_name TEXT NOT NULL,             -- starts as the ticket name; admin may correct it
  token TEXT NOT NULL UNIQUE,             -- the download link
  created_at TEXT NOT NULL,
  name_edited_at TEXT,
  name_edited_by TEXT,
  sent_at TEXT,
  sent_hash TEXT,                         -- what was on the certificate when sent
  sent_by TEXT
);

CREATE TABLE IF NOT EXISTS thanks_sent (
  key TEXT PRIMARY KEY,                   -- t:<ticket id>, team:<lobby_team id>, desk:<email>
  name TEXT,
  email TEXT NOT NULL,
  sent_at TEXT NOT NULL,
  sent_by TEXT
);

CREATE TABLE IF NOT EXISTS mail_sent (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  to_list TEXT NOT NULL,          -- JSON list
  cc_list TEXT NOT NULL,          -- JSON list
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  attachments TEXT NOT NULL,      -- JSON list of {name, size}
  invoice_id INTEGER,             -- set when the email carried an invoice
  ok INTEGER NOT NULL,
  detail TEXT,
  sent_at TEXT NOT NULL,
  sent_by TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS invoices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  number INTEGER NOT NULL UNIQUE,
  bill_org TEXT NOT NULL,
  bill_contact TEXT,
  bill_title TEXT,
  bill_address TEXT,
  bill_email TEXT,
  bill_phone TEXT,
  issue_date TEXT NOT NULL,
  due_date TEXT NOT NULL,
  lines TEXT NOT NULL,            -- JSON list of {item, title, description, qty, unit, amount, seats}
  subtotal INTEGER NOT NULL,
  total INTEGER NOT NULL,
  seats INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  created_by TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  emailed_at TEXT,
  cancelled_at TEXT,
  cancelled_by TEXT,
  copied_from INTEGER
);

CREATE TABLE IF NOT EXISTS seat_uploads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reg_ref TEXT NOT NULL,
  file_name TEXT NOT NULL,
  uploaded_by TEXT NOT NULL,
  uploaded_at TEXT NOT NULL,
  imported INTEGER NOT NULL,
  skipped INTEGER NOT NULL,
  failed INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person_key TEXT NOT NULL UNIQUE,
  token TEXT NOT NULL UNIQUE,
  name TEXT,
  email TEXT,
  role TEXT,
  cert_ticket_id INTEGER,                 -- set for sprinters: the certificate waits on this row
  created_at TEXT NOT NULL,
  emailed_at TEXT,
  opened_at TEXT,
  submitted_at TEXT,
  overall INTEGER,                        -- 1 to 5
  expected TEXT,
  experienced TEXT,
  next_time TEXT,
  recommend INTEGER,                      -- 0 to 10
  attend_again TEXT,                      -- yes, maybe, no
  membership_info INTEGER,                -- 1 wants information about membership
  event_emails INTEGER,                   -- 1 wants emails about future events
  socials TEXT                            -- JSON {instagram, linkedin, x, facebook, tiktok}
);

CREATE INDEX IF NOT EXISTS registrations_status ON registrations (status, created_at);

CREATE INDEX IF NOT EXISTS tickets_reg ON tickets (reg_ref, kind);

CREATE INDEX IF NOT EXISTS answers_holder ON answers (holder);

CREATE INDEX IF NOT EXISTS registrations_member ON registrations (member_no);

CREATE UNIQUE INDEX IF NOT EXISTS tickets_table_seat ON tickets (table_index, table_seat) WHERE table_index IS NOT NULL;

CREATE INDEX IF NOT EXISTS ledger_kind ON ledger (kind, entry_date);

CREATE INDEX IF NOT EXISTS member_changes_old ON member_changes (old_code);

CREATE INDEX IF NOT EXISTS member_changes_code ON member_changes (code);

CREATE INDEX IF NOT EXISTS access_tokens_person ON access_tokens (ticket_id, kind);

CREATE UNIQUE INDEX IF NOT EXISTS screen_logos_source ON screen_logos(source, source_ref) WHERE source_ref IS NOT NULL;

CREATE INDEX IF NOT EXISTS lobby_access_ticket ON lobby_access(ticket_id);

CREATE INDEX IF NOT EXISTS lobby_messages_space ON lobby_messages(space, id);

CREATE INDEX IF NOT EXISTS push_subs_ticket ON push_subs(ticket_id);

CREATE INDEX IF NOT EXISTS print_downloads_target ON print_downloads(kind, target, id);

CREATE UNIQUE INDEX IF NOT EXISTS partner_codes_live ON partner_codes (logo_id) WHERE voided_at IS NULL;

-- Reference number counters (one per kind of ticket).
INSERT OR IGNORE INTO counters (name, n) VALUES ('main', 0), ('sponsored', 0), ('adviser', 0), ('partner', 0), ('facilitator', 0);

-- Free tickets redeemed with a partner code all hang from this one booking. No money is involved.
INSERT OR IGNORE INTO registrations (ref, secret, tier, size, amount, status, name, email, organisation, contact_person, created_at, updated_at, verified_at, sent_at)
  VALUES ('PTN-FREE', lower(hex(randomblob(12))), 'partner', 0, 0, 'confirmed', 'Non-paying partners', '', 'Non-paying partners', 'Event team',
    strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));

-- Six placeholder tasks for the challenge module. Edit them on the Tasks screen.
INSERT OR IGNORE INTO sprint_tasks (id, sort, code, title, sector, situation, people, problem, work, out_of_bounds, working, vulnerability, strong, watch, updated_at, updated_by) VALUES ('T1', 1, 'T1', 'Task 1 title', '', '["Describe the situation the team walks into."]', '[]', 'State the problem in one or two sentences.', '[]', '[]', '', 'One line on what is fragile today.', '[]', '[]', '2027-01-01T00:00:00Z', 'setup');
INSERT OR IGNORE INTO sprint_tasks (id, sort, code, title, sector, situation, people, problem, work, out_of_bounds, working, vulnerability, strong, watch, updated_at, updated_by) VALUES ('T2', 2, 'T2', 'Task 2 title', '', '["Describe the situation the team walks into."]', '[]', 'State the problem in one or two sentences.', '[]', '[]', '', 'One line on what is fragile today.', '[]', '[]', '2027-01-01T00:00:00Z', 'setup');
INSERT OR IGNORE INTO sprint_tasks (id, sort, code, title, sector, situation, people, problem, work, out_of_bounds, working, vulnerability, strong, watch, updated_at, updated_by) VALUES ('T3', 3, 'T3', 'Task 3 title', '', '["Describe the situation the team walks into."]', '[]', 'State the problem in one or two sentences.', '[]', '[]', '', 'One line on what is fragile today.', '[]', '[]', '2027-01-01T00:00:00Z', 'setup');
INSERT OR IGNORE INTO sprint_tasks (id, sort, code, title, sector, situation, people, problem, work, out_of_bounds, working, vulnerability, strong, watch, updated_at, updated_by) VALUES ('T4', 4, 'T4', 'Task 4 title', '', '["Describe the situation the team walks into."]', '[]', 'State the problem in one or two sentences.', '[]', '[]', '', 'One line on what is fragile today.', '[]', '[]', '2027-01-01T00:00:00Z', 'setup');
INSERT OR IGNORE INTO sprint_tasks (id, sort, code, title, sector, situation, people, problem, work, out_of_bounds, working, vulnerability, strong, watch, updated_at, updated_by) VALUES ('T5', 5, 'T5', 'Task 5 title', '', '["Describe the situation the team walks into."]', '[]', 'State the problem in one or two sentences.', '[]', '[]', '', 'One line on what is fragile today.', '[]', '[]', '2027-01-01T00:00:00Z', 'setup');
INSERT OR IGNORE INTO sprint_tasks (id, sort, code, title, sector, situation, people, problem, work, out_of_bounds, working, vulnerability, strong, watch, updated_at, updated_by) VALUES ('T6', 6, 'T6', 'Task 6 title', '', '["Describe the situation the team walks into."]', '[]', 'State the problem in one or two sentences.', '[]', '[]', '', 'One line on what is fragile today.', '[]', '[]', '2027-01-01T00:00:00Z', 'setup');
