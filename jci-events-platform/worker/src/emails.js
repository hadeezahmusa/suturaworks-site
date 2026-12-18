// The transactional emails. Built with tables and inline styles because
// email clients ignore most modern CSS. The ticket email follows the
// "Confirmation email" mockup. Nothing here promises a team name.

import { BANK, TIER_NAME, PRICES, ngn, word } from "../../site/event.js";
import { DAYS, THEME, URLS } from "../../site/event.config.js";
import { on } from "./modules.js";

// Colours and fonts come from THEME in site/event.config.js.
const ASSETS = URLS.site.replace(/\/$/, "") + "/assets";
const FONT = THEME.fontHeading;
const MONO = THEME.fontMono;
const C = { navy: THEME.primary, blue: THEME.secondary || THEME.primary, teal: THEME.support || THEME.primary, yel: THEME.accent, ink: THEME.ink, body: THEME.muted, line: THEME.line, panel: THEME.panel, link: THEME.secondary || THEME.primary };
const SOFT = "rgba(255,255,255,.82)"; // text on the primary colour

export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function first(name) {
  return String(name || "").trim().split(/\s+/)[0] || "there";
}

function shell({ preheader, body, foot, bare = false }) {
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>{{event}}</title></head>
<body style="margin:0;padding:0;background:${C.line};">
<span style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.line};">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.line};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:12px;overflow:hidden;">
<tr><td bgcolor="${C.navy}" style="background:${C.navy};padding:20px 28px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td><img src="${ASSETS}/org-logo-white.png" alt="{{org}}" width="74" height="36" style="height:36px;width:74px;display:block;border:0;"></td>
      <td style="padding:0 12px;"><div style="width:1px;height:38px;background:rgba(255,255,255,.35);line-height:38px;font-size:1px;">&nbsp;</div></td>
      <td><img src="${ASSETS}/event-logo-white.png" alt="{{event_name}}" width="72" height="44" style="height:44px;width:72px;display:block;border:0;"></td>
    </tr></table></td>
    <td align="right" style="font-family:${FONT};font-size:9px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${C.yel};">{{dates}}</td>
  </tr></table>
</td></tr>
<tr><td style="padding:24px 28px 22px;font-family:${FONT};">${body}</td></tr>
${bare ? "" : `<tr><td style="background:${C.panel};border-top:1px solid ${C.line};padding:12px 28px;font-family:${FONT};font-size:10px;color:${C.body};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td style="font-family:${FONT};font-size:10px;color:${C.body};">${foot}</td>
    <td align="right" style="font-family:${FONT};font-size:10px;font-weight:500;color:${C.body};">{{org}} &middot; {{city}}</td>
  </tr></table>
</td></tr>`}
</table>
</td></tr></table></body></html>`;
}

function h1(t) {
  return `<h1 style="margin:0 0 8px;font-family:${FONT};font-size:21px;font-weight:700;color:${C.ink};line-height:1.25;">${t}</h1>`;
}
function p(t, extra = "") {
  return `<p style="margin:0 0 14px;font-family:${FONT};font-size:13px;color:${C.body};line-height:1.6;${extra}">${t}</p>`;
}
function refBox(label, ref, sub = "") {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;background:#FFF8E2;border:1px solid ${C.yel};border-radius:9px;"><tr><td style="padding:14px 18px;font-family:${FONT};">
    <div style="font-size:11px;font-weight:700;color:${C.ink};">${label}</div>
    <div style="font-family:${MONO};font-size:20px;font-weight:600;color:${C.navy};letter-spacing:.5px;margin:2px 0;">${esc(ref)}</div>
    ${sub ? `<div style="font-size:11px;color:#6B5A1E;line-height:1.5;">${sub}</div>` : ""}
  </td></tr></table>`;
}
function button(href, label, gold = false) {
  const bg = gold ? C.yel : C.navy;
  const fg = gold ? C.navy : "#FFFFFF";
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 16px;"><tr><td bgcolor="${bg}" style="background:${bg};border-radius:8px;">
    <a href="${esc(href)}" style="display:inline-block;padding:13px 24px;font-family:${FONT};font-size:13px;font-weight:600;color:${fg};text-decoration:none;">${label}</a></td></tr></table>`;
}
function rows(pairs) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;border:1px solid ${C.line};border-radius:10px;">${pairs.map(([k, v], i) =>
    `<tr><td style="padding:10px 16px;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${FONT};font-size:11px;color:${C.body};width:38%;">${k}</td><td style="padding:10px 16px;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${FONT};font-size:12px;font-weight:600;color:${C.ink};">${v}</td></tr>`).join("")}</table>`;
}
// The event's days, from DAYS in the config. With the onlineDay module off
// there is only the main day.
const ONLINE = () => on("onlineDay") && !!DAYS.online;
export function eventDays() {
  const main = "{{main_day_short}}, {{main_time}} to {{main_end}}. {{venue}}";
  if (!ONLINE()) return [["Day", main]];
  return [["D1", "{{online_day_short}}, {{online_time}}. Online, link sent the day before"], ["D2", main]];
}
// Which days a ticket covers. Advisers come on the main day only;
// facilitators have whatever admin set; everyone else every day.
export function dayLines(t) {
  const all = eventDays();
  if (all.length === 1) return all;
  if (t.kind === "adviser" || t.days === "sat") return [all[1]];
  if (t.days === "fri") return [all[0]];
  return all;
}
const TEAM_LINE = () => !on("seating") ? "" : ONLINE() ? "Team: announced on {{online_day}}" : "Team: announced on the day";
function days(t) {
  const line = (k, v) => `<tr><td valign="top" style="width:28px;padding:0 0 8px;font-family:${MONO};font-size:9px;font-weight:600;color:${C.blue};">${k}</td><td style="padding:0 0 8px;font-family:${FONT};font-size:11px;font-weight:500;color:${C.ink};line-height:1.45;">${v}</td></tr>`;
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0">${dayLines(t).map(([k, v]) => line(k, v)).join("")}</table>`;
}

