// ============================================================================
// EVENT CONFIGURATION: the one file to edit for each new event.
//
// The server and every page read this file. Words, dates, prices, modules and
// styling all come from here, so a new event needs no code changes.
// Anywhere the platform shows text, it can use these placeholders, which are
// filled in when the page or email goes out:
//   {{org}} {{org_short}} {{event}} {{event_name}} {{event_short}} {{tagline}}
//   {{year}} {{dates}} {{venue}} {{city}} {{contact}} {{website}} {{tz}}
//   {{online_day}} {{online_day_short}} {{online_time}} {{online_platform}}
//   {{main_day}} {{main_day_short}} {{main_time}} {{main_end}} {{team_reveal}} {{ref}}
//   {{address}} {{phone}} {{price_standard}} {{price_member}} {{price_corp_from}}
//   {{price_corp_3}} {{price_corp_5}} {{price_seat}} {{seat_min}} {{group_max}}
// See docs/CONFIGURE.md for a walk-through.
// ============================================================================

// ---------- Who is running it ----------
export const ORG = {
  name: "Your Organisation",          // e.g. "JCI Lagos"
  short: "Your Organisation",         // a shorter form for tight spaces
  website: "https://example.org",
  contact: "events@example.org",      // shown to registrants for questions
  city: "Your City",
  address: "Street address, Your City",  // printed on invoices
  phone: "+000 000 000 0000",           // printed on invoices
};

// ---------- The event ----------
export const EVENT = {
  name: "Leadership Summit 2027",     // full name
  display: "Summit 2027",             // the name used in most sentences
  short: "Summit",                    // very short, for buttons and app icons
  tagline: "Learn, build and lead together",
  year: "2027",
  dates: "5 and 6 November 2027",     // how the dates read in a sentence
  venue: "Main Hall, Example Centre",
  refPrefix: "EVT27",                 // ticket references look like EVT27-001
  // Times are shown in one timezone. Offset is hours from UTC (West Africa Time is 1).
  timezone: { label: "WAT", offsetHours: 1, iana: "Africa/Lagos" },
  currency: "₦",
  privacy: "{{org}} collects these details to run {{event}}. Proof of payment is seen only by the {{org}} verification team.",
};

// The days. "online" is optional: set it to null for an in-person-only event.
// "main" is the in-person day (seating, check-in, judging and the stage screen).
export const DAYS = {
  online: {
    label: "Friday 5 November",
    short: "Fri 5 Nov",
    date: "2027-11-05",               // YYYY-MM-DD
    time: "4:00pm",
    platform: "Google Meet",          // where the online session happens
  },
  main: {
    label: "Saturday 6 November",
    short: "Sat 6 Nov",
    date: "2027-11-06",
    time: "8:30am",                   // doors open
    end: "4:00pm",
    // Calendar invites (.ics) use these UTC times.
    calendarStartUtc: "20271106T073000Z",
    calendarEndUtc: "20271106T150000Z",
  },
  teamReveal: "4:45pm on the online day", // when teams are announced, in words
};

// ---------- Modules: switch whole features on or off ----------
// Off means its admin tab, its pages, its links and its emails all disappear.
export const MODULES = {
  memberCodes: true,     // member-only price unlocked by a code
  corporate: true,       // company teams of several people
  groups: true,          // one person booking for a small group
  sponsoredSeats: true,  // a sponsor buys seats and shares a claim link
  sponsors: true,        // sponsor levels, seats and the logo wall
  partnerCodes: true,    // free tickets for non-paying partners by code
  advisers: true,        // mentor and judge sign-up page
  survey: true,          // anonymous questions after registering
  onlineDay: true,       // the online session and its meeting link
  seating: true,         // tables, automatic placement, rebalancing
  checkin: true,         // the check-in desk
  badges: true,          // badge export, stickers and print packs
  teamRooms: true,       // lobby, team rooms, phone app and notifications
  challenge: true,       // teams, mentors, briefs, task packs, the sprint
  judging: true,         // judges' scoring and results
  stage: true,           // the projector screen and its controls
  certificates: true,    // certificates and thank-you emails
  feedback: true,        // feedback form, tied to certificates
  money: true,           // income, spending and receipts
  invoices: true,        // invoices for sponsors and groups
  email: true,           // write emails to groups from the admin
  board: true,           // read-only board view
  dashboard: true,       // the infographic dashboard
  report: true,          // the master report download
};

// ---------- Tickets and prices ----------
export const TICKETS = {
  standard: { label: "Standard", price: 10000 },
  member: { label: "Member", price: 8000 },
  corporate: { label: "Corporate team", prices: { 3: 40000, 5: 60000 } },
  sponsored: { label: "Sponsored seats", seatPrice: 9500, min: 6, max: 200 },
  adviser: { label: "Adviser" },
  groupMax: 5,            // standard tickets for up to this many people in one booking
};
export const BANK = { number: "0000000000", name: "Your Organisation", bank: "Your Bank" };
export const CLOSES_AT = "2027-10-30T23:00:00Z";         // registration closes (UTC); admin can move it
export const ADVISERS_CLOSE_AT = "2027-11-04T23:00:00Z"; // advisers can still confirm until here
export const RELEASE_AFTER_DAYS = 3;                     // flag unverified bookings after this many days

// How advisers say who invited them, on the sign-up page. Keep "Someone else" last.
export const INVITERS = ["The President", "The event chair", "A corporate sponsor seat", "Someone else"];

// ---------- Seating ----------
export const SEATING = {
  capacity: 8,            // seats per table
  initialTables: 6,       // tables that exist from the start; more open as needed
  names: ["Table A", "Table B", "Table C", "Table D", "Table E", "Table F", "Table G", "Table H"],
};

