import { n as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BEfHee-H.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { d as Check, f as ArrowUp, s as ImagePlus } from "../_libs/lucide-react.mjs";
import { n as Ornament, r as Shell, t as Button } from "./Shell-DnhyF2nl.mjs";
import { a as objectType, i as numberType, n as enumType, o as stringType, r as literalType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-5-Y1eMHw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-B8eIJoS1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var uploadInput = objectType({
	display_name: stringType().trim().max(100),
	caption: stringType().trim().max(200),
	content_type: enumType([
		"image/jpeg",
		"image/png",
		"image/webp"
	]),
	file_size: numberType().int().positive().max(10485760),
	consent: literalType(true)
});
var createPhotoSubmissionUpload = createServerFn({ method: "POST" }).inputValidator((value) => uploadInput.parse(value)).handler(createSsrRpc("cdc09b8ece6a8a357af5df852fec7fa03c813b0599c939f62df74a01247ccd52"));
var finishPhotoSubmissionUpload = createServerFn({ method: "POST" }).inputValidator((value) => objectType({
	id: stringType().uuid(),
	upload_token: stringType().min(32).max(100)
}).parse(value)).handler(createSsrRpc("d109a735ba243e2f068f907ec176baba767ba3ae8bd047f48ff8a669cdf6d410"));
var MAX_FILE_SIZE = 10485760;
var ALLOWED_TYPES = [
	"image/jpeg",
	"image/png",
	"image/webp"
];
function Gallery() {
	const createUpload = useServerFn(createPhotoSubmissionUpload);
	const finishUpload = useServerFn(finishPhotoSubmissionUpload);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [sharedPhotos, setSharedPhotos] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		async function loadSharedPhotos() {
			const { data } = await supabase.from("gallery_photos").select("id,url,caption").order("created_at", { ascending: false });
			const signed = await Promise.all((data || []).map(async (photo) => {
				const { data: url } = await supabase.storage.from("wedding-photos").createSignedUrl(photo.url, 3600);
				return {
					...photo,
					url: url?.signedUrl || ""
				};
			}));
			setSharedPhotos(signed.filter((photo) => photo.url));
		}
		loadSharedPhotos();
	}, []);
	async function submit(event) {
		event.preventDefault();
		const formElement = event.currentTarget;
		setBusy(true);
		setError("");
		setMessage("");
		const form = new FormData(formElement);
		const files = form.getAll("photos").filter((value) => value instanceof File && value.size > 0);
		if (!files.length || files.length > 10) {
			setError("Choose between 1 and 10 photos to upload.");
			setBusy(false);
			return;
		}
		if (files.find((file) => !ALLOWED_TYPES.includes(file.type) || file.size > MAX_FILE_SIZE)) {
			setError("Use JPG, PNG, or WebP photos, each no larger than 10 MB.");
			setBusy(false);
			return;
		}
		try {
			for (const file of files) {
				const upload = await createUpload({ data: {
					display_name: String(form.get("display_name") || "").trim(),
					caption: String(form.get("caption") || "").trim(),
					content_type: file.type,
					file_size: file.size,
					consent: form.get("consent") === "on"
				} });
				const { error: uploadError } = await supabase.storage.from("wedding-photo-submissions").uploadToSignedUrl(upload.object_path, upload.upload_token, file, {
					contentType: file.type,
					upsert: false
				});
				if (uploadError) throw new Error(`Could not upload ${file.name}. ${uploadError.message}`);
				await finishUpload({ data: {
					id: upload.id,
					upload_token: upload.completion_token
				} });
			}
			formElement.reset();
			setMessage("Thank you! Your photos have been sent to Dayyan & Sevgi for review.");
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Your photos could not be uploaded. Please try again.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "photo-upload-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "SHARE THE MEMORIES"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Share your photos" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "photo-upload-intro",
				children: "We’d love to see the wedding through your eyes. Choose your favourite moments and send them to us here."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "photo-upload-form",
				onSubmit: submit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
						"Your name ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "(optional)" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "display_name",
							maxLength: 100,
							placeholder: "How should we credit you?"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
						"A note for your photos ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "(optional)" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "caption",
							maxLength: 200,
							placeholder: "Add a short caption"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "photo-file-label",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { size: 22 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Choose photos" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Up to 10 JPG, PNG, or WebP files · 10 MB each" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "photos",
								type: "file",
								accept: "image/jpeg,image/png,image/webp",
								multiple: true,
								required: true
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "photo-consent",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							name: "consent",
							required: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I have permission to share these photos and am happy for them to be considered for the wedding gallery." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						disabled: busy,
						children: [busy ? "Uploading photos…" : "Send photos", message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {})]
					})
				]
			}),
			message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "photo-upload-success",
				role: "status",
				children: message
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "form-error",
				role: "alert",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "photo-upload-note",
			}),
			sharedPhotos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shared-photos",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Photos from our reception" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shared-photo-grid",
					children: sharedPhotos.map((photo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: photo.url,
						target: "_blank",
						rel: "noreferrer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: photo.url,
							alt: photo.caption || "Wedding reception photo",
							loading: "lazy"
						}), photo.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: photo.caption })]
					}, photo.id))
				})]
			})
		]
	});
}
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {}) });
}
//#endregion
export { Page as component };
