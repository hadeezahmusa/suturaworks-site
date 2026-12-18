// Server-side settings. The event-specific values (theme, tables, sponsor
// levels) come from site/event.config.js; this file adds the fixed rules.
import { THEME as THEME_CFG, SEATING, SPONSOR_LEVELS } from "../../site/event.config.js";

export const THEME = THEME_CFG;
// The same CSS variables as site/theme.css, for pages the Worker draws
// (admin, print packs, judges' and stage screens).
export const CSS_VARS = `--primary:${THEME.primary};--primary-2:${THEME.secondary || THEME.primary};--accent:${THEME.accent};--support:${THEME.support || THEME.primary};` +
  `--support-bright:color-mix(in srgb,var(--support) 55%,#fff);--primary-deep:color-mix(in srgb,var(--primary) 78%,#000);--primary-deeper:color-mix(in srgb,var(--primary) 60%,#000);` +
  `--primary-lift:color-mix(in srgb,var(--primary) 85%,#fff);--primary-soft:color-mix(in srgb,var(--primary) 35%,#fff);--on-primary-soft:color-mix(in srgb,var(--primary) 15%,#fff);--tint:color-mix(in srgb,var(--primary) 10%,#fff);` +
  `--ink:${THEME.ink};--body:${THEME.muted};--mute:${THEME.muted};--line:${THEME.line};--rule:color-mix(in srgb,${THEME.line} 80%,#000);--panel:${THEME.panel};--bg:${THEME.panel};--card:#fff;` +
  `--font-heading:${THEME.fontHeading};--font-body:${THEME.fontBody};--font-mono:${THEME.fontMono};` +
  `--navy:var(--primary);--blue:var(--primary-2);--yel:var(--accent);--teal:var(--support)`;

// Tables: seats and names from the config. More open by themselves as needed
// and take the next name, then "Table 10", "Table 11" and so on.
export const TABLE_CAPACITY = SEATING.capacity;
export const INITIAL_TABLES = SEATING.initialTables;
export const TABLE_NAMES = SEATING.names;
export function tableName(i) {
  return TABLE_NAMES[i] || `Table ${i + 1}`;
}

// Partner levels. There is deliberately no limit on how many partners take a
// level. The amount is copied onto the partner when it is created, so a later
// change here never rewrites an existing partnership.
export const PARTNER_LEVELS = SPONSOR_LEVELS;

// Organisation answers that say nothing about where someone works, so they
// never keep two people apart at a table.
export const ORG_IGNORE = ["none", "nil", "n a", "na", "not applicable", "self", "self employed", "selfemployed", "student", "freelance", "freelancer", "unemployed", "nysc", "corps member", "corper", "retired", "private", "individual"];

// Endings dropped before comparing organisations, so "Zenith Bank Plc" and
// "zenith bank" count as the same place.
export const ORG_SUFFIXES = ["ltd", "limited", "plc", "llc", "inc", "incorporated", "co", "company", "nig", "nigeria", "ng"];

// Ring colours for organisations with two or more people seated. Reused in
// turn when they run out. Red is kept for a clash.
export const RING_COLOURS = ["#2F6F4E", "#1A5AA8", "#A87D2C", "#7C3F8C", "#1F7D87", "#8A5A2B"];
export const CLASH_COLOUR = "#B3402D";
