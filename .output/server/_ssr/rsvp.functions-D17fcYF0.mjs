import { a as objectType, o as stringType } from "../_libs/zod.mjs";
import { i as rsvpSchema } from "./wedding-BPERpBS0.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rsvp.functions-D17fcYF0.js
async function hash(token) {
	const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
	return Array.from(new Uint8Array(bytes)).map((v) => v.toString(16).padStart(2, "0")).join("");
}
var saveRsvp_createServerFn_handler = createServerRpc({
	id: "b1636011dbc03cbb82ba8a710d65f8ef43ba29fd0deb0b3174f62146fb9905b8",
	name: "saveRsvp",
	filename: "src/lib/rsvp.functions.ts"
}, (opts) => saveRsvp.__executeServer(opts));
var saveRsvp = createServerFn({ method: "POST" }).inputValidator((v) => rsvpSchema.parse(v)).handler(saveRsvp_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const edit_hash = await hash(data.token);
	const { token: _, ...fields } = data;
	const { data: existing, error: readError } = await supabaseAdmin.from("rsvps").select("id,email").eq("edit_hash", edit_hash).maybeSingle();
	if (readError) throw new Error("Your response could not be saved. Please try again.");
	const values = {
		...fields,
		email: existing?.email ?? `${edit_hash}@no-email.invalid`,
		edit_hash,
		status: fields.attendance === "declined" ? "declined" : "pending",
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	};
	const result = existing ? await supabaseAdmin.from("rsvps").update(values).eq("id", existing.id) : await supabaseAdmin.from("rsvps").insert(values);
	if (result.error) throw new Error(result.error.code === "23505" ? "This response already exists. Please use your private update code." : "Your response could not be saved. Please try again.");
	return { saved: true };
});
var readRsvp_createServerFn_handler = createServerRpc({
	id: "e34e407991a0f7ed15bdca3c6153a511f5471b0ffc28793a13a1dab59c759a6d",
	name: "readRsvp",
	filename: "src/lib/rsvp.functions.ts"
}, (opts) => readRsvp.__executeServer(opts));
var readRsvp = createServerFn({ method: "POST" }).inputValidator((v) => objectType({ token: stringType().min(32).max(100) }).parse(v)).handler(readRsvp_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: row, error } = await supabaseAdmin.from("rsvps").select("full_name,attendance,newcastle_guests,norwich_guests,dietary,allergies,message").eq("edit_hash", await hash(data.token)).maybeSingle();
	if (error || !row) throw new Error("No response matches this private update code.");
	return row;
});
//#endregion
export { readRsvp_createServerFn_handler, saveRsvp_createServerFn_handler };
