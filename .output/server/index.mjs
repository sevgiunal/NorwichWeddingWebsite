globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/Celebrations-BB6y8bBC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"da9-dqxsiyuCw6c/zZ9dNh2kRpweyLE\"",
		"mtime": "2026-12-14T20:36:03.177Z",
		"size": 3497,
		"path": "../public/assets/Celebrations-BB6y8bBC.js"
	},
	"/assets/Countdown-DzVtpDSp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45c-DdMsF/pXkgXkpF4B4zz0K5lOtn0\"",
		"mtime": "2026-12-14T20:36:03.177Z",
		"size": 1116,
		"path": "../public/assets/Countdown-DzVtpDSp.js"
	},
	"/assets/admin-CEoObkKN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32f5-iLm7mPcLriyBRNCu9R9jK2HMg5M\"",
		"mtime": "2026-12-14T20:36:03.179Z",
		"size": 13045,
		"path": "../public/assets/admin-CEoObkKN.js"
	},
	"/assets/Shell-DkrM8PzN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91fb-uyTT5y2EXtdx6qZDRF/o+E6ltao\"",
		"mtime": "2026-12-14T20:36:03.178Z",
		"size": 37371,
		"path": "../public/assets/Shell-DkrM8PzN.js"
	},
	"/assets/celebrations-BahRI4Zn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db-3s4IqS2/aMvrWYtRdUqijrE0mg8\"",
		"mtime": "2026-12-14T20:36:03.179Z",
		"size": 219,
		"path": "../public/assets/celebrations-BahRI4Zn.js"
	},
	"/assets/check-CzbKkF-8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12cf-L78zgbPOkKlWRyTTxBE7aZzY5OY\"",
		"mtime": "2026-12-14T20:36:03.179Z",
		"size": 4815,
		"path": "../public/assets/check-CzbKkF-8.js"
	},
	"/assets/countdown-CwwRx8Hl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d8-Lk811a+FAStrChfGcy3OCo11Nmg\"",
		"mtime": "2026-12-14T20:36:03.179Z",
		"size": 216,
		"path": "../public/assets/countdown-CwwRx8Hl.js"
	},
	"/assets/gallery-BMdzrKp1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1186-qFw1qcQkZKAHNBF+HZ4l1RFDiNo\"",
		"mtime": "2026-12-14T20:36:03.179Z",
		"size": 4486,
		"path": "../public/assets/gallery-BMdzrKp1.js"
	},
	"/assets/norwich-BjO3T1B8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d6-mdBuo0u7RWa+eRIouDUi9plkUoM\"",
		"mtime": "2026-12-14T20:36:03.179Z",
		"size": 214,
		"path": "../public/assets/norwich-BjO3T1B8.js"
	},
	"/assets/reset-password-C7moVJv8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"386-9ipbkDiJQQh+R6goAFtVF3Mjx/c\"",
		"mtime": "2026-12-14T20:36:03.179Z",
		"size": 902,
		"path": "../public/assets/reset-password-C7moVJv8.js"
	},
	"/assets/rsvp-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-14T20:36:03.180Z",
		"size": 48,
		"path": "../public/assets/rsvp-CAIeH5mq.js"
	},
	"/assets/routes-C9YvBi-4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c97-+4g/qrIkdxeRxDrCuqHCynlK3ro\"",
		"mtime": "2026-12-14T20:36:03.180Z",
		"size": 7319,
		"path": "../public/assets/routes-C9YvBi-4.js"
	},
	"/assets/styles-D0iBgu3o.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"150f1-yUp6Gvit4l8eXtGtgTtNYaqlFXM\"",
		"mtime": "2026-12-14T20:36:03.180Z",
		"size": 86257,
		"path": "../public/assets/styles-D0iBgu3o.css"
	},
	"/assets/walima-table-DM5OcBfX.jpg": {
		"type": "image/jpeg",
		"etag": "\"2faa5-Mtm4LD/I160KNIl0YpDhLMNvnU4\"",
		"mtime": "2026-12-14T20:36:03.180Z",
		"size": 195237,
		"path": "../public/assets/walima-table-DM5OcBfX.jpg"
	},
	"/assets/embroidered-lace-CZ03bscF.jpg": {
		"type": "image/jpeg",
		"etag": "\"999cd-l/hjxzrT/wB38HD76InBFczXq5w\"",
		"mtime": "2026-12-14T20:36:03.180Z",
		"size": 629197,
		"path": "../public/assets/embroidered-lace-CZ03bscF.jpg"
	},
	"/assets/index-Sg4evm-U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9fe45-mMWscuUSUf26Krmld2+slVU+Drc\"",
		"mtime": "2026-12-14T20:36:03.175Z",
		"size": 654917,
		"path": "../public/assets/index-Sg4evm-U.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_fkrYyW = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_fkrYyW
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