const CHIP = {
  standard: ["Standard", C.teal, "#FFFFFF"],
  member: ["{{org}} member", C.yel, C.navy],
  corporate: ["Corporate seat", "#184E9E", "#FFFFFF"],
  judge: ["Judge or mentor", "#184E9E", "#FFFFFF"],
  sponsored: ["Sponsored seat", "#16537A", "#FFFFFF"],
  adviser: ["Adviser", "#FFFFFF", C.navy],
  partner: ["Sponsor", "#1F5F5B", "#FFFFFF"],
  facilitator: ["Facilitator", C.yel, C.navy],
};

export function paidLine(ticket, reg) {
  if (ticket.kind === "standard" && reg.size > 1) return "Paid as part of a group booking";
  if (ticket.kind === "standard" || ticket.kind === "member") return `Paid ${ngn(reg.amount)} by transfer`;
  if (ticket.kind === "corporate") return `Corporate pack, ${ngn(reg.amount)}`;
  if (ticket.kind === "judge") return "Free with the corporate pack";
  if (ticket.kind === "sponsored") return "Paid by a sponsor";
  if (ticket.kind === "partner") return "Covered by a {{event_short}} sponsor";
  if (ticket.kind === "facilitator") return "Facilitator";
  return "By invitation";
}

// The ticket strip inside the email, after the mockup.
function ticketCard(t) {
  const [chip, bg, fg] = t.kind === "member" && t.intending ? ["Intending member", C.yel, C.navy] : CHIP[t.kind] || CHIP.standard;
  const border = t.kind === "adviser" ? `border:1.5px solid ${C.navy};` : "";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;border:1px solid ${C.line};border-radius:10px;overflow:hidden;"><tr>
  <td width="150" valign="top" bgcolor="${C.navy}" style="width:150px;background:${C.navy};padding:16px;font-family:${FONT};">
    <div style="font-size:15px;font-weight:800;color:#FFFFFF;line-height:1.2;">{{event_name}}</div>
    <div style="width:28px;height:3px;background:${C.yel};margin:8px 0;line-height:3px;font-size:1px;">&nbsp;</div>
    <div style="font-size:10px;font-weight:500;color:${SOFT};line-height:1.4;">{{tagline}}</div>
  </td>
  <td valign="top" style="padding:16px 18px;font-family:${FONT};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td valign="top" style="font-family:${FONT};">
        <div style="font-size:8px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${C.body};">Admit</div>
        <div style="font-size:15px;font-weight:700;color:${C.ink};line-height:1.25;margin-bottom:6px;">${esc(t.name)}</div>
        <div style="font-size:8px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${C.body};">Reference</div>
        <div style="font-family:${MONO};font-size:17px;font-weight:600;color:${C.navy};">${esc(t.ticket_ref)}</div>
      </td>
      <td valign="top" align="right"><span style="font-family:${FONT};font-size:8px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${fg};background:${bg};${border}padding:4px 8px;border-radius:3px;white-space:nowrap;">${chip}</span></td>
    </tr></table>
    <div style="height:1px;background:${C.line};margin:12px 0;line-height:1px;font-size:1px;">&nbsp;</div>
    ${days(t)}
    <div style="font-family:${FONT};font-size:11px;color:${C.body};">${["adviser", "judge", "facilitator"].includes(t.kind) ? (on("seating") ? "Not placed in a team" : "") : TEAM_LINE()}</div>
  </td></tr></table>`;
}

function questionsBlock(url, adviser) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 6px;background:${C.panel};border-left:3px solid ${C.yel};border-radius:0 8px 8px 0;"><tr><td style="padding:14px 16px;font-family:${FONT};">
    <div style="font-size:12px;font-weight:700;color:${C.ink};margin-bottom:6px;">${adviser ? "One ask before the day" : "One thing left to do"}</div>
    <div style="font-size:11px;color:${C.body};line-height:1.6;margin-bottom:8px;">${adviser
      ? "The tasks come from real problems people send in. If you have one worth putting in front of a team, it takes two minutes."
      : "The problems you will work on come from answers people send us. Three questions, two minutes."}</div>
    <a href="${esc(url)}" style="font-size:11px;font-weight:600;text-decoration:none;color:${C.link};">${adviser ? "Send a problem" : "Answer the three questions"} &rarr;</a>
  </td></tr></table>`;
}

// ---------- the emails ----------

export function proofReceived(reg, statusUrl) {
  const what = reg.tier === "sponsored" ? "your claim link goes to this address"
    : reg.tier === "corporate" || (reg.size > 1 && reg.attendees) ? "each person you named gets their own ticket by email"
    : reg.size > 1 ? "your link to share with your group comes to this address"
    : "your ticket comes to this address";
  const body = h1("Proof received") +
    p(`Hello ${esc(first(reg.contact_person || reg.name))}, thank you. We have your proof of payment and are checking it against the {{org}} account. As soon as it clears, usually within one working day, ${what}.`) +
    refBox("Your reference", reg.ref, "Quote this if you need to get in touch.") +
    rows([["Ticket", esc(TIER_NAME[reg.tier])], ["Amount", ngn(reg.amount)]]) +
    p(`You can check where things stand at any time: <a href="${esc(statusUrl)}" style="color:${C.link};font-weight:600;">your registration</a>.`, "font-size:12px;") +
    p("Nothing more from us after a working day? Reply to this email with your reference and the registration team will look it up.", "font-size:12px;margin:0;");
  return {
    subject: `Proof received for ${reg.ref}`,
    html: shell({ preheader: `We are checking your transfer for ${reg.ref}.`, body, foot: `<span style="font-family:${MONO};">${esc(reg.ref)}</span>` }),
    text: `Proof received\n\nHello ${first(reg.contact_person || reg.name)}, thank you. We have your proof of payment and are checking it against the {{org}} account. As soon as it clears, usually within one working day, ${what}.\n\nYour reference: ${reg.ref}\nTicket: ${TIER_NAME[reg.tier]}\nAmount: ${ngn(reg.amount)}\n\nYour registration: ${statusUrl}\n`,
  };
}

