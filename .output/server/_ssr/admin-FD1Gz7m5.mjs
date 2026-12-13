import { n as __toESM } from "../_runtime.mjs";
import { n as createSecureToken } from "./utils-DsaEHdR4.mjs";
import { t as supabase } from "./client-BEfHee-H.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as LogOut, l as Download, n as Upload, r as Pencil, t as X } from "../_libs/lucide-react.mjs";
import { n as Ornament, r as Shell, t as Button } from "./Shell-DnhyF2nl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-FD1Gz7m5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Admin() {
	const [allowed, setAllowed] = (0, import_react.useState)(false);
	const [signedIn, setSignedIn] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [search, setSearch] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [photos, setPhotos] = (0, import_react.useState)([]);
	const [submissions, setSubmissions] = (0, import_react.useState)([]);
	async function load() {
		setLoading(true);
		const { data: { user } } = await supabase.auth.getUser();
		setSignedIn(!!user);
		if (user) {
			const { data, error } = await supabase.rpc("has_role", {
				_user_id: user.id,
				_role: "admin"
			});
			setAllowed(data === true);
			if (error) setError("Access could not be checked.");
			if (data) {
				let collected = [];
				for (let start = 0;; start += 1e3) {
					const { data: page, error } = await supabase.from("rsvps").select("*").order("created_at", { ascending: false }).range(start, start + 999);
					if (error) {
						setError(error.message);
						break;
					}
					collected = collected.concat(page || []);
					if (!page || page.length < 1e3) break;
				}
				setRows(collected);
				const { data: p } = await supabase.from("gallery_photos").select("id,url,caption");
				setPhotos(p || []);
				const { data: guestPhotos, error: guestPhotoError } = await supabase.from("photo_submissions").select("*").eq("status", "pending").order("created_at", { ascending: false });
				if (guestPhotoError) setError("Guest uploads could not be loaded.");
				const previews = await Promise.all((guestPhotos || []).map(async (submission) => {
					const { data: signed } = await supabase.storage.from("wedding-photo-submissions").createSignedUrl(submission.object_path, 3600);
					return {
						...submission,
						preview_url: signed?.signedUrl || ""
					};
				}));
				setSubmissions(previews.filter((submission) => submission.preview_url));
			}
		}
		setLoading(false);
	}
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	async function approvePhoto(submission) {
		setBusy(true);
		setError("");
		const { data: file, error: downloadError } = await supabase.storage.from("wedding-photo-submissions").download(submission.object_path);
		if (downloadError || !file) {
			setError("This photo could not be opened. Please try again.");
			setBusy(false);
			return;
		}
		const extension = submission.object_path.split(".").pop() || "jpg";
		const approvedPath = `guest/${submission.id}.${extension}`;
		const { error: uploadError } = await supabase.storage.from("wedding-photos").upload(approvedPath, file, {
			contentType: file.type,
			upsert: false
		});
		if (uploadError) {
			setError(uploadError.message);
			setBusy(false);
			return;
		}
		const caption = submission.caption || (submission.display_name ? `Shared by ${submission.display_name}` : "Wedding reception");
		const { error: galleryError } = await supabase.from("gallery_photos").insert({
			url: approvedPath,
			caption
		});
		if (galleryError) {
			await supabase.storage.from("wedding-photos").remove([approvedPath]);
			setError(galleryError.message);
			setBusy(false);
			return;
		}
		const { error: reviewError } = await supabase.from("photo_submissions").update({
			status: "approved",
			approved_path: approvedPath
		}).eq("id", submission.id);
		if (reviewError) {
			await supabase.from("gallery_photos").delete().eq("url", approvedPath);
			await supabase.storage.from("wedding-photos").remove([approvedPath]);
			setError(reviewError.message);
		} else {
			await supabase.storage.from("wedding-photo-submissions").remove([submission.object_path]);
			setNote("Photo approved and added to the gallery.");
			await load();
		}
		setBusy(false);
	}
	async function rejectPhoto(submission) {
		setBusy(true);
		setError("");
		const { error: removeError } = await supabase.storage.from("wedding-photo-submissions").remove([submission.object_path]);
		if (removeError) {
			setError(removeError.message);
			setBusy(false);
			return;
		}
		const { error: updateError } = await supabase.from("photo_submissions").update({ status: "rejected" }).eq("id", submission.id);
		if (updateError) setError(updateError.message);
		else {
			setNote("Photo removed from the review queue.");
			await load();
		}
		setBusy(false);
	}
	async function login(e) {
		e.preventDefault();
		setBusy(true);
		setError("");
		const f = new FormData(e.currentTarget);
		const { error } = await supabase.auth.signInWithPassword({
			email: String(f.get("email")),
			password: String(f.get("password"))
		});
		if (error) setError(error.message);
		else await load();
		setBusy(false);
	}
	const filtered = rows.filter((r) => r.full_name.toLowerCase().includes(search.toLowerCase()) && (filter === "all" || r.attendance === filter || filter === "newcastle" && r.attendance === "both" || filter === "norwich" && r.attendance === "both"));
	function exportCsv() {
		const csv = [[
			"Name",
			"Email",
			"Attendance",
			"Newcastle guests",
			"Norwich guests",
			"Dietary",
			"Allergies",
			"Message",
			"Status",
			"Submitted"
		], ...filtered.map((r) => [
			r.full_name,
			r.email.endsWith("@no-email.invalid") ? "" : r.email,
			r.attendance,
			r.newcastle_guests,
			r.norwich_guests,
			r.dietary.join("; "),
			r.allergies,
			r.message,
			r.status,
			r.created_at
		])].map((row) => row.map((v) => {
			let text = String(v);
			if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
			return "\"" + text.replaceAll("\"", "\"\"") + "\"";
		}).join(",")).join("\r\n");
		const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" }));
		const a = document.createElement("a");
		a.href = url;
		a.download = `wedding-guests-${filter}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	}
	async function update(id, status) {
		const { error } = await supabase.from("rsvps").update({
			status,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", id);
		if (error) setError(error.message);
		else setRows(rows.map((r) => r.id === id ? {
			...r,
			status
		} : r));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "admin-page",
		children: [
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Checking your access…" }) : !allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "admin-login",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "SEVGI & DAYYAN"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "For the couple" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
					signedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This account has not been granted access to the wedding guest lists." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: async () => {
							await supabase.auth.signOut();
							setSignedIn(false);
						},
						children: "Sign out"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: login,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Email address", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "email",
								type: "email",
								required: true,
								autoComplete: "email"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "password",
								type: "password",
								required: true,
								autoComplete: "current-password"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								className: "w-full",
								disabled: busy,
								children: busy ? "Signing in…" : "Sign in"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: async (e) => {
							e.preventDefault();
							const f = new FormData(e.currentTarget);
							const { error } = await supabase.auth.resetPasswordForEmail(String(f.get("email")), { redirectTo: window.location.origin + "/reset-password" });
							setNote(error ? error.message : "Check your email for a password reset link.");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Password reset email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "email",
							type: "email",
							required: true
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "link",
							children: "Reset password"
						})]
					})] })
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "admin-toolbar",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mb-0",
						children: "Our guest lists"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: async () => {
							await supabase.auth.signOut();
							setAllowed(false);
							setSignedIn(false);
							setRows([]);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), "Sign out"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "admin-summary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rows.length }), "Households"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rows.reduce((a, r) => a + r.newcastle_guests, 0) }), "Newcastle guests"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rows.reduce((a, r) => a + r.norwich_guests, 0) }), "Norwich guests"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rows.filter((r) => r.attendance === "both").length }), "Attending both"] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "admin-tabs",
					children: [
						"all",
						"newcastle",
						"norwich",
						"both",
						"declined"
					].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: filter === v ? "default" : "outline",
						onClick: () => setFilter(v),
						children: v === "all" ? "All responses" : v.charAt(0).toUpperCase() + v.slice(1)
					}, v))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "admin-toolbar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": "Search guests by name",
							placeholder: "Search guests by name",
							value: search,
							onChange: (e) => setSearch(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: exportCsv,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Export CSV"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [filtered.length, " responses"] })
					]
				}),
				editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "admin-edit",
					onSubmit: async (e) => {
						e.preventDefault();
						const f = new FormData(e.currentTarget);
						const n = Number(f.get("newcastle_guests"));
						const w = Number(f.get("norwich_guests"));
						const { error } = await supabase.from("rsvps").update({
							full_name: String(f.get("full_name")),
							newcastle_guests: n,
							norwich_guests: w,
							attendance: n > 0 ? w > 0 ? "both" : "newcastle" : w > 0 ? "norwich" : "declined",
							dietary: String(f.get("dietary")).split(",").map((v) => v.trim()).filter(Boolean),
							allergies: String(f.get("allergies")),
							message: String(f.get("message")),
							updated_at: (/* @__PURE__ */ new Date()).toISOString()
						}).eq("id", editing.id);
						if (error) setError(error.message);
						else {
							setEditing(null);
							await load();
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: ["Edit ", editing.full_name] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Full name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "full_name",
							required: true,
							defaultValue: editing.full_name
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "form-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Newcastle guests", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "newcastle_guests",
								type: "number",
								min: 0,
								max: 100,
								required: true,
								defaultValue: editing.newcastle_guests
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Norwich guests", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "norwich_guests",
								type: "number",
								min: 0,
								max: 100,
								required: true,
								defaultValue: editing.norwich_guests
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Dietary requirements (comma-separated)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "dietary",
							defaultValue: editing.dietary.join(", ")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Allergies", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							name: "allergies",
							defaultValue: editing.allergies
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Message", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							name: "message",
							defaultValue: editing.message
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { children: "Save changes" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => setEditing(null),
							type: "button",
							children: "Cancel"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "table-scroll",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Guest" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Reception response" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Newcastle" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Norwich" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Dietary & allergies" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Message" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
							r.full_name,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							r.email.endsWith("@no-email.invalid") ? "" : r.email
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.attendance }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.newcastle_guests }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.norwich_guests }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
							r.dietary.join(", "),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							r.allergies
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.message || "—" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": `Status for ${r.full_name}`,
							value: r.status,
							onChange: (e) => void update(r.id, e.target.value),
							children: [
								"pending",
								"confirmed",
								"declined"
							].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: v }, v))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							variant: "ghost",
							"aria-label": `Edit ${r.full_name}`,
							onClick: () => setEditing(r),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
						}) })
					] }, r.id)) })] }), !filtered.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No responses yet." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "admin-photos guest-submissions",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Guest photo submissions" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Review photos before adding them to the public gallery." }),
						submissions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "guest-submission-grid",
							children: submissions.map((submission) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "guest-submission",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: submission.preview_url,
										alt: submission.caption || "Guest submitted wedding photo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: submission.caption || "Wedding photo" }),
										submission.display_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Shared by ", submission.display_name] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: new Date(submission.created_at).toLocaleString() })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "guest-submission-actions",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											disabled: busy,
											onClick: () => void approvePhoto(submission),
											children: "Approve to gallery"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											disabled: busy,
											onClick: () => void rejectPhoto(submission),
											children: "Remove"
										})]
									})
								]
							}, submission.id))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No photos are waiting for review." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "admin-photos",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Our photographs" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: async (e) => {
								e.preventDefault();
								setBusy(true);
								setError("");
								const f = new FormData(e.currentTarget);
								const file = f.get("photo");
								if (!(file instanceof File) || !file.size) {
									setBusy(false);
									return;
								}
								if (![
									"image/jpeg",
									"image/png",
									"image/webp"
								].includes(file.type) || file.size > 10485760) {
									setError("Choose a JPG, PNG or WebP photograph under 10 MB.");
									setBusy(false);
									return;
								}
								const path = createSecureToken() + "." + (file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg");
								const { error } = await supabase.storage.from("wedding-photos").upload(path, file);
								if (error) setError(error.message);
								else {
									const { error } = await supabase.from("gallery_photos").insert({
										url: path,
										caption: String(f.get("caption") || "")
									});
									if (error) setError(error.message);
									else {
										setNote("Photograph added to your gallery.");
										await load();
									}
								}
								setBusy(false);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Photograph", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "photo",
									type: "file",
									accept: "image/jpeg,image/png,image/webp",
									required: true
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Caption", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "caption",
									maxLength: 200
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: busy,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}), "Upload photograph"]
								})
							]
						}),
						photos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "admin-toolbar",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.caption || "Wedding photograph" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": `Remove ${p.caption || "photograph"}`,
								onClick: async () => {
									const { error } = await supabase.storage.from("wedding-photos").remove([p.url]);
									if (error) {
										setError(error.message);
										return;
									}
									const { error: dbError } = await supabase.from("gallery_photos").delete().eq("id", p.id);
									if (dbError) setError(dbError.message);
									else await load();
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
							})]
						}, p.id))
					]
				})
			] }),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "form-error",
				role: "alert",
				children: error
			}),
			note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				children: note
			})
		]
	}) });
}
//#endregion
export { Admin as component };
