import { z } from "zod";
export const events = {
  newcastle: {
    city: "Newcastle",
    date: "Thursday, 18 March 2027",
    target: "2027-03-18T16:00:00+00:00",
    title: "The Wedding & Turkish Henna Night",
    location: "St. Marys by the Tyne · Gateshead",
    venue: "St. Marys by the Tyne",
    address: "Oakwellgate, Gateshead NE8 2AU",
    ceremonyTime: "16:00",
    hennaTime: "18:30",
    description:
      "We would love you to join us for our wedding ceremony, followed by a traditional Turkish henna night. The evening will begin with a short wedding ceremony. Afterwards, the men will depart as we continue with a traditional Turkish henna celebration, surrounded by our family and loved ones.",
  },
  norwich: {
    city: "Norwich",
    date: "Sunday, 21 March 2027",
    target: "2027-03-21T00:00:00+00:00",
    title: "Walima",
    location: "Dunston Hall · Norwich, Norfolk",
    description:
      "We invite you to join us for a beautiful celebration of our marriage.",
  },
};
export type EventKey = keyof typeof events;
export const rsvpSchema = z
  .object({
    full_name: z.string().trim().min(2).max(150),
    email: z
      .string()
      .trim()
      .email()
      .max(254)
      .transform((v) => v.toLowerCase()),
    attendance: z.enum(["newcastle", "norwich", "both", "declined"]),
    newcastle_guests: z.number().int().min(0).max(100),
    norwich_guests: z.number().int().min(0).max(100),
    dietary: z.array(z.string().max(100)).max(10),
    allergies: z.string().max(2000),
    message: z.string().max(4000),
    token: z.string().min(32).max(100),
  })
  .superRefine((v, ctx) => {
    const n = v.attendance === "newcastle" || v.attendance === "both";
    const w = v.attendance === "norwich" || v.attendance === "both";
    if (n ? v.newcastle_guests < 1 : v.newcastle_guests !== 0)
      ctx.addIssue({
        code: "custom",
        path: ["newcastle_guests"],
        message: "Check Newcastle guest numbers",
      });
    if (w ? v.norwich_guests < 1 : v.norwich_guests !== 0)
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
    { title: `${title} | Sevgi & Dayyan` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Sevgi & Dayyan` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