export function ticketIssued(t, reg, links) {
  const adviser = t.kind === "adviser";
  const judge = t.kind === "judge";
  const intro = adviser
    ? `Hello ${first(t.name)}, thank you for giving the day. Your place is held and a calendar invitation is attached. Your reference is below.`
    : t.kind === "sponsored"
      ? `Hello ${first(t.name)}, your seat is claimed and paid for by your sponsor. Your ticket is below. Keep the reference, it is how we find you at the desk.`
      : t.kind === "partner"
        ? `Hello ${first(t.name)}, your seat is claimed and covered by a {{event}} sponsor. Your ticket is below. Keep the reference, it is how we find you at the desk.`
      : t.kind === "facilitator"
        ? `Hello ${first(t.name)}, thank you for facilitating {{event}}. You are registered and your ticket is below. Keep the reference, it is how we find you at the desk.`
      : t.kind === "standard" && reg.size > 1 && reg.email && t.email !== reg.email
        ? `Hello ${first(t.name)}, ${reg.name} booked your place at {{event}} and the payment has come through. Your ticket is below. Keep the reference, it is how we find you at the desk.`
      : judge
        ? `Hello ${first(t.name)}, ${reg.organisation} has named you as its judge or mentor for {{event}}. You are not placed in a team: you rove and score on {{main_day}}. Your ticket is below.`
        : `Hello ${first(t.name)}, your payment has come through and your seat is held. Your ticket is below. Keep the reference, it is how we find you at the desk.`;
  const heading = adviser ? "You are confirmed for {{event}}" : "You are registered for {{event}}";
  // On the online day itself the ticket carries the joining link, so nobody needs a second email.
  const meet = links.meet ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;border:2px solid ${C.yel};border-radius:10px;"><tr><td style="padding:16px 18px;font-family:${FONT};">
      <div style="font-size:10px;font-weight:700;letter-spacing:1.7px;text-transform:uppercase;color:${C.navy};">Today, online: {{online_day}} at {{online_time}}</div>
      <div style="font-size:12px;color:${C.ink};line-height:1.55;margin:4px 0 10px;">Today's session is on {{online_platform}}. You'll hear the theme, see how the day will run and meet your team. Join a few minutes early.</div>
      <a href="${esc(links.meet)}" style="font-size:13px;font-weight:700;color:${C.navy};">Join on {{online_platform}} &rarr;</a><div style="font-size:11px;color:${C.body};margin-top:4px;word-break:break-all;">${esc(links.meet)}</div></td></tr></table>` : "";
  const after = adviser
    ? p("Your brief and the tasks arrive by email before {{main_day}}. Participants do not see the tasks until they are handed out, so please keep them to yourself. If something changes and you can no longer make it, reply as early as you can, because the roving routes are built around who is coming.", "font-size:12px;")
    : p(links.meet ? "Your team is announced on today's call, so there is nothing to prepare." : ONLINE() ? "The online session is on {{online_day}} and the joining link comes the day before. There is nothing to prepare." : "See you on {{main_day}} at the {{venue}}. There is nothing to prepare.", "font-size:12px;");
  const lobby = links.lobby ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;background:${C.navy};border-radius:10px;"><tr><td style="padding:16px 18px;font-family:${FONT};">
      <div style="font-size:10px;font-weight:700;letter-spacing:1.7px;text-transform:uppercase;color:${C.yel};">The {{event_short}} lobby is open</div>
      <div style="font-size:12px;color:${SOFT};line-height:1.55;margin:4px 0 10px;">Meet the people you'll be building with and get updates from us before the event. From {{team_reveal}}, this same link becomes your team room.</div>
      <a href="${esc(links.lobby)}" style="font-size:12px;font-weight:600;color:#FFFFFF;">Open the {{event_short}} lobby &rarr;</a></td></tr></table>` : "";
  const body = h1(heading) + p(esc(intro)) + ticketCard(t) +
    button(links.ticket, "Open your ticket") + meet + lobby + after + questionsBlock(links.answer, adviser);
  return {
    subject: adviser ? `You are confirmed for {{event}}, ${t.ticket_ref}` : `Your {{event}} ticket, ${t.ticket_ref}`,
    html: shell({ preheader: `${heading}. Reference ${t.ticket_ref}.`, body, foot: `${esc(paidLine(t, reg))} &middot; <span style="font-family:${MONO};">${esc(t.ticket_ref)}</span>` }),
    text: `${heading}\n\n${intro}\n\n${links.meet ? `Today, {{online_day}} at {{online_time}}, online on {{online_platform}}: ${links.meet}\n\n` : ""}${links.lobby ? `The {{event_short}} lobby is open: ${links.lobby}\n\n` : ""}Admit: ${t.name}\nReference: ${t.ticket_ref}\n${dayLines(t).map(([k, v]) => `${k}: ${v}`).join("\n")}${["adviser", "judge", "facilitator"].includes(t.kind) || !TEAM_LINE() ? "" : "\n" + TEAM_LINE()}\n\nOpen your ticket: ${links.ticket}\n${adviser ? "Send a problem" : "Answer the three questions"}: ${links.answer}\n`,
  };
}

