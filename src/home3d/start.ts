import type { Look } from "./glasses";

/** The pair on the home page. Kept apart from build.ts, so the page does not load three.js to read it. */
export const START: Look = { shape: "square", color: "tortoise", size: "m", tint: "clear" };
