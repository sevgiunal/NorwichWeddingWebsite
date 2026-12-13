import { z } from "zod";
export const events = {
  norwich: {
    city: "Norwich",
    date: "Sunday, 21 March 2027",
    target: "2027-03-21T14:00:00+00:00",
    title: "Wedding Reception",
    location: "Dunston Hall · Norwich, Norfolk",
    venue: "Dunston Hall",
    address: "Ipswich Road, Norwich, Norfolk",
    time: "2:00 pm",
  },
};
export type EventKey = keyof typeof events;
export const rsvpSchema = z
  .object({
    full_name: z.string().trim().min(2).max(150),
    attendance: z.enum(["norwich", "declined"]),
    newcastle_guests: z.number().int().min(0).max(100),
    norwich_guests: z.number().int().min(0).max(100),
    dietary: z.array(z.string().max(100)).max(10),
    allergies: z.string().max(2000),
    message: z.string().max(4000),
    token: z.string().min(32).max(100),
  })
  .superRefine((v, ctx) => {
    if (v.attendance === "norwich" ? v.norwich_guests < 1 : v.norwich_guests !== 0)
      ctx.addIssue({
        code: "custom",
        path: ["norwich_guests"],
        message: "Check Norwich guest numbers",
      });
  });
export type RsvpInput = z.infer<typeof rsvpSchema>;
export function remaining(target: string, now: number) {
  const s = Math.max(0, Math.floor((Date.parse(target) - now) / 1000));
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
}
export const metadata = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Dayyan & Sevgi` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Dayyan & Sevgi` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