export function corporateReceipt(reg, tickets) {
  const list = tickets.map((t) => `${esc(t.name)}${t.kind === "judge" ? " (judge or mentor)" : ""}, ${esc(t.email)}`);
  const body = h1("Transfer verified") +
    p(`Hello, thank you. The transfer for ${esc(reg.organisation)} has been checked against the {{org}} account. ${word(tickets.length)} tickets have gone out, one to each person:`) +
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;">${list.map((l) => `<tr><td style="padding:3px 0;font-family:${FONT};font-size:12px;color:${C.ink};">${l}</td></tr>`).join("")}</table>` +
    rows([["Reference", `<span style="font-family:${MONO};">${esc(reg.ref)}</span>`], ["Pack", `Team of ${word(reg.size).toLowerCase()}, plus a judge or mentor seat`], ["Paid", ngn(reg.amount)]]) +
    p("Your organisation is named from the front at the event, and the report on what your people produced comes to this address after the event.", "font-size:12px;margin:0;");
  return {
    subject: `Transfer verified, ${word(tickets.length).toLowerCase()} {{event}} tickets sent (${reg.ref})`,
    html: shell({ preheader: `Tickets sent for ${reg.ref}.`, body, foot: `Paid ${ngn(reg.amount)} by transfer &middot; <span style="font-family:${MONO};">${esc(reg.ref)}</span>` }),
    text: `Transfer verified\n\nThe transfer for ${reg.organisation} has been checked. Tickets sent to:\n${tickets.map((t) => `- ${t.name}${t.kind === "judge" ? " (judge or mentor)" : ""}, ${t.email}`).join("\n")}\n\nReference: ${reg.ref}\nPaid: ${ngn(reg.amount)}\n`,
  };
}

// ---------- lobby and team rooms ----------

export function lobbyWelcome(firstName, url) {
  const body = p(`Hi ${esc(firstName)},`) +
    p("The {{event}} lobby is open. Meet the people you'll be building with, and get updates from us before the event.") +
    button(url, "Open the {{event_short}} lobby", true) +
    p("Two quick things when you get there: write your intro, and add {{event_short}} to your home screen so it's one tap away.") +
    p("From {{team_reveal}}, this same link becomes your team room.") +
    p("See you soon,<br>The {{event}} team, {{org}}", "margin:0;");
  return {
    subject: "You're in. Welcome to the {{event}} lobby",
    html: shell({ preheader: "Meet the people you'll be building with.", body, bare: true }),
    text: `Hi ${firstName},\n\nThe {{event}} lobby is open. Meet the people you'll be building with, and get updates from us before the event.\n\nOpen the {{event_short}} lobby: ${url}\n\nTwo quick things when you get there: write your intro, and add {{event_short}} to your home screen so it's one tap away.\n\nFrom {{team_reveal}}, this same link becomes your team room.\n\nSee you soon,\nThe {{event}} team, {{org}}\n`,
  };
}

export function teamAnnounced(firstName, tableName, url) {
  const body = p(`Hi ${esc(firstName)},`) +
    p(`You're on team <b>${esc(tableName)}</b>. Your team room is open now, on the same link as the lobby.`) +
    button(url, "Meet your team", true) +
    p("See you on {{main_day}},<br>The {{event}} team, {{org}}", "margin:0;");
  return {
    subject: "Meet your {{event}} team",
    html: shell({ preheader: `You're on team ${tableName}.`, body, bare: true }),
    text: `Hi ${firstName},\n\nYou're on team ${tableName}. Your team room is open now, on the same link as the lobby.\n\nMeet your team: ${url}\n\nSee you on {{main_day}},\nThe {{event}} team, {{org}}\n`,
  };
}

// To the person who booked Standard tickets for a group and named everyone.
export function groupReceipt(reg, tickets) {
  const list = tickets.map((t) => `${esc(t.name)}, ${esc(t.email)}`);
  const body = h1("Transfer verified") +
    p(`Hello ${esc(first(reg.name))}, thank you. Your transfer has been checked against the {{org}} account and this email is your receipt. ${word(tickets.length)} tickets have gone out, one to each person:`) +
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;">${list.map((l) => `<tr><td style="padding:3px 0;font-family:${FONT};font-size:12px;color:${C.ink};">${l}</td></tr>`).join("")}</table>` +
    rows([["Reference", `<span style="font-family:${MONO};">${esc(reg.ref)}</span>`], ["Tickets", `${reg.size} Standard at ${ngn(reg.amount / reg.size)}`], ["Paid", ngn(reg.amount)]]) +
    p("Teams are mixed on purpose, so the people in your booking will each join a different team on the day. If a ticket has not arrived, ask them to check their spam folder first, then reply to this email.", "font-size:12px;margin:0;");
  return {
    subject: `Transfer verified, ${word(tickets.length).toLowerCase()} {{event}} tickets sent (${reg.ref})`,
    html: shell({ preheader: `Tickets sent for ${reg.ref}.`, body, foot: `Paid ${ngn(reg.amount)} by transfer &middot; <span style="font-family:${MONO};">${esc(reg.ref)}</span>` }),
    text: `Transfer verified\n\nHello ${first(reg.name)}, your transfer has been checked and this email is your receipt. Tickets sent to:\n${tickets.map((t) => `- ${t.name}, ${t.email}`).join("\n")}\n\nReference: ${reg.ref}\nPaid: ${ngn(reg.amount)}\n\nEach person will join a different team on the day.\n`,
  };
}

