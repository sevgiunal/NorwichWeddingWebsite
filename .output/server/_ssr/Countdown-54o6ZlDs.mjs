import { n as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as Ornament } from "./Shell-DnhyF2nl.mjs";
import { r as remaining, t as events } from "./wedding-BC9II2gb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Countdown-54o6ZlDs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Countdowns() {
	const [now, setNow] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setNow(Date.now());
		const id = setInterval(() => setNow(Date.now()), 1e3);
		return () => clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "countdown-section",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "UNTIL THE RECEPTION"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Counting the moments" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "countdown-grid",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "countdown-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Norwich" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: events.norwich.date }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "countdown-numbers",
							children: (now === null ? [
								null,
								null,
								null,
								null
							] : remaining(events.norwich.target, now)).map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: n === null ? "—" : String(n).padStart(2, "0") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: [
								"DAYS",
								"HOURS",
								"MINUTES",
								"SECONDS"
							][i] })] }, i))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "fine-print",
				children: "We look forward to seeing you at 2:00 pm. All times are UK local time."
			})
		]
	});
}
//#endregion
export { Countdowns as t };
