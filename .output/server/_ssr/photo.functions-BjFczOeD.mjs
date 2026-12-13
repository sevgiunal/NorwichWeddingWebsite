import { n as createSecureToken } from "./utils-DsaEHdR4.mjs";
import { a as objectType, i as numberType, n as enumType, o as stringType, r as literalType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/photo.functions-BjFczOeD.js
var MAX_FILE_SIZE = 10485760;
var ALLOWED_TYPES = [
	"image/jpeg",
	"image/png",
	"image/webp"
];
var uploadInput = objectType({
	display_name: stringType().trim().max(100),
	caption: stringType().trim().max(200),
	content_type: enumType(ALLOWED_TYPES),
	file_size: numberType().int().positive().max(MAX_FILE_SIZE),
	consent: literalType(true)
});
var extensions = {
	"image/jpeg": "jpg",
	"image/png": "png",
	"image/webp": "webp"
};
async function hash(value) {
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
	return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
var createPhotoSubmissionUpload_createServerFn_handler = createServerRpc({
	id: "cdc09b8ece6a8a357af5df852fec7fa03c813b0599c939f62df74a01247ccd52",
	name: "createPhotoSubmissionUpload",
	filename: "src/lib/photo.functions.ts"
}, (opts) => createPhotoSubmissionUpload.__executeServer(opts));
var createPhotoSubmissionUpload = createServerFn({ method: "POST" }).inputValidator((value) => uploadInput.parse(value)).handler(createPhotoSubmissionUpload_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const id = crypto.randomUUID();
	const completionToken = createSecureToken();
	const objectPath = `submissions/${id}.${extensions[data.content_type]}`;
	const { error: insertError } = await supabaseAdmin.from("photo_submissions").insert({
		id,
		object_path: objectPath,
		display_name: data.display_name,
		caption: data.caption,
		status: "uploading",
		upload_token_hash: await hash(completionToken)
	});
	if (insertError) throw new Error("We couldn’t prepare this photo upload. Please try again.");
	const { data: signedUpload, error: signedError } = await supabaseAdmin.storage.from("wedding-photo-submissions").createSignedUploadUrl(objectPath, { upsert: false });
	if (signedError || !signedUpload) {
		await supabaseAdmin.from("photo_submissions").delete().eq("id", id);
		throw new Error("We couldn’t prepare this photo upload. Please try again.");
	}
	return {
		id,
		object_path: objectPath,
		upload_token: signedUpload.token,
		completion_token: completionToken
	};
});
var finishPhotoSubmissionUpload_createServerFn_handler = createServerRpc({
	id: "d109a735ba243e2f068f907ec176baba767ba3ae8bd047f48ff8a669cdf6d410",
	name: "finishPhotoSubmissionUpload",
	filename: "src/lib/photo.functions.ts"
}, (opts) => finishPhotoSubmissionUpload.__executeServer(opts));
var finishPhotoSubmissionUpload = createServerFn({ method: "POST" }).inputValidator((value) => objectType({
	id: stringType().uuid(),
	upload_token: stringType().min(32).max(100)
}).parse(value)).handler(finishPhotoSubmissionUpload_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: submission, error: readError } = await supabaseAdmin.from("photo_submissions").select("object_path").eq("id", data.id).eq("upload_token_hash", await hash(data.upload_token)).eq("status", "uploading").maybeSingle();
	if (readError || !submission) throw new Error("This photo upload has expired. Please try again.");
	const [folder, filename] = submission.object_path.split("/");
	const { data: objects, error: listError } = await supabaseAdmin.storage.from("wedding-photo-submissions").list(folder, {
		search: filename,
		limit: 1
	});
	const object = objects?.find((item) => item.name === filename);
	const actualSize = Number(object?.metadata?.size);
	const actualType = String(object?.metadata?.mimetype || "");
	if (listError || !object || !actualSize || actualSize > MAX_FILE_SIZE || !ALLOWED_TYPES.includes(actualType)) {
		await supabaseAdmin.storage.from("wedding-photo-submissions").remove([submission.object_path]);
		await supabaseAdmin.from("photo_submissions").update({
			status: "rejected",
			upload_token_hash: null
		}).eq("id", data.id);
		throw new Error("This photo couldn’t be verified. Please try uploading it again.");
	}
	const { error: updateError } = await supabaseAdmin.from("photo_submissions").update({
		status: "pending",
		upload_token_hash: null
	}).eq("id", data.id);
	if (updateError) throw new Error("Your photo uploaded, but we couldn’t finish submitting it. Please contact Dayyan & Sevgi.");
	return { submitted: true };
});
//#endregion
export { createPhotoSubmissionUpload_createServerFn_handler, finishPhotoSubmissionUpload_createServerFn_handler };