// To the person who booked Standard tickets for a group and chose a link to share.
export function groupLink(reg, claimUrl, manageUrl, closeDate = "30 October") {
  const n = word(reg.size).toLowerCase();
  const body = h1(`Transfer verified, ${n} places held`) +
    p(`Hello ${esc(first(reg.name))}, thank you. Your transfer has been checked against the {{org}} account and this email is your receipt. Now send the link below to the people you booked for. Each one fills in their own details and their ticket comes straight to them. If one of the places is yours, use the link yourself too.`) +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;background:${C.navy};border-radius:12px;"><tr><td style="padding:18px 20px;font-family:${FONT};">
      <div style="font-size:10px;font-weight:700;letter-spacing:1.7px;text-transform:uppercase;color:${C.yel};">Your link to share</div>
      <div style="font-size:12px;color:${SOFT};line-height:1.5;margin:4px 0 10px;">Anyone with this link can take one of your places, so send it to the people themselves rather than posting it in a group chat.</div>
      <a href="${esc(claimUrl)}" style="font-family:${MONO};font-size:13px;color:#FFFFFF;word-break:break-all;">${esc(claimUrl)}</a>
    </td></tr></table>` +
    rows([["Reference", `<span style="font-family:${MONO};">${esc(reg.ref)}</span>`], ["Tickets", `${reg.size} Standard at ${ngn(reg.amount / reg.size)}`], ["Paid", ngn(reg.amount)]]) +
    p("We email you whenever somebody claims a place. You can also see how many are claimed here:") +
    button(manageUrl, "See your places", true) +
    p(`The link works until registration closes on ${closeDate}, so please send it early. Teams are mixed on purpose, so the people in your booking will each join a different team on the day.`, "font-size:12px;margin:0;");
  return {
    subject: `Your {{event}} link to share, ${n} places (${reg.ref})`,
    html: shell({ preheader: "Send this link to the people you booked for.", body, foot: `Paid ${ngn(reg.amount)} by transfer &middot; <span style="font-family:${MONO};">${esc(reg.ref)}</span>` }),
    text: `Transfer verified, ${n} places held\n\nYour transfer has been checked and this email is your receipt. Send the link below to the people you booked for. Each one fills in their own details and their ticket comes straight to them.\n\nYour link to share: ${claimUrl}\nAnyone with this link can take one of your places, so send it to the people themselves rather than posting it in a group chat.\n\nSee your places: ${manageUrl}\nReference: ${reg.ref}\nPaid: ${ngn(reg.amount)}\n\nThe link works until registration closes on ${closeDate}.\n`,
  };
}

export function couldNotMatch(reg, note, retryUrl) {
  const body = h1("We could not match your transfer yet") +
    p(`Hello ${esc(first(reg.contact_person || reg.name))}, thank you for registering. We have looked for your transfer in the {{org}} account and have not been able to match it to your registration yet. This usually comes down to the narration or a screenshot that is hard to read, and it is quick to sort out.`) +
    (note ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;background:${C.panel};border-radius:8px;"><tr><td style="padding:13px 15px;font-family:${FONT};font-size:12px;color:${C.ink};line-height:1.6;">${esc(note).replace(/\n/g, "<br>")}</td></tr></table>` : "") +
    rows([["Reference to use as narration", `<span style="font-family:${MONO};">${esc(reg.ref)}</span>`], ["Amount", ngn(reg.amount)], ["Account", `${BANK.number}, ${BANK.name}, ${BANK.bank}`]]) +
    p("You can upload a clearer screenshot or the receipt from your bank here. Your seat stays held while we look again.") +
    button(retryUrl, "Upload your proof again") +
    p("Or simply reply to this email with the receipt attached and the date and time you sent the transfer.", "font-size:12px;margin:0;");
  return {
    subject: `About your {{event}} transfer, ${reg.ref}`,
    html: shell({ preheader: `We need a little more to match ${reg.ref}.`, body, foot: `<span style="font-family:${MONO};">${esc(reg.ref)}</span>` }),
    text: `We could not match your transfer yet\n\nHello ${first(reg.contact_person || reg.name)}, thank you for registering. We have not been able to match your transfer to your registration yet. This usually comes down to the narration or a screenshot that is hard to read.\n\n${note ? note + "\n\n" : ""}Reference to use as narration: ${reg.ref}\nAmount: ${ngn(reg.amount)}\nAccount: ${BANK.number}, ${BANK.name}, ${BANK.bank}\n\nUpload your proof again: ${retryUrl}\nOr reply to this email with the receipt attached.\n`,
  };
}

