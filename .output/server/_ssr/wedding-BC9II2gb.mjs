import { a as objectType, i as numberType, n as enumType, o as stringType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/wedding-BC9II2gb.js
var events = { norwich: {
	city: "Norwich",
	date: "Sunday, 21 March 2027",
	target: "2027-03-21T14:00:00+00:00",
	title: "Wedding Reception",
	location: "Dunston Hall · Norwich, Norfolk",
	venue: "Dunston Hall",
	address: "Ipswich Road, Norwich, Norfolk",
	time: "2:00 pm"
} };
var rsvpSchema = objectType({
	full_name: stringType().trim().min(2).max(150),
	attendance: enumType(["norwich", "declined"]),
	newcastle_guests: numberType().int().min(0).max(100),
	norwich_guests: numberType().int().min(0).max(100),
	dietary: arrayType(stringType().max(100)).max(10),
	allergies: stringType().max(2e3),
	message: stringType().max(4e3),
	token: stringType().min(32).max(100)
}).superRefine((v, ctx) => {
	if (v.attendance === "norwich" ? v.norwich_guests < 1 : v.norwich_guests !== 0) ctx.addIssue({
		code: "custom",
		path: ["norwich_guests"],
		message: "Check Norwich guest numbers"
	});
});
function remaining(target, now) {
	const s = Math.max(0, Math.floor((Date.parse(target) - now) / 1e3));
	return [
		Math.floor(s / 86400),
		Math.floor(s / 3600) % 24,
		Math.floor(s / 60) % 60,
		s % 60
	];
}
var metadata = (title, description) => ({ meta: [
	{ title: `${title} | Dayyan & Sevgi` },
	{
		name: "description",
		content: description
	},
	{
		property: "og:title",
		content: `${title} | Dayyan & Sevgi`
	},
	{
		property: "og:description",
		content: description
	},
	{
		property: "og:type",
		content: "website"
	},
	{
		name: "twitter:card",
		content: "summary_large_image"
	}
] });
//#endregion
export { rsvpSchema as i, metadata as n, remaining as r, events as t };
