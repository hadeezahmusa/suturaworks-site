// Where the pages send their requests, and the contact and privacy lines.
// Edit the values in event.config.js, not here.
import { URLS, ORG, EVENT, fill } from "./event.config.js";

// Local testing points at the Worker running on this computer.
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);

export const API = LOCAL ? "http://localhost:8787" : URLS.api;
export const CONTACT = ORG.contact;
export const PRIVACY = fill(EVENT.privacy);