export function sponsorLink(reg, claimUrl, manageUrl, closeDate = "30 October") {
  const n = word(reg.size).toLowerCase();
  const body = h1(`Transfer verified, ${n} seats held`) +
    p(`Hello ${esc(first(reg.contact_person))}, thank you. Your transfer has been checked against the {{org}} account and this email is your receipt. Now send the link below to the people you are sponsoring. Each one fills their own details and their ticket comes straight to them.`) +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;background:${C.navy};border-radius:12px;"><tr><td style="padding:18px 20px;font-family:${FONT};">
      <div style="font-size:10px;font-weight:700;letter-spacing:1.7px;text-transform:uppercase;color:${C.yel};">Your claim link</div>
      <div style="font-size:12px;color:${SOFT};line-height:1.5;margin:4px 0 10px;">Anyone with this link can take one of your seats, so send it to named people rather than posting it in a group.</div>
      <a href="${esc(claimUrl)}" style="font-family:${MONO};font-size:13px;color:#FFFFFF;word-break:break-all;">${esc(claimUrl)}</a>
    </td></tr></table>` +
    rows([["Reference", `<span style="font-family:${MONO};">${esc(reg.ref)}</span>`], ["Seats", `${reg.size} at ${ngn(9500)}`], ["Paid", ngn(reg.amount)], ["Named as sponsor", reg.named_publicly ? "Yes" : "No, anonymous"]]) +
    p("We email you whenever somebody claims a seat. You can also see how many are claimed here:") +
    button(manageUrl, "See your seats", true) +
    p(`Unclaimed seats are released on ${closeDate} and refunded. Keep this email, because the link above to see your seats is private to you.`, "font-size:12px;margin:0;");
  return {
    subject: `Your {{event}} claim link, ${n} seats (${reg.ref})`,
    html: shell({ preheader: "Send this link to the people you are sponsoring.", body, foot: `Paid ${ngn(reg.amount)} by transfer &middot; <span style="font-family:${MONO};">${esc(reg.ref)}</span>` }),
    text: `Transfer verified, ${n} seats held\n\nYour transfer has been checked and this email is your receipt. Send the link below to the people you are sponsoring.\n\nYour claim link: ${claimUrl}\nAnyone with this link can take one of your seats, so send it to named people rather than posting it in a group.\n\nSee your seats: ${manageUrl}\nReference: ${reg.ref}\nPaid: ${ngn(reg.amount)}\n\nUnclaimed seats are released on ${closeDate} and refunded.\n`,
  };
}

export function seatClaimed(reg, t, taken, manageUrl, closeDate = "30 October") {
  const group = reg.tier === "standard";
  const [one, many] = group ? ["place", "places"] : ["seat", "seats"];
  const left = reg.size - taken;
  const status = left ? `${word(taken)} of ${reg.size} ${many} are now claimed, so ${word(left).toLowerCase()} ${left === 1 ? "is" : "are"} still open.` : `All ${reg.size} ${many} are now claimed.${group ? "" : " Thank you for sponsoring them."}`;
  const body = h1(`A ${one} has been claimed`) +
    p(`Hello ${esc(first(reg.contact_person || reg.name))}, ${esc(t.name)} has just claimed one of your ${many} and their ticket, ${esc(t.ticket_ref)}, has gone to them.`) +
    p(status) + button(manageUrl, `See your ${many}`, true) +
    (left ? p(group ? `The link works until registration closes on ${closeDate}.` : `Unclaimed seats are released on ${closeDate}.`, "font-size:12px;margin:0;") : "");
  return {
    subject: `${t.name} claimed a ${one} (${taken} of ${reg.size})`,
    html: shell({ preheader: status, body, foot: `<span style="font-family:${MONO};">${esc(reg.ref)}</span>` }),
    text: `A ${one} has been claimed\n\n${t.name} has claimed one of your ${many} and their ticket, ${t.ticket_ref}, has gone to them.\n${status}\n\nSee your ${many}: ${manageUrl}\n`,
  };
}

// The one reminder to ticket holders who have not sent their three answers.
// Worded so it still reads well to someone who answered on the same day.
export function answersReminder(t, answerUrl, closeDate) {
  const body = h1("Two minutes before {{event}}") +
    p(`Hello ${esc(first(t.name))}, the problems teams work on at {{event}} come from answers people send us. If you have not sent yours yet, it is three short questions and takes about two minutes.`) +
    button(answerUrl, "Answer the three questions", true) +
    p("Your answers are read without your name on them. If your problem becomes one of the tasks, nobody in the room is told whose it was.", "font-size:12px;") +
    p(`Answers close on ${esc(closeDate)}. If you have already sent yours, thank you, and please ignore this email.`, "font-size:12px;margin:0;");
  return {
    subject: "Three questions before {{event}}",
    html: shell({ preheader: "The tasks come from answers like yours. Two minutes.", body, foot: `<span style="font-family:${MONO};">${esc(t.ticket_ref)}</span>` }),
    text: `Two minutes before {{event}}\n\nHello ${first(t.name)}, the problems teams work on at {{event}} come from answers people send us. If you have not sent yours yet, it is three short questions and takes about two minutes.\n\nAnswer the three questions: ${answerUrl}\n\nYour answers are read without your name on them. Answers close on ${closeDate}. If you have already sent yours, thank you, and please ignore this email.\n`,
  };
}

// A {{org}} member's personal code for the member rate.
// fix: null for the first send; { codeChanged } when the admin corrected the
// member's name, code or email and is sending the code again.
export function memberCode(m, siteUrl, closeDate, fix = null) {
  const intro = !fix ? `Hello ${esc(first(m.name))}, as ${m.status === "intending" ? "an intending" : "a"} {{org}} member you can register for {{event}} at the member rate of ${ngn(PRICES.member)} instead of ${ngn(PRICES.standard)}. Here is your personal code.`
    : fix.codeChanged ? `Hello ${esc(first(m.name))}, thank you for letting us know. We have corrected your name on the {{org}} list to <b>${esc(m.name)}</b>, and your code has changed to match it. Please use the code below from now on. You can register at the member rate of ${ngn(PRICES.member)} instead of ${ngn(PRICES.standard)}.`
    : `Hello ${esc(first(m.name))}, thank you for letting us know. We have updated your details on the {{org}} list, and your name now reads <b>${esc(m.name)}</b>. Your code is below. You can register at the member rate of ${ngn(PRICES.member)} instead of ${ngn(PRICES.standard)}.`;
  const body = h1(fix ? "Your corrected member code for {{event}}" : "Your member code for {{event}}") +
    p(intro) +
    refBox("Your member code", m.code, "It is yours alone and works once, so please keep it to yourself.") +
    p("Open the registration page, choose <b>{{org}} member</b>, enter your code and confirm your name. Then fill in the rest and make the transfer.") +
    button(siteUrl, "Register for {{event}}") +
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;">${eventDays().map(([k, v]) =>
      `<tr><td valign="top" style="width:28px;padding:0 0 8px;font-family:${MONO};font-size:10px;font-weight:600;color:${C.blue};">${k}</td><td style="padding:0 0 8px;font-family:${FONT};font-size:12px;font-weight:500;color:${C.ink};">${v}</td></tr>`).join("")}</table>` +
    p(`Registration closes on ${esc(closeDate)}. Teams are built as seats fill, so the earlier you register the better the mix. If the name on this code is not yours, reply to this email.`, "font-size:12px;") +
    p("The {{event}} team<br>{{org}}", "font-size:12px;margin:0;");
  return {
    subject: fix ? "Your corrected {{org}} member code for {{event}}" : "Your {{org}} member code for {{event}}",
    html: shell({ preheader: `Your code for the ${ngn(PRICES.member)} member rate.`, body, foot: `Member code &middot; <span style="font-family:${MONO};">${esc(m.code)}</span>` }),
    text: `${fix ? "Your corrected member code for {{event}}" : "Your member code for {{event}}"}\n\n${intro.replace(/<[^>]+>/g, "")}\n\nYour member code: ${m.code}\nIt is yours alone and works once, so please keep it to yourself.\n\nOpen ${siteUrl}, choose {{org}} member, enter your code and confirm your name. Then fill in the rest and make the transfer.\n\n${eventDays().map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nRegistration closes on ${closeDate}. If the name on this code is not yours, reply to this email.\n\nThe {{event}} team\n{{org}}\n`,
  };
}

