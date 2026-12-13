import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUp, Check, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { createPhotoSubmissionUpload, finishPhotoSubmissionUpload } from "@/lib/photo.functions";
import { Ornament } from "./Shell";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function Gallery() {
  const createUpload = useServerFn(createPhotoSubmissionUpload);
  const finishUpload = useServerFn(finishPhotoSubmissionUpload);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sharedPhotos, setSharedPhotos] = useState<{ id: string; url: string; caption: string }[]>([]);

  useEffect(() => {
    async function loadSharedPhotos() {
      const { data } = await supabase
        .from("gallery_photos")
        .select("id,url,caption")
        .order("created_at", { ascending: false });
      const signed = await Promise.all((data || []).map(async (photo) => {
        const { data: url } = await supabase.storage.from("wedding-photos").createSignedUrl(photo.url, 3600);
        return { ...photo, url: url?.signedUrl || "" };
      }));
      setSharedPhotos(signed.filter((photo) => photo.url));
    }
    void loadSharedPhotos();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setBusy(true);
    setError("");
    setMessage("");
    const form = new FormData(formElement);
    const files = form.getAll("photos").filter((value): value is File => value instanceof File && value.size > 0);
    if (!files.length || files.length > 10) {
      setError("Choose between 1 and 10 photos to upload.");
      setBusy(false);
      return;
    }
    const invalid = files.find((file) => !ALLOWED_TYPES.includes(file.type) || file.size > MAX_FILE_SIZE);
    if (invalid) {
      setError("Use JPG, PNG, or WebP photos, each no larger than 10 MB.");
      setBusy(false);
      return;
    }
    try {
      for (const file of files) {
        const upload = await createUpload({
          data: {
            display_name: String(form.get("display_name") || "").trim(),
            caption: String(form.get("caption") || "").trim(),
            content_type: file.type as "image/jpeg" | "image/png" | "image/webp",
            file_size: file.size,
            consent: form.get("consent") === "on",
          },
        });
        const { error: uploadError } = await supabase.storage
          .from("wedding-photo-submissions")
          .uploadToSignedUrl(upload.object_path, upload.upload_token, file, {
            contentType: file.type,
            upsert: false,
          });
        if (uploadError) throw new Error(`Could not upload ${file.name}. ${uploadError.message}`);
        await finishUpload({ data: { id: upload.id, upload_token: upload.completion_token } });
      }
      formElement.reset();
      setMessage("Thank you! Your photos have been sent to Dayyan & Sevgi for review.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your photos could not be uploaded. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="photo-upload-page">
      <p className="eyebrow">SHARE THE MEMORIES</p>
      <h1>Share your photos</h1>
      <Ornament />
      <p className="photo-upload-intro">
        We’d love to see the wedding through your eyes. Choose your favourite moments and send them
        to us here.
      </p>
      <form className="photo-upload-form" onSubmit={submit}>
        <label>
          Your name <span>(optional)</span>
          <input name="display_name" maxLength={100} placeholder="How should we credit you?" />
        </label>
        <label>
          A note for your photos <span>(optional)</span>
          <input name="caption" maxLength={200} placeholder="Add a short caption" />
        </label>
        <label className="photo-file-label">
          <ImagePlus size={22} />
          <strong>Choose photos</strong>
          <span>Up to 10 JPG, PNG, or WebP files · 10 MB each</span>
          <input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple required />
        </label>
        <label className="photo-consent">
          <input type="checkbox" name="consent" required />
          <span>I have permission to share these photos and am happy for them to be considered for the wedding gallery.</span>
        </label>
        <Button type="submit" disabled={busy}>
          {busy ? "Uploading photos…" : "Send photos"}
          {message ? <Check /> : <ArrowUp />}
        </Button>
      </form>
      {message && <p className="photo-upload-success" role="status">{message}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      {sharedPhotos.length > 0 && (
        <div className="shared-photos">
          <h2>Photos from our reception</h2>
          <div className="shared-photo-grid">
            {sharedPhotos.map((photo) => (
              <a href={photo.url} target="_blank" rel="noreferrer" key={photo.id}>
                <img src={photo.url} alt={photo.caption || "Wedding reception photo"} loading="lazy" />
                {photo.caption && <span>{photo.caption}</span>}
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
