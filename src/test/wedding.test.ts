import { describe, it, expect } from "vitest";
import { events, rsvpSchema, remaining } from "@/lib/wedding";
const base = {
  full_name: "Test Guest",
  email: "Guest@example.com",
  attendance: "both",
  newcastle_guests: 2,
  norwich_guests: 3,
  dietary: ["Halal"],
  allergies: "Nuts",
  message: "",
  token: "a".repeat(64),
};
describe("Wedding rules", () => {
  it("uses the confirmed Newcastle venue", () =>
    expect(events.newcastle.venue).toBe("St. Marys by the Tyne"));
  it("uses the confirmed Newcastle address", () =>
    expect(events.newcastle.address).toBe("Oakwellgate, Gateshead NE8 2AU"));
  it("uses the provisional ceremony time", () =>
    expect(events.newcastle.ceremonyTime).toBe("16:00"));
  it("henna night starts at 18:30", () => expect(events.newcastle.hennaTime).toBe("18:30"));
  it("Newcastle counts down to the provisional 16:00 ceremony on 18 March 2027", () =>
    expect(events.newcastle.target).toBe("2027-03-18T16:00:00+00:00"));
  it("Norwich is 21 March 2027 UK midnight until timing is confirmed", () =>
    expect(events.norwich.target).toBe("2027-03-21T00:00:00+00:00"));
  it("keeps different guest numbers for both celebrations", () => {
    const v = rsvpSchema.parse(base);
    expect(v.newcastle_guests).toBe(2);
    expect(v.norwich_guests).toBe(3);
  });
  it("Newcastle-only cannot include Norwich guests", () =>
    expect(rsvpSchema.safeParse({ ...base, attendance: "newcastle" }).success).toBe(false));
  it("Norwich-only cannot include Newcastle guests", () =>
    expect(rsvpSchema.safeParse({ ...base, attendance: "norwich" }).success).toBe(false));
  it("declined attendance has zero guests at both events", () => {
    expect(rsvpSchema.safeParse({ ...base, attendance: "declined" }).success).toBe(false);
    expect(
      rsvpSchema.safeParse({
        ...base,
        attendance: "declined",
        newcastle_guests: 0,
        norwich_guests: 0,
      }).success,
    ).toBe(true);
  });
  it("selected celebration requires at least one guest", () =>
    expect(rsvpSchema.safeParse({ ...base, newcastle_guests: 0 }).success).toBe(false));
  it("uses UK dates and never displays negative countdown", () => {
    expect(remaining(events.newcastle.target, Date.parse("2027-03-17T00:00:00Z"))).toEqual([
      1, 16, 0, 0,
    ]);
    expect(remaining(events.newcastle.target, Date.parse("2027-03-19T00:00:00Z"))).toEqual([
      0, 0, 0, 0,
    ]);
  });
});
