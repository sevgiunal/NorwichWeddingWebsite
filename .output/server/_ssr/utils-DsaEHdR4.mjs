import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/utils-DsaEHdR4.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function createSecureToken() {
	if (!globalThis.crypto?.getRandomValues) throw new Error("Secure random token generation is unavailable in this browser.");
	const bytes = globalThis.crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(36));
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
//#endregion
export { createSecureToken as n, cn as t };
