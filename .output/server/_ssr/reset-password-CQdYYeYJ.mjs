import { n as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BEfHee-H.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { r as Shell, t as Button } from "./Shell-DnhyF2nl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-password-CQdYYeYJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const [message, setMessage] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rsvp-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Reset your password" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: async (e) => {
					e.preventDefault();
					const f = new FormData(e.currentTarget);
					const { error } = await supabase.auth.updateUser({ password: String(f.get("password")) });
					setMessage(error ? error.message : "Your password has been updated.");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["New password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "password",
					type: "password",
					required: true,
					minLength: 8,
					autoComplete: "new-password"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { children: "Save new password" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				children: message
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "link",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin",
					children: "Return to sign in"
				})
			})
		]
	}) });
}
//#endregion
export { Page as component };
