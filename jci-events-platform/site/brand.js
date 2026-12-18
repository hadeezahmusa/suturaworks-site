// Fills {{placeholders}} (see event.config.js) in the page: text, titles,
// form labels and attributes, including anything the page adds later, and
// pop-up messages. Load it first on every page:
//   <script type="module" src="brand.js"></script>
import { fill, THEME, MODULES } from "./event.config.js";

const ATTRS = ["title", "placeholder", "alt", "aria-label", "content", "value", "data-tip"];
const has = (t) => typeof t === "string" && t.includes("{{");

function fillNode(node) {
  if (node.nodeType === 3) { if (has(node.nodeValue)) node.nodeValue = fill(node.nodeValue); return; }
  if (node.nodeType !== 1) return;
  for (const a of ATTRS) { const v = node.getAttribute && node.getAttribute(a); if (has(v)) node.setAttribute(a, fill(v)); }
  if (node.tagName === "SCRIPT" || node.tagName === "STYLE") return;
  for (const c of node.childNodes) fillNode(c);
}

fillNode(document.documentElement);
if (has(document.title)) document.title = fill(document.title);
new MutationObserver((list) => {
  for (const m of list) {
    if (m.type === "characterData") fillNode(m.target);
    else if (m.type === "attributes") fillNode(m.target);
    else m.addedNodes.forEach(fillNode);
  }
  if (has(document.title)) document.title = fill(document.title);
}).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });

for (const k of ["alert", "confirm", "prompt"]) {
  const orig = window[k].bind(window);
  window[k] = (msg, ...rest) => orig(fill(msg ?? ""), ...rest);
}
// Parts of the page marked data-module="name" disappear when that module is
// switched off in event.config.js (theme.css hides [data-module-off]).
function modules(root) {
  if (root.nodeType !== 1) return;
  const els = root.matches && root.matches("[data-module]") ? [root] : [];
  els.push(...root.querySelectorAll("[data-module]"));
  for (const el of els) if (MODULES[el.dataset.module] === false) el.setAttribute("data-module-off", "");
}
modules(document.documentElement);
new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(modules))).observe(document.documentElement, { subtree: true, childList: true });

// The main colours and fonts from THEME, as CSS variables (see theme.css).
const VARS = { primary: "--primary", secondary: "--primary-2", support: "--support", accent: "--accent", ink: "--ink", muted: "--mute", line: "--line", panel: "--panel",
  fontHeading: "--font-heading", fontBody: "--font-body", fontMono: "--font-mono" };
for (const [k, v] of Object.entries(VARS)) if (THEME[k]) document.documentElement.style.setProperty(v, THEME[k]);
document.documentElement.classList.add("ev-ready");