// ---------- Sponsors ----------
// Levels, prices and the seats each level includes.
export const SPONSOR_LEVELS = {
  lead: { name: "Lead Sponsor", amount: 200000, seats: 4 },
  supporting: { name: "Supporting Sponsor", amount: 100000, seats: 2 },
  community: { name: "Community Sponsor", amount: 50000, seats: 1 },
};
// Bookings (by reference) to treat as lead sponsors on screen, even before payment.
export const LEAD_SPONSOR_REFS = [];

// ---------- Speakers ----------
// People the stage coordinator can put on screen while they speak. "source"
// and "ref" link to their logo: a sponsor's booking reference ("sponsor") or
// a sponsor's number on the Sponsors tab ("partner"). Leave empty if unused.
export const SPEAKERS = [
  // { id: "keynote", eyebrow: "Keynote", name: "Speaker Name", role: "Job title, Company", source: "partner", ref: "1" },
];

// ---------- Certificates ----------
// The wording uses **double stars** for bold. {team} and {placeWords} fill in.
export const CERTIFICATE = {
  participationTitle: "Certificate of Participation",
  achievementTitle: "Certificate of Achievement",
  participation: "for taking part in **{{event_name}}**",
  participationTheme: "Learn, Build and Lead",   // printed after "on the theme"; "" to leave out
  participationTeam: ", as a member of team **{team}**",
  achievement: "for outstanding work as a member of team **{team}** at **{{event_name}}**, {placeWords}.",
  placeWords: { 1: "judged the most able", 2: "judged among the most able", 3: "judged among the most able" },
  datesLine: "{{dates}} · {{venue}}",
  // Exactly two signatories. Upload their signatures on the E-certificates tab.
  signatories: [
    { key: "president", name: "President's Name", role: "President, {{org}}" },
    { key: "chair", name: "Chair's Name", role: "Chair, {{event_name}}" },
  ],
  seal: ["{{org_short}}", "{{event_short}}", "{{year}}", "{{city}}"], // the round seal, top to bottom
};

// ---------- Look and feel ----------
// Colours and fonts used by the admin and the emails. The public pages take
// theirs from site/theme.css. Logos are files in site/assets/ (see docs/STYLING.md).
export const THEME = {
  primary: "#1F3A5F",     // headers, buttons
  accent: "#E0A526",      // highlights
  secondary: "#2F5B8C",   // links, labels, secondary buttons
  support: "#2F7D6D",     // confirmed, success, members
  ink: "#16202C",         // main text
  muted: "#5B6878",       // secondary text
  line: "#E3E8EE",        // borders
  panel: "#F5F7FA",       // soft backgrounds
  fontHeading: "Poppins, 'Segoe UI', Arial, sans-serif",
  fontBody: "'Source Sans 3', 'Segoe UI', Arial, sans-serif",
  fontMono: "'IBM Plex Mono', Consolas, monospace",
  // Logos (PNG) in site/assets/: org-logo.png and event-logo.png for light
  // backgrounds, org-logo-white.png and event-logo-white.png for dark ones.
};

// ---------- Where it lives ----------
// The public site address (ends with a slash) and the server address.
export const URLS = {
  site: "https://example.org/event/",
  api: "https://events-api.example.workers.dev",
};

// Milliseconds to add to UTC to get local event time (built from EVENT.timezone).
export const TZ_MS = EVENT.timezone.offsetHours * 3600000;

function money(n) { return EVENT.currency + Number(n).toLocaleString("en-GB"); }

// ---------- Placeholder values (do not edit; built from the settings above) ----------
export const TOKENS = {
  org: ORG.name, org_short: ORG.short, contact: ORG.contact, website: ORG.website, city: ORG.city, address: ORG.address, phone: ORG.phone,
  event: EVENT.display, event_name: EVENT.name, event_short: EVENT.short, tagline: EVENT.tagline,
  year: EVENT.year, dates: EVENT.dates, venue: EVENT.venue, tz: EVENT.timezone.label,
  online_day: DAYS.online ? DAYS.online.label : "", online_day_short: DAYS.online ? DAYS.online.short : "",
  online_time: DAYS.online ? DAYS.online.time : "", online_platform: DAYS.online ? DAYS.online.platform : "",
  main_day: DAYS.main.label, main_day_short: DAYS.main.short, main_time: DAYS.main.time, main_end: DAYS.main.end,
  team_reveal: DAYS.teamReveal, ref: EVENT.refPrefix,
  tz_ms: String(EVENT.timezone.offsetHours * 3600000), tz_iana: EVENT.timezone.iana,
  price_standard: money(TICKETS.standard.price), price_member: money(TICKETS.member.price),
  price_corp_from: money(Math.min(...Object.values(TICKETS.corporate.prices))),
  price_corp_3: money(TICKETS.corporate.prices[3] || 0), price_corp_5: money(TICKETS.corporate.prices[5] || 0),
  price_seat: money(TICKETS.sponsored.seatPrice), seat_min: String(TICKETS.sponsored.min), group_max: String(TICKETS.groupMax),
};
// Fill placeholders in a piece of text. Unknown placeholders are left as they are.
export function fill(text) {
  return String(text).replace(/\{\{([a-z_]+)\}\}/g, (m, k) => (k in TOKENS ? TOKENS[k] : m));
}
// For text inside JSON: the filled value is escaped for a JSON string.
export function fillJson(text) {
  return String(text).replace(/\{\{([a-z_]+)\}\}/g, (m, k) => (k in TOKENS ? JSON.stringify(TOKENS[k]).slice(1, -1) : m));
}
