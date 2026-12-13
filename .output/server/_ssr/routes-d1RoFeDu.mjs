import { n as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useRouter, zt as isRedirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { c as Heart, d as Check, p as ArrowRight, u as Copy } from "../_libs/lucide-react.mjs";
import { i as createSecureToken, n as Ornament, r as Shell, t as Button } from "./Shell-nAEtlWDy.mjs";
import { a as stringType, i as objectType } from "../_libs/zod.mjs";
import { i as rsvpSchema } from "./wedding-B7JlcXyw.mjs";
import { t as CelebrationCards } from "./Celebrations-CmehZxBX.mjs";
import { t as Countdowns } from "./Countdown-DdqaOxxo.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-sF4eGjvz.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-d1RoFeDu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var embroidered_lace_default = "/assets/embroidered-lace-CZ03bscF.jpg";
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
					src: embroidered_lace_default,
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
						"S ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "&" }),
						" D"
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
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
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
				children: "Sevgi & Dayyan"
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
						children: "Your response is shared privately with Sevgi & Dayyan."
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [!opened && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Invitation, { onOpened }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		inert: !opened,
		"aria-hidden": !opened,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "welcome",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "tulip-spray",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 240 250",
						role: "presentation",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								className: "tulip-stem",
								d: "M118 244c-7-72-28-117-67-159m73 159c-2-82 2-140 25-196m-24 196c13-65 47-106 86-137M93 190c-20-31-38-40-59-38m88 22c23-27 43-33 66-30"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								className: "tulip-leaf",
								d: "M91 190c-31-28-49-26-57-38 26-3 48 8 57 38Zm22 18c-7-42-1-62 14-76 8 31 1 56-14 76Zm30 3c18-36 39-48 58-50-14 29-32 44-58 50Z"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								className: "tulip-bloom",
								d: "M43 86c-9-13-7-30 2-42 9 8 13 18 12 31 2-24 13-39 26-46 7 19 2 38-14 54 18-15 34-18 48-12-8 23-28 35-55 33-16-1-25-7-19-18Zm92-42c-8-15-2-31 8-42 8 10 10 22 6 35 7-24 21-36 35-40 3 20-6 39-25 51 21-11 37-10 49-1-12 21-34 29-60 21-15-5-22-13-13-24Zm47 89c-4-16 5-31 17-40 5 12 5 24-3 36 13-21 29-30 44-30-2 20-15 36-36 44 23-7 38-2 48 9-17 18-40 21-63 7-13-8-18-18-7-26Z"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "welcome-content",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "TOGETHER WITH OUR FAMILIES"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
							"Sevgi ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "&" }),
							" Dayyan"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "welcome-subtitle",
							children: "Together for a day filled with love and joy."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "welcome-introduction",
							children: "We invite you to celebrate our wedding with us in Norwich. It would mean so much to share this special day with you."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "welcome-dates",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SUNDAY · 21 MARCH 2027 · NORWICH" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "welcome-actions",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#wedding-details",
									children: "Wedding details"
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "link",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#rsvp",
								children: ["Kindly RSVP ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 14 })]
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CelebrationCards, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RsvpForm, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Countdowns, {})
		] })
	})] });
}
//#endregion
export { Index as component };
