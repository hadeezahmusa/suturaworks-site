// Prices, dates and the bank account, shared by the page and the Worker.
// The values live in event.config.js; this file holds the helpers.
// The Worker recomputes every amount from this file, so the page can never
// set its own price.

import { TICKETS, BANK as BANK_CFG, CLOSES_AT as CLOSES, ADVISERS_CLOSE_AT as ADV_CLOSE, RELEASE_AFTER_DAYS as RELEASE, EVENT } from "./event.config.js";

// Prices and ticket names come from event.config.js.
export const PRICES = {
  standard: TICKETS.standard.price,
  member: TICKETS.member.price,
  corporate: TICKETS.corporate.prices,
  sponsoredSeat: TICKETS.sponsored.seatPrice,
};
export const SPONSORED_MIN = TICKETS.sponsored.min;
export const GROUP_MAX = TICKETS.groupMax;
export const SPONSORED_MAX = TICKETS.sponsored.max;
export const TIER_NAME = {
  standard: TICKETS.standard.label,
  member: TICKETS.member.label,
  corporate: TICKETS.corporate.label,
  sponsored: TICKETS.sponsored.label,
  adviser: TICKETS.adviser.label,
};
export const BANK = BANK_CFG;
export const CLOSES_AT = CLOSES;
export const ADVISERS_CLOSE_AT = ADV_CLOSE;
export const RELEASE_AFTER_DAYS = RELEASE;
const TZ_MS = EVENT.timezone.offsetHours * 3600000;

export function amountFor(tier, size) {
  if (tier === "standard") return size >= 1 && size <= GROUP_MAX ? size * PRICES.standard : null;
  if (tier === "member") return PRICES.member;
  if (tier === "corporate") return PRICES.corporate[size] || null;
  if (tier === "sponsored") return size >= SPONSORED_MIN ? size * PRICES.sponsoredSeat : null;
  return 0;
}

export function ngn(n) {
  return EVENT.currency + String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export function word(n) {
  return WORDS[n] || String(n);
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// "30 October" for a closing time stored as the end of that day in the event timezone.
export function closeLabel(iso) {
  const d = new Date(Date.parse(iso) + TZ_MS - 60000);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}
// The stored closing time for a YYYY-MM-DD date: the end of that day in the event timezone.
export function closeAtFor(date) {
  return new Date(Date.parse(`${date}T24:00:00Z`) - TZ_MS).toISOString().replace(".000Z", "Z");
}
