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
	"/assets/Celebrations-BvOx568d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"174f-Ww2q6w9ScUOEvb6DkVkoT25C0bg\"",
		"mtime": "2026-12-20T19:43:12.626Z",
		"size": 5967,
		"path": "../public/assets/Celebrations-BvOx568d.js"
	},
	"/assets/Countdown-DSXu5fQ2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45c-XKZ/vdbn3RzvxNCZgMjQzeHMQuM\"",
		"mtime": "2026-12-20T19:43:12.626Z",
		"size": 1116,
		"path": "../public/assets/Countdown-DSXu5fQ2.js"
	},
	"/assets/admin-CbwoGYNn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32f5-3s5Jz/AUSm3sSFA3TG2bUS0gnAY\"",
		"mtime": "2026-12-20T19:43:12.626Z",
		"size": 13045,
		"path": "../public/assets/admin-CbwoGYNn.js"
	},
	"/assets/Shell-CyLVKcnw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"955d-FvdsvdubssIL4chQaUx74bLjOU8\"",
		"mtime": "2026-12-20T19:43:12.626Z",
		"size": 38237,
		"path": "../public/assets/Shell-CyLVKcnw.js"
	},
	"/assets/celebrations-BMhYpgxM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db-UDuq61Tohibg/cSKtnqrK25QoV4\"",
		"mtime": "2026-12-20T19:43:12.626Z",
		"size": 219,
		"path": "../public/assets/celebrations-BMhYpgxM.js"
	},
	"/assets/check-B9-NHcv9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12cf-eVbEYSDMA0COc4FDrdvZLjQTF5k\"",
		"mtime": "2026-12-20T19:43:12.626Z",
		"size": 4815,
		"path": "../public/assets/check-B9-NHcv9.js"
	},
	"/assets/countdown-BygdcSYe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d8-AmLl4+XMvm4VQeuVZe9UX+2d5Fs\"",
		"mtime": "2026-12-20T19:43:12.626Z",
		"size": 216,
		"path": "../public/assets/countdown-BygdcSYe.js"
	},
	"/assets/dunstonhall-Bkw4n3ox.jpg": {
		"type": "image/jpeg",
		"etag": "\"15e69-6k6GlHg6wJ++g/9/Lhuc25xkVzQ\"",
		"mtime": "2026-12-20T19:43:12.627Z",
		"size": 89705,
		"path": "../public/assets/dunstonhall-Bkw4n3ox.jpg"
	},
	"/assets/gallery-Ce54Rx19.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1186-oO2Kph72pqOkAotswvnq4zWCaRg\"",
		"mtime": "2026-12-20T19:43:12.626Z",
		"size": 4486,
		"path": "../public/assets/gallery-Ce54Rx19.js"
	},
	"/assets/greenbackground-yfR73Chj.jpeg": {
		"type": "image/jpeg",
		"etag": "\"16890-CohpiPUruXOsM+k6jynCj1876zM\"",
		"mtime": "2026-12-20T19:43:12.627Z",
		"size": 92304,
		"path": "../public/assets/greenbackground-yfR73Chj.jpeg"
	},
	"/assets/norwich-DbHTWNxu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d6-0wZREnQpcCDkudUfVhmsFMkJF7E\"",
		"mtime": "2026-12-20T19:43:12.626Z",
		"size": 214,
		"path": "../public/assets/norwich-DbHTWNxu.js"
	},
	"/assets/reset-password-CmvNutlK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"386-uoVO9B9zEQ88FfDWz6Y9Fkc+Klo\"",
		"mtime": "2026-12-20T19:43:12.627Z",
		"size": 902,
		"path": "../public/assets/reset-password-CmvNutlK.js"
	},
	"/assets/horse-CQv3xBYy.jpg": {
		"type": "image/jpeg",
		"etag": "\"1b137-4vA4JzdD9BpQDaIV0LzrqtTtCbE\"",
		"mtime": "2026-12-20T19:43:12.627Z",
		"size": 110903,
		"path": "../public/assets/horse-CQv3xBYy.jpg"
	},
	"/assets/rsvp-CAIeH5mq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30-G+DhJfZfNHrnzMGPTsmi8ZXBk2E\"",
		"mtime": "2026-12-20T19:43:12.627Z",
		"size": 48,
		"path": "../public/assets/rsvp-CAIeH5mq.js"
	},
	"/assets/styles-CF8IngWt.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"16519-eUeDw8SRVZJQVmBWRDFs7aU28sM\"",
		"mtime": "2026-12-20T19:43:12.634Z",
		"size": 91417,
		"path": "../public/assets/styles-CF8IngWt.css"
	},
	"/assets/routes-BW12U1xl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7d-tc0U+zWY1Z2IpyewwqEVs6MD5eU\"",
		"mtime": "2026-12-20T19:43:12.627Z",
		"size": 7805,
		"path": "../public/assets/routes-BW12U1xl.js"
	},
	"/assets/parking-CY9Uyklr.jpg": {
		"type": "image/jpeg",
		"etag": "\"e98a-I5ecG2DzYjFtBeQb7C0iahn7Y5o\"",
		"mtime": "2026-12-20T19:43:12.627Z",
		"size": 59786,
		"path": "../public/assets/parking-CY9Uyklr.jpg"
	},
	"/assets/walima-table-DM5OcBfX.jpg": {
		"type": "image/jpeg",
		"etag": "\"2faa5-Mtm4LD/I160KNIl0YpDhLMNvnU4\"",
		"mtime": "2026-12-20T19:43:12.635Z",
		"size": 195237,
		"path": "../public/assets/walima-table-DM5OcBfX.jpg"
	},
	"/assets/index-Cw8XNRbv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a01c7-1qOc14753zMvZdXZ2ZxnQFnniH0\"",
		"mtime": "2026-12-20T19:43:12.625Z",
		"size": 655815,
		"path": "../public/assets/index-Cw8XNRbv.js"
	},
	"/assets/dresscode-uXQaIFoQ.png": {
		"type": "image/png",
		"etag": "\"12e362-gpM8YTSgBUdW2GAiAyUuvXXBVsw\"",
		"mtime": "2026-12-20T19:43:12.627Z",
		"size": 1237858,
		"path": "../public/assets/dresscode-uXQaIFoQ.png"
	},
	"/assets/piano-D7-uzrdg.mp3": {
		"type": "audio/mpeg",
		"etag": "\"4d98e6-AovRuCqLzCdYinU/SKuM2NJLaww\"",
		"mtime": "2026-12-20T19:43:12.628Z",
		"size": 5085414,
		"path": "../public/assets/piano-D7-uzrdg.mp3"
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
