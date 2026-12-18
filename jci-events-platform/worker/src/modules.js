// Module switches (MODULES in site/event.config.js). A module that is off has
// its admin tab hidden and its server routes refused, so nobody can reach it
// by an old link either.

import { MODULES } from "../../site/event.config.js";

export const on = (name) => MODULES[name] !== false;

// Admin tabs and the module each belongs to. Tabs not listed are core.
const TAB = {
  tables: "seating", rebalance: "seating", partners: "sponsors", screen: "sponsors", staff: "challenge",
  briefings: "challenge", scoring: "judging", stage: "stage", lobby: "teamRooms", checkin: "checkin",
  export: "badges", money: "money", certs: "certificates", feedback: "feedback", dash: "dashboard",
  invoices: "invoices", mail: "email", answers: "survey", codes: "memberCodes",
};

// Admin API routes by name prefix or exact name.
const ADMIN = [
  [/^(GET|POST) (tables|seats|seats-preview|seats-import|seats-send|late|seat-late|lock)$/, "seating"],
  [/^(GET|POST) (partner|partners|partner-confirm|partner-resend|partner-void|partner-codes|partner-codes-create|partner-code-replace)$/, "sponsors"],
  [/^(GET|POST) (screen|screen-save|screen-member|screen-member-remove|screen-logo-remove)$/, "sponsors"],
  [/^(GET|POST) (staff|facilitator|sprint|sprint-assign|sprint-lock|sprint-table|sprint-task|preview)$/, "challenge"],
  [/^(GET|POST) (stage|display-link)$/, "stage"],
  [/^(GET|POST) (lobby|lobby-[a-z-]+)$/, "teamRooms"],
  [/^(GET|POST) (checkin)$/, "checkin"],
  [/^(GET|POST) (export|badge-name|stickers|sticker-one|sticker-layout|stickers-downloaded)$/, "badges"],
  [/^(GET|POST) (money|money-entry|money-delete)$/, "money"],
  [/^(GET|POST) (certs|cert-[a-z-]+|thanks-[a-z-]+)$/, "certificates"],
  [/^(GET|POST) (feedback|feedback-[a-z-]+)$/, "feedback"],
  [/^(GET|POST) (dashboard)$/, "dashboard"],
  [/^(GET|POST) (report)$/, "report"],
  [/^(GET|POST) (invoices|invoice-[a-z-]+)$/, "invoices"],
  [/^(GET|POST) (mail|mail-send)$/, "email"],
  [/^(GET|POST) (meet-mail|meet-mail-send)$/, "onlineDay"],
  [/^(GET|POST) (answers|reminders|reminder-preview)$/, "survey"],
  [/^(GET|POST) (codes|codes-preview|members|member-add|member-fix|member-preview)$/, "memberCodes"],
  [/^(GET|POST) (board-access)$/, "board"],
];

// Public API routes.
const PUBLIC = {
  "POST /api/member-check": "memberCodes",
  "POST /api/adviser": "advisers",
  "GET /api/claim": "sponsoredSeats", "POST /api/claim": "sponsoredSeats", "GET /api/sponsor": "sponsoredSeats",
  "GET /api/partner-seat": "sponsors", "POST /api/partner-seat": "sponsors",
  "POST /api/nominee-check": "partnerCodes", "POST /api/nominee": "partnerCodes",
  "GET /api/answer-context": "survey", "POST /api/answers": "survey",
  "GET /api/brief": "challenge",
  "GET /api/score": "judging", "POST /api/score": "judging",
  "GET /api/stage": "stage", "GET /api/judges-photo": "stage",
  "GET /api/feedback": "feedback", "POST /api/feedback": "feedback",
  "GET /api/certificate": "certificates",
  "GET /api/guide": "challenge",
  "GET /api/logo": "sponsors",
  "GET /api/manifest": "teamRooms",
};

// The module that blocks a route, or null when the route may run.
export function moduleBlock(kind, key) {
  if (kind === "public") {
    if (PUBLIC[key]) return on(PUBLIC[key]) ? null : PUBLIC[key];
    if (/^(GET|POST) \/api\/my/.test(key)) return on("teamRooms") ? null : "teamRooms";
    return null;
  }
  for (const [re, mod] of ADMIN) if (re.test(key)) return on(mod) ? null : mod;
  return null;
}

// Removes the buttons of switched-off tabs from an admin page.
export function filterTabs(html) {
  return html.replace(/<button data-tab="([a-z]+)"( class="on")?( hidden)?>[^<]*<\/button>/g, (m, tab) => (TAB[tab] && !on(TAB[tab]) ? "" : m));
}

// What the admin page's own script needs to know (sent as window.MODS).
export function modulesForPage() {
  return Object.fromEntries(Object.keys(MODULES).map((k) => [k, on(k)]));
}
