import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { n as Ornament, t as Button } from "./Shell-DljMpn7H.mjs";
import { t as events } from "./wedding-BPERpBS0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Celebrations-DPGrquMX.js
var import_jsx_runtime = require_jsx_runtime();
var dunstonhall_default = "/assets/dunstonhall-Bkw4n3ox.jpg";
var walima_table_default = "/assets/walima-table-DM5OcBfX.jpg";
var horse_default = "/assets/horse-CQv3xBYy.jpg";
var dresscode_default = "/assets/dresscode-uXQaIFoQ.png";
var parking_default = "/assets/parking-CY9Uyklr.jpg";
var eventImages = { norwich: walima_table_default };
function ArabicInvitationText({ event }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "arabic-passage",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "arabic-script",
			lang: "ar",
			dir: "rtl",
			children: event.arabicVerse
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "verse-translation",
			children: event.verseTranslation
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "arabic-blessing",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "arabic-script",
			lang: "ar",
			dir: "rtl",
			children: event.arabicBlessing
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "invitation-blessing",
			children: event.blessing
		})]
	})] });
}
function ParkingDetails({ event }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "parking-feature",
		"aria-labelledby": "parking-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "parking-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "GETTING HERE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "parking-heading",
					children: "Parking"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.parkingDirections })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "parking-illustration",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: parking_default,
				alt: "Watercolour illustration of a green vintage car",
				width: "1200",
				height: "675"
			})
		})]
	});
}
function DressCodeDetails() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "parking-feature dress-code-feature",
		"aria-labelledby": "dress-code-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "parking-copy dress-code-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "ATTIRE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "dress-code-heading",
					children: "Dress code"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Formal" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "dress-code-illustration",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				className: "dress-code-image",
				src: dresscode_default,
				alt: "Illustration of an elegant formal table setting",
				width: "1152",
				height: "2048"
			})
		})]
	});
}
function CelebrationCards() {
	const event = events.norwich;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "celebrations-section",
		id: "wedding-details",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "editorial-story",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "editorial-photo horse-photo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: horse_default,
						alt: "A horse in the grounds of a country estate",
						width: "736",
						height: "952"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "editorial-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArabicInvitationText, { event }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.description }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "editorial-prayer",
							children: event.closingPrayer
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "venue-feature",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "venue-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "WHERE IT ALL HAPPENS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: event.venue }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.location }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "venue-facts",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DATE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: event.date })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TIME" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: event.time })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ADDRESS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: event.address })] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "wedding-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://www.dunstonhallhotel.co.uk/",
									target: "_blank",
									rel: "noreferrer",
									children: ["Visit Dunston Hall ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								className: "venue-rsvp-button",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "/#rsvp",
									children: ["Kindly RSVP ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "editorial-photo hall-photo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: dunstonhall_default,
						alt: "Dunston Hall in Norwich",
						width: "836",
						height: "607"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "information-section",
				"aria-labelledby": "gifts-heading",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "A LITTLE NOTE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "gifts-heading",
						children: "Gifts"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your presence is the greatest gift of all. If you do wish to bring a gift, we kindly ask for no boxed presents. Thank you for understanding." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParkingDetails, { event }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DressCodeDetails, {})
		]
	});
}
function EventPage() {
	const event = events.norwich;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "event-cover",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: eventImages.norwich,
				alt: "An elegant Walima table decorated with flowers and candles",
				width: "1200",
				height: "800"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "event-cover-text",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow",
						children: ["NORWICH · ", event.date]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: event.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.location })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "event-story",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "With love, Dayyan & Sevgi" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArabicInvitationText, { event }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.description }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/#rsvp",
						children: ["Kindly RSVP ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "information-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "YOUR VISIT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "The finer details" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "information-grid",
					children: [
						["Date", event.date],
						["Time", event.time],
						["Venue", event.venue],
						["Address", event.address]
					].map(([label, detail]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: detail })] }, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "invitation-blessing invitation-closing-prayer",
					children: event.closingPrayer
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://www.dunstonhallhotel.co.uk/",
						target: "_blank",
						rel: "noreferrer",
						children: ["Visit Dunston Hall ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "information-section",
			"aria-labelledby": "gifts-heading",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "A LITTLE NOTE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "gifts-heading",
					children: "Gifts"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your presence is the greatest gift of all. If you do wish to bring a gift, we kindly ask for no boxed presents. Thank you for understanding." })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParkingDetails, { event }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DressCodeDetails, {})
	] });
}
//#endregion
export { EventPage as n, walima_table_default as r, CelebrationCards as t };
