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
    // A high-entropy edit capability authorizes only the matching household; email alone never grants access.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const edit_hash = await hash(data.token);
    const { token: _, ...fields } = data;
    const { data: existing, error: readError } = await supabaseAdmin
      .from("rsvps")
      .select("id,edit_hash")
      .eq("email", fields.email)
      .maybeSingle();
    if (readError) throw new Error("Your response could not be saved. Please try again.");
    if (existing && existing.edit_hash !== edit_hash)
      throw new Error(
        "A response already exists for this email. Please use the original device or your private update code.",
      );
    const values = {
      ...fields,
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
          ? "A response already exists for this email. Use your private update code."
          : "Your response could not be saved. Please try again.",
      );
    return { saved: true };
  });
export const readRsvp = createServerFn({ method: "POST" })
  .inputValidator((v: unknown) =>
    z
      .object({
        email: z
          .string()
          .email()
          .transform((v) => v.toLowerCase().trim()),
        token: z.string().min(32).max(100),
      })
      .parse(v),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("rsvps")
      .select(
        "full_name,email,attendance,newcastle_guests,norwich_guests,dietary,allergies,message",
      )
      .eq("email", data.email)
      .eq("edit_hash", await hash(data.token))
      .maybeSingle();
    if (error || !row) throw new Error("No response matches this email and update code.");
    return row;
  });
