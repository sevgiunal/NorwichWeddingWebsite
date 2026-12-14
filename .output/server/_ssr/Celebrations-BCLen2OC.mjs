import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { p as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { n as Ornament, t as Button } from "./Shell-DnhyF2nl.mjs";
import { t as events } from "./wedding-PqIDReQs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Celebrations-BCLen2OC.js
var import_jsx_runtime = require_jsx_runtime();
var eventImages = { norwich: "/assets/walima-table-DM5OcBfX.jpg" };
function CelebrationCards() {
	const event = events.norwich;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "celebrations-section",
		id: "wedding-details",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-heading",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "SAVE THE DATE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Our wedding day" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We can’t wait to welcome you to our wedding reception in Norwich." })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wedding-info",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.description }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "invitation-families",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.groomFamily }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.brideFamily })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "information-grid wedding-facts",
					children: [
						["Date", event.date],
						["Time", event.time],
						["Venue", event.venue],
						["Address", event.address]
					].map(([label, detail]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: detail })] }, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "invitation-blessing",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.blessing }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.closingPrayer })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rsvp-family-list",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Kindly RSVP" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: event.rsvpFamilies.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: name }, name)) })]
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
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/#rsvp",
							children: ["Kindly RSVP ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					})]
				})
			]
		})]
	});
}
function EventPage() {
	const event = events.norwich;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "event-cover",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: eventImages.norwich,
				alt: "Wedding reception at Dunston Hall in Norwich",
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.description }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "invitation-families",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.groomFamily }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: event.brideFamily })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "invitation-blessing",
					children: event.blessing
				}),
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
		})
	] });
}
//#endregion
export { EventPage as n, CelebrationCards as t };