// To a partner's contact once their payment is confirmed: one claim link per
// seat. The partner level is never mentioned in any email.
export function partnerLinks(partner, seats) {
  const list = seats.map((s) => `<tr><td style="padding:8px 0;border-top:1px solid ${C.line};font-family:${FONT};font-size:12px;color:${C.ink};width:70px;"><b>Seat ${s.seat_no}</b></td>
    <td style="padding:8px 0;border-top:1px solid ${C.line};font-family:${MONO};font-size:12px;"><a href="${esc(s.url)}" style="color:${C.link};word-break:break-all;">${esc(s.url)}</a></td></tr>`).join("");
  const n = seats.length;
  const body = h1(n === 1 ? "Your {{event}} seat link" : "Your {{event}} seat links") +
    p(`Hello ${esc(first(partner.contact_name))}, thank you for sponsoring {{event}}. ${n === 1 ? "Here is the link for the seat" : `Here are the links for the ${word(n).toLowerCase()} seats`} that come with ${esc(partner.name)}'s sponsorship. Send each link to one person. They fill in their own details and their ticket comes straight to them.`) +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px;">${list}</table>` +
    p("Each link works once, for one person, so please send it to a named person rather than posting it in a group. If a link goes astray, reply to this email and we will replace it.", "font-size:12px;") +
    p(ONLINE() ? "Every seat covers both days: {{online_day}} online, and {{main_day}} at the {{venue}}." : "Every seat is for {{main_day}} at the {{venue}}.", "font-size:12px;margin:0;");
  return {
    subject: n === 1 ? "Your {{event}} sponsor seat link" : "Your {{event}} sponsor seat links",
    html: shell({ preheader: "Send each link to one person.", body, foot: esc(partner.name) }),
    text: `Your {{event}} seat links\n\nHello ${first(partner.contact_name)}, thank you for sponsoring {{event}}. Send each link to one person; they fill in their own details and their ticket comes straight to them.\n\n${seats.map((s) => `Seat ${s.seat_no}: ${s.url}`).join("\n")}\n\nEach link works once, for one person. If a link goes astray, reply to this email and we will replace it.\n`,
  };
}

export function adminLogin(url) {
  const body = h1("Sign in to {{event}} admin") +
    p("Use the button below to sign in. It works once and expires in 15 minutes.") +
    button(url, "Sign in") +
    p("If you did not ask for this, ignore this email. Nobody can sign in without the link.", "font-size:12px;margin:0;");
  return {
    subject: "Your {{event}} admin sign-in link",
    html: shell({ preheader: "Your sign-in link, valid for 15 minutes.", body, foot: "Admin" }),
    text: `Sign in to {{event}} admin (valid for 15 minutes, works once):\n${url}\n`,
  };
}

// Calendar invitation for advisers, attached to their confirmation.
export function adviserIcs(t) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//{{org}}//{{event}}//EN", "METHOD:PUBLISH", "BEGIN:VEVENT",
    `UID:${t.ticket_ref}@${new URL(URLS.site).hostname}`, `DTSTAMP:${stamp}`,
    `DTSTART:${DAYS.main.calendarStartUtc}`, `DTEND:${DAYS.main.calendarEndUtc}`,
    "SUMMARY:{{event}}, adviser and judge",
    "LOCATION:{{venue}}",
    `DESCRIPTION:Reference ${t.ticket_ref}. Arrive by {{main_time}} to collect your badge at the desk.`,
    "END:VEVENT", "END:VCALENDAR",
  ];
  return lines.join("\r\n") + "\r\n";
}

// Role pack covering note. The wording comes from the cover_email template;
// the paragraph holding the brief link becomes the one yellow button. Nothing
// from the brief itself, least of all a task, is ever in this email.
export function briefCover({ subject, paragraphs, link, ref }) {
  const body = paragraphs.map((para) => {
    if (para.includes(link)) {
      const label = para.replace(link, "").replace(/[:\s]+$/, "").trim();
      return (label ? p(esc(label)) : "") + button(link, "Open your brief");
    }
    return p(esc(para).replace(/\n/g, "<br>"));
  }).join("");
  return {
    subject,
    html: shell({ preheader: "Your brief opens on the morning of the day.", body, bare: true }),
    text: paragraphs.join("\n\n") + "\n",
  };
}

// The certificate email: the PDF is attached, and the link fetches it again.
// No footer, as on the certificate itself.
export function certificateEmail({ first: name, link, done = false }) {
  const body = p(`Dear ${esc(name)},`) +
    p("Thank you for being part of {{event_name}}. Your certificate is ready.") +
    (done
      ? p("Thank you for your feedback. Your certificate is here:") + button(link, "Download your certificate")
      : p("Before you download it, please tell us about your experience. It takes about three minutes, and your certificate download appears as soon as you send your answers.") + button(link, "Give feedback and get your certificate", true)) +
    p("Warm regards,<br>The {{event}} team, {{org}}", "margin:0;");
  const text = done
    ? `Dear ${name},\n\nThank you for being part of {{event_name}}. Your certificate is ready.\n\nDownload it here: ${link}\n\nWarm regards,\nThe {{event}} team, {{org}}\n`
    : `Dear ${name},\n\nThank you for being part of {{event_name}}. Your certificate is ready.\n\nBefore you download it, please tell us about your experience. It takes about three minutes, and your certificate download appears as soon as you send your answers:\n${link}\n\nWarm regards,\nThe {{event}} team, {{org}}\n`;
  return { subject: "Your {{event}} certificate", html: shell({ preheader: "Tell us about your experience, then download your certificate.", body, bare: true }), text };
}

