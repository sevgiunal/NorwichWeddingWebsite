import { createServerFn } from "@tanstack/react-start";
import { rsvpSchema } from "./wedding";
import { z } from "zod";
async function hash(token: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(bytes))
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("");
}
export const saveRsvp = createServerFn({ method: "POST" })
  .inputValidator((v: unknown) => rsvpSchema.parse(v))
  .handler(async ({ data }) => {
    // A high-entropy edit capability authorizes access to the matching household.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const edit_hash = await hash(data.token);
    const { token: _, ...fields } = data;
    const { data: existing, error: readError } = await supabaseAdmin
      .from("rsvps")
      .select("id,email")
      .eq("edit_hash", edit_hash)
      .maybeSingle();
    if (readError) throw new Error("Your response could not be saved. Please try again.");
    const values = {
      ...fields,
      // Keep the existing required DB column populated without collecting an email address.
      email: existing?.email ?? `${edit_hash}@no-email.invalid`,
      edit_hash,
      status: fields.attendance === "declined" ? "declined" : "pending",
      updated_at: new Date().toISOString(),
    };
    const result = existing
      ? await supabaseAdmin.from("rsvps").update(values).eq("id", existing.id)
      : await supabaseAdmin.from("rsvps").insert(values);
    if (result.error)
      throw new Error(
        result.error.code === "23505"
          ? "This response already exists. Please use your private update code."
          : "Your response could not be saved. Please try again.",
      );
    return { saved: true };
  });
export const readRsvp = createServerFn({ method: "POST" })
  .inputValidator((v: unknown) =>
    z
      .object({ token: z.string().min(32).max(100) })
      .parse(v),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("rsvps")
      .select(
        "full_name,attendance,newcastle_guests,norwich_guests,dietary,allergies,message",
      )
      .eq("edit_hash", await hash(data.token))
      .maybeSingle();
    if (error || !row) throw new Error("No response matches this private update code.");
    return row;
  });
