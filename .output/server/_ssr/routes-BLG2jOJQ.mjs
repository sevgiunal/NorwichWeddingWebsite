import { n as __toESM } from "../_runtime.mjs";
import { n as createSecureToken } from "./utils-DsaEHdR4.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as Copy, g as ArrowRight, p as Check, u as Heart } from "../_libs/lucide-react.mjs";
import { n as Ornament, r as Shell, t as Button } from "./Shell-DljMpn7H.mjs";
import { a as objectType, o as stringType } from "../_libs/zod.mjs";
import { i as rsvpSchema, t as events } from "./wedding-BPERpBS0.mjs";
import { r as walima_table_default, t as CelebrationCards } from "./Celebrations-DPGrquMX.mjs";
import { t as Countdowns } from "./Countdown-C5ojhJ0e.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-BkQFskFb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BLG2jOJQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var greenbackground_default = "/assets/greenbackground-yfR73Chj.jpeg";
function Invitation({ onOpened }) {
	const [opening, setOpening] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = "";
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!opening) return;
		const id = setTimeout(onOpened, 1800);
		return () => clearTimeout(id);
	}, [opening, onOpened]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `invitation ${opening ? "is-opening" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "lace-panels",
			children: [
				"top",
				"right",
				"bottom",
				"left"
			].map((side) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `lace-panel lace-${side}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: greenbackground_default,
					alt: "",
					width: "1536",
					height: "1536"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "panel-edge" })]
			}, side))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			className: "wax-seal",
			"aria-label": "Open our wedding invitation",
			onClick: () => setOpening(true),
			disabled: opening,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "seal-ornament",
					"aria-hidden": "true",
					children: "❧"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "seal-initials",
					children: [
						"D ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "&" }),
						" S"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "seal-ornament lower",
					"aria-hidden": "true",
					children: "❧"
				})
			]
		})]
	});
}
var saveRsvp = createServerFn({ method: "POST" }).inputValidator((v) => rsvpSchema.parse(v)).handler(createSsrRpc("b1636011dbc03cbb82ba8a710d65f8ef43ba29fd0deb0b3174f62146fb9905b8"));
var readRsvp = createServerFn({ method: "POST" }).inputValidator((v) => objectType({ token: stringType().min(32).max(100) }).parse(v)).handler(createSsrRpc("e34e407991a0f7ed15bdca3c6153a511f5471b0ffc28793a13a1dab59c759a6d"));
function RsvpForm() {
	const [attendance, setAttendance] = (0, import_react.useState)("norwich");
	const [token, setToken] = (0, import_react.useState)("");
	const [success, setSuccess] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [updating, setUpdating] = (0, import_react.useState)(false);
	const [defaults, setDefaults] = (0, import_react.useState)({});
	const save = useServerFn(saveRsvp);
	const read = useServerFn(readRsvp);
	(0, import_react.useEffect)(() => {
		setToken(localStorage.getItem("wedding-update-code") || createSecureToken());
	}, []);
	async function submit(e) {
		e.preventDefault();
		setBusy(true);
		setError("");
		const f = new FormData(e.currentTarget);
		try {
			await save({ data: {
				full_name: String(f.get("full_name")),
				attendance,
				newcastle_guests: 0,
				norwich_guests: attendance === "norwich" ? Number(f.get("norwich_guests")) : 0,
				dietary: Array.isArray(defaults["dietary"]) ? defaults["dietary"].map(String) : [],
				allergies: String(defaults["allergies"] || ""),
				message: String(defaults["message"] || ""),
				token
			} });
			localStorage.setItem("wedding-update-code", token);
			setSuccess(true);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Please try again.");
		} finally {
			setBusy(false);
		}
	}
	if (success) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "rsvp",
		className: "rsvp-page confirmation",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 35 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "WITH ALL OUR LOVE"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: attendance === "declined" ? "Thank you for letting us know" : "We can’t wait to celebrate with you" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Your response has been received.", attendance !== "declined" && " We cannot wait to celebrate with you."] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "script-signature",
				children: "Dayyan & Sevgi"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "update-code",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "YOUR PRIVATE UPDATE CODE" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						readOnly: true,
						value: token,
						"aria-label": "Your private update code"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: () => navigator.clipboard.writeText(token),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), "Copy code"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Keep this code to update your response on another device." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "link",
				onClick: () => setSuccess(false),
				children: ["Update your response ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "rsvp",
		className: "rsvp-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "WE WOULD LOVE TO CELEBRATE WITH YOU"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Kindly RSVP" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "rsvp-family-names",
						children: events.norwich.rsvpFamilies.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: name }, name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Please let us know if you’ll join us in Norwich on Sunday 21 March 2027." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "link",
				onClick: () => {
					setUpdating(!updating);
					setError("");
				},
				children: updating ? "Return to RSVP" : "Already replied? Update your RSVP"
			}),
			updating && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "update-form",
				onSubmit: async (e) => {
					e.preventDefault();
					setBusy(true);
					setError("");
					const f = new FormData(e.currentTarget);
					const t = String(f.get("code"));
					try {
						const row = await read({ data: { token: t } });
						setDefaults(row);
						setAttendance(row.attendance === "declined" ? "declined" : "norwich");
						setToken(t);
						setUpdating(false);
					} catch (err) {
						setError(err instanceof Error ? err.message : "Please try again.");
					} finally {
						setBusy(false);
					}
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Private update code", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "code",
					required: true,
					minLength: 32,
					defaultValue: token
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: busy,
					children: "Find my response"
				})]
			}),
			!updating && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "rsvp-form",
				onSubmit: submit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "form-row",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
							"Full name",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "full_name",
								autoComplete: "name",
								required: true,
								minLength: 2,
								maxLength: 150,
								defaultValue: String(defaults["full_name"] || ""),
								placeholder: "Your full name"
							})
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "Will you join us for our wedding?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "attendance-options",
						children: [[
							"norwich",
							"Joyfully accepts",
							"Norwich · 21 March 2027"
						], [
							"declined",
							"Sadly, cannot attend",
							"Sending our love"
						]].map(([value, label, detail]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: attendance === value ? "attendance-option selected" : "attendance-option",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "radio",
									name: "attendance",
									value,
									checked: attendance === value,
									onChange: () => setAttendance(value ?? "norwich")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: detail })] }),
								attendance === value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 })
							]
						}, value))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "form-row",
						children: attendance === "norwich" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Guests at Norwich", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "norwich_guests",
							type: "number",
							required: true,
							min: 1,
							max: 100,
							defaultValue: Number(defaults["norwich_guests"] || 1)
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "submit-rsvp",
						type: "submit",
						disabled: busy || !token,
						children: [busy ? "Saving your response…" : "Send your RSVP", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "fine-print",
						children: "Your response is shared privately with Dayyan & Sevgi."
					})
				]
			}, String(defaults["full_name"] || "new")),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "form-error",
				children: error
			})
		]
	});
}
function Index() {
	const [opened, setOpened] = (0, import_react.useState)(false);
	const onOpened = (0, import_react.useCallback)(() => setOpened(true), []);
	const event = events.norwich;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [!opened && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Invitation, { onOpened }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		inert: !opened,
		"aria-hidden": !opened,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "welcome editorial-hero",
				style: { backgroundImage: `linear-gradient(90deg, rgb(24 37 29 / 72%), rgb(24 37 29 / 42%)), url(${walima_table_default})` },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "welcome-content",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "TOGETHER WITH THEIR FAMILIES"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "hero-family-names",
							children: [
								event.groomFamily,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								event.brideFamily
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hero-invitation",
							children: "invite you to celebrate the Walima of"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
							"Dayyan ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "&" }),
							" Sevgi"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-rule" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "welcome-introduction",
							children: "A day of love, family and blessings at Dunston Hall."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "welcome-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#wedding-details",
									children: "Explore the day"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#rsvp",
									children: ["Kindly RSVP ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 14 })]
								})
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "date-band",
				"aria-label": "Wedding date and location",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.date }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DUNSTON HALL · NORWICH" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CelebrationCards, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RsvpForm, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Countdowns, {})
		] })
	})] });
}
//#endregion
export { Index as component };
