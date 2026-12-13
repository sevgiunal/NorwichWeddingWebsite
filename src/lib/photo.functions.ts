import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createSecureToken } from "@/lib/utils";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
const uploadInput = z.object({
  display_name: z.string().trim().max(100),
  caption: z.string().trim().max(200),
  content_type: z.enum(ALLOWED_TYPES),
  file_size: z.number().int().positive().max(MAX_FILE_SIZE),
  consent: z.literal(true),
});
const extensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

async function hash(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export const createPhotoSubmissionUpload = createServerFn({ method: "POST" })
  .inputValidator((value: unknown) => uploadInput.parse(value))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const completionToken = createSecureToken();
    const objectPath = `submissions/${id}.${extensions[data.content_type]}`;
    const { error: insertError } = await supabaseAdmin.from("photo_submissions").insert({
      id,
      object_path: objectPath,
      display_name: data.display_name,
      caption: data.caption,
      status: "uploading",
      upload_token_hash: await hash(completionToken),
    });
    if (insertError) throw new Error("We couldn’t prepare this photo upload. Please try again.");

    const { data: signedUpload, error: signedError } = await supabaseAdmin.storage
      .from("wedding-photo-submissions")
      .createSignedUploadUrl(objectPath, { upsert: false });
    if (signedError || !signedUpload) {
      await supabaseAdmin.from("photo_submissions").delete().eq("id", id);
      throw new Error("We couldn’t prepare this photo upload. Please try again.");
    }
    return {
      id,
      object_path: objectPath,
      upload_token: signedUpload.token,
      completion_token: completionToken,
    };
  });

export const finishPhotoSubmissionUpload = createServerFn({ method: "POST" })
  .inputValidator((value: unknown) =>
    z.object({ id: z.string().uuid(), upload_token: z.string().min(32).max(100) }).parse(value),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: submission, error: readError } = await supabaseAdmin
      .from("photo_submissions")
      .select("object_path")
      .eq("id", data.id)
      .eq("upload_token_hash", await hash(data.upload_token))
      .eq("status", "uploading")
      .maybeSingle();
    if (readError || !submission) throw new Error("This photo upload has expired. Please try again.");

    const [folder, filename] = submission.object_path.split("/");
    const { data: objects, error: listError } = await supabaseAdmin.storage
      .from("wedding-photo-submissions")
      .list(folder, { search: filename, limit: 1 });
    const object = objects?.find((item) => item.name === filename);
    const actualSize = Number(object?.metadata?.size);
    const actualType = String(object?.metadata?.mimetype || "");
    if (listError || !object || !actualSize || actualSize > MAX_FILE_SIZE || !ALLOWED_TYPES.includes(actualType as (typeof ALLOWED_TYPES)[number])) {
      await supabaseAdmin.storage.from("wedding-photo-submissions").remove([submission.object_path]);
      await supabaseAdmin.from("photo_submissions").update({ status: "rejected", upload_token_hash: null }).eq("id", data.id);
      throw new Error("This photo couldn’t be verified. Please try uploading it again.");
    }

    const { error: updateError } = await supabaseAdmin
      .from("photo_submissions")
      .update({ status: "pending", upload_token_hash: null })
      .eq("id", data.id);
    if (updateError) throw new Error("Your photo uploaded, but we couldn’t finish submitting it. Please contact Dayyan & Sevgi.");
    return { submitted: true };
  });
