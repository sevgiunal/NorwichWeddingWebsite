import { n as __toESM } from "../_runtime.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-DsaEHdR4.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { a as Music2, c as Leaf, i as Pause, o as Menu, t as X, u as Heart } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Shell-DljMpn7H.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var piano_default = "/assets/piano-D7-uzrdg.mp3";
function Ornament() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ornament",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { size: 21 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
		]
	});
}
function MusicControl() {
	const audioRef = (0, import_react.useRef)(null);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	async function toggleMusic() {
		const audio = audioRef.current;
		if (!audio) return;
		if (audio.paused) try {
			await audio.play();
		} catch {
			setPlaying(false);
		}
		else audio.pause();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
		ref: audioRef,
		src: piano_default,
		loop: true,
		preload: "none",
		onPlay: () => setPlaying(true),
		onPause: () => setPlaying(false)
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		className: "music-control",
		type: "button",
		onClick: toggleMusic,
		"aria-label": playing ? "Pause wedding music" : "Play wedding music",
		"aria-pressed": playing,
		children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: playing ? "Pause music" : "Play music" })]
	})] });
}
function Shell({ children }) {
	const [menu, setMenu] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "site-header",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					className: "nav-monogram",
					to: "/",
					children: [
						"D ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "&" }),
						" S"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: menu ? "navigation open" : "navigation",
					"aria-label": "Main navigation",
					onClick: () => setMenu(false),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/#wedding-details",
							children: "Wedding details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/gallery",
							children: "Share your photos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/countdown",
							children: "Countdown"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "/#rsvp",
								children: ["RSVP ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 13 })]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mobile-menu",
					variant: "ghost",
					size: "icon",
					"aria-label": menu ? "Close menu" : "Open menu",
					onClick: () => setMenu(!menu),
					children: menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "site-footer",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "footer-names",
					children: "Dayyan & Sevgi"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "With love, Dayyan & Sevgi" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "footer-dates",
					children: "21 MARCH 2027 · NORWICH"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ornament, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/gallery",
					children: "Share your photos"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " · " }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/admin",
					children: "For the couple"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicControl, {})
	] });
}
//#endregion
export { Ornament as n, Shell as r, Button as t };