// A thank-you to a judge, mentor, the marshal or a desk volunteer. The words
// are set on the E-certificates tab. The feedback link goes in before the
// sign-off. No footer.
export function thankYou({ subject, paragraphs, feedback = null }) {
  const last = paragraphs.length - 1;
  const ask = "We would love to hear how {{event}} was for you. It takes about three minutes:";
  const body = paragraphs.map((x, i) => (feedback && i === last && last > 0 ? p(ask) + button(feedback, "Share your feedback", true) : "") + p(esc(x).replace(/\n/g, "<br>"), i === last ? "margin:0;" : "")).join("");
  const parts = feedback && last > 0 ? [...paragraphs.slice(0, last), `${ask}\n${feedback}`, paragraphs[last]] : paragraphs;
  return { subject, html: shell({ preheader: paragraphs[1] || subject, body, bare: true }), text: parts.join("\n\n") + "\n" };
}

// The feedback link on its own: facilitators, or a reminder to anyone.
export function feedbackRequest({ first: name, link, reminder = false, certificate = false }) {
  const lead = reminder
    ? "A gentle reminder: we would still love to hear how {{event_name}} was for you."
    : "Thank you for being part of {{event_name}}. We would love to hear how it was for you.";
  const extra = certificate ? " Your certificate download appears as soon as you send your answers." : "";
  const body = p(`Dear ${esc(name || "there")},`) + p(lead + " It takes about three minutes." + extra) +
    button(link, certificate ? "Give feedback and get your certificate" : "Share your feedback", true) + p("Warm regards,<br>The {{event}} team, {{org}}", "margin:0;");
  return {
    subject: reminder ? "A reminder: your {{event}} feedback" : "How was {{event}} for you?",
    html: shell({ preheader: "Three minutes to tell us how it went.", body, bare: true }),
    text: `Dear ${name || "there"},\n\n${lead} It takes about three minutes.${extra}\n\n${link}\n\nWarm regards,\nThe {{event}} team, {{org}}\n`,
  };
}

// An email written on the Email tab: the admin's own words in the {{event_short}} look,
// paragraph by paragraph. No footer.
export function composed({ subject, paragraphs }) {
  const body = paragraphs.map((x, i) => p(esc(x).replace(/\n/g, "<br>"), i === paragraphs.length - 1 ? "margin:0;" : "")).join("");
  return { subject, html: shell({ preheader: (paragraphs[0] || subject).slice(0, 120), body, bare: true }), text: paragraphs.join("\n\n") + "\n" };
}

// To the sponsor after admin uploads their people. No footer.
export function uploadSummary({ first: name, n, used, seats, manage }) {
  const people = n === 1 ? "1 person" : `${n} people`;
  const body = p(`Hi ${esc(name || "there")},`) +
    p(`${used} of your ${seats} seats are now filled. Each person has been sent their ticket.`) +
    (manage ? p("You can see who is registered, and share your link for any seats still free, on your sponsor page:") + button(manage, "Open your sponsor page") : "") +
    p("The {{event}} team, {{org}}", "margin:0;");
  return {
    subject: `${people} registered for {{event}}`,
    html: shell({ preheader: `${used} of your ${seats} seats are now filled.`, body, bare: true }),
    text: `Hi ${name || "there"},\n\n${used} of your ${seats} seats are now filled. Each person has been sent their ticket.\n\n${manage ? `You can see who is registered, and share your link for any seats still free, on your sponsor page: ${manage}\n\n` : ""}The {{event}} team, {{org}}\n`,
  };
}

// A late addition, seated by hand, told their table when admin asks. No footer.
export function lateSeated({ first: name, table, no, link }) {
  const body = p(`Hello ${esc(name || "there")},`) +
    p(`You're at table <b>${no} · ${esc(table)}</b> for {{event}}. Find it by the number on your table when you arrive.`) +
    (link ? p("Your team room is open, so you can meet your team before the event:") + button(link, "Open your team room") : "") +
    p("See you there,<br>The {{event}} team, {{org}}", "margin:0;");
  return {
    subject: `Your table at {{event}}: ${table}`,
    html: shell({ preheader: `You're at table ${no}, ${table}.`, body, bare: true }),
    text: `Hello ${name || "there"},\n\nYou're at table ${no} · ${table} for {{event}}. Find it by the number on your table when you arrive.\n\n${link ? `Your team room is open, so you can meet your team before the event: ${link}\n\n` : ""}See you there,\nThe {{event}} team, {{org}}\n`,
  };
}

// The online day's joining link, to everyone who already has their ticket.
export function meetLinkMail({ first: name, link, staff }) {
  const body = h1("{{event}} starts today at {{online_time}}") +
    p(`Hello ${esc(name)}, {{event}} starts online today, {{online_day}}, at {{online_time}} on {{online_platform}}.`) +
    button(link, "Join on {{online_platform}}") +
    p(`If the button doesn't work, copy this link: <span style="word-break:break-all;">${esc(link)}</span>`, "font-size:12px;") +
    p(staff ? "Join a few minutes early. The main day's details are in your ticket and brief." : "Join a few minutes early. You'll hear the theme and meet your team. {{main_day}} is at the {{venue}}, from {{main_time}}.", "font-size:12px;");
  return {
    subject: "Today at {{online_time}}: your {{event}} {{online_platform}} link",
    html: shell({ preheader: "We start online today at {{online_time}}. Here is the link.", body, bare: true }),
    text: `{{event}} starts today at {{online_time}}\n\nHello ${name}, we start online today, {{online_day}}, at {{online_time}} on {{online_platform}}.\n\nJoin here: ${link}\n\n${staff ? "The main day's details are in your ticket and brief." : "{{main_day}} is at the {{venue}}, from {{main_time}}."}\n`,
  };
}
