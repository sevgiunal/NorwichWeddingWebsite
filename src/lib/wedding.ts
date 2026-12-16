import { z } from "zod";
export const events = {
  norwich: {
    city: "Norwich",
    date: "Sunday, 21 March 2027",
    target: "2027-03-21T14:00:00+00:00",
    title: "Wedding Reception",
    description:
      "With the blessings of Allah, we are delighted to invite you to the Walima of Dayyan Mirza and Sevgi Unal.",
    arabicVerse:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۞ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً",
    verseTranslation:
      "And among His signs is that He created for you spouses from among yourselves so that you may find tranquility in them; and He placed between you affection and mercy. (Surah Ar-Rum 30:21)",
    arabicBlessing:
      "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    groomFamily: "Dayyan Mirza · Son of Dr Tajammal Mustafa Mirza and Dr Romana Tajammal",
    brideFamily: "Sevgi Unal · Daughter of Mr Ilhami Unal and Mrs. Nezahat Unal",
    blessing:
      "May Allah bless you both, shower His blessings upon you, and unite you both in goodness.",
    closingPrayer:
      "May Allah accept this marriage, fill your lives with Barakah, grant you a happy and peaceful life together, and make you among the righteous. Ameen.",
    rsvpFamilies: [
      "Rayyan Mirza",
      "Dr. Farrah Javaid",
      "Raja Khurram Shahzad",
      "Fahmida Anwar",
      "Mohammad Arif Rana and Elizabeth",
    ],
    location: "Dunston Hall · Norwich, Norfolk",
    venue: "Dunston Hall",
    address: "Ipswich Road, Norwich, Norfolk",
    time: "2:00 pm",
    parkingDirections:
      "Events car park at the rear of the Garden Centre and Bistro car park, following a lit gravel path to The Hall and The Stables.",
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
