import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Shell, Ornament } from "@/components/wedding/Shell";
import { metadata } from "@/lib/wedding";
import { Download, LogOut, Pencil, Upload, X } from "lucide-react";
import type { Database } from "@/integrations/supabase/types";
import { createSecureToken } from "@/lib/utils";
type Row = Database["public"]["Tables"]["rsvps"]["Row"];
type PhotoSubmission = Database["public"]["Tables"]["photo_submissions"]["Row"] & {
  preview_url: string;
};
export const Route = createFileRoute("/admin")({
  head: () => ({
    ...metadata("For the Couple", "Private wedding guest administration for Dayyan and Sevgi."),
    meta: [
      ...metadata("For the Couple", "Private wedding guest administration for Dayyan and Sevgi.")
        .meta,
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Admin,
});
function Admin() {
  const [allowed, setAllowed] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<Row[]>([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Row | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [photos, setPhotos] = useState<{ id: string; url: string; caption: string }[]>([]);
  const [submissions, setSubmissions] = useState<PhotoSubmission[]>([]);
  async function load() {
    setLoading(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    setSignedIn(!!user);
    if (user) {
      const { data, error } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
      setAllowed(data === true);
      if (error) setError("Access could not be checked.");
      if (data) {
        let collected: Row[] = [];
        for (let start = 0; ; start += 1000) {
          const { data: page, error } = await supabase
            .from("rsvps")
            .select("*")
            .order("created_at", { ascending: false })
            .range(start, start + 999);
          if (error) {
            setError(error.message);
            break;
          }
          collected = collected.concat(page || []);
          if (!page || page.length < 1000) break;
        }
        setRows(collected);
        const { data: p } = await supabase.from("gallery_photos").select("id,url,caption");
        setPhotos(p || []);
        const { data: guestPhotos, error: guestPhotoError } = await supabase
          .from("photo_submissions")
          .select("*")
          .eq("status", "pending")
          .order("created_at", { ascending: false });
        if (guestPhotoError) setError("Guest uploads could not be loaded.");
        const previews = await Promise.all((guestPhotos || []).map(async (submission) => {
          const { data: signed } = await supabase.storage
            .from("wedding-photo-submissions")
            .createSignedUrl(submission.object_path, 3600);
          return { ...submission, preview_url: signed?.signedUrl || "" };
        }));
        setSubmissions(previews.filter((submission) => submission.preview_url));
      }
    }
    setLoading(false);
  }
  useEffect(() => {
    void load();
  }, []);
  async function approvePhoto(submission: PhotoSubmission) {
    setBusy(true);
    setError("");
    const { data: file, error: downloadError } = await supabase.storage
      .from("wedding-photo-submissions")
      .download(submission.object_path);
    if (downloadError || !file) {
      setError("This photo could not be opened. Please try again.");
      setBusy(false);
      return;
    }
    const extension = submission.object_path.split(".").pop() || "jpg";
    const approvedPath = `guest/${submission.id}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("wedding-photos").upload(approvedPath, file, {
      contentType: file.type,
      upsert: false,
    });
    if (uploadError) {
      setError(uploadError.message);
      setBusy(false);
      return;
    }
    const caption = submission.caption || (submission.display_name ? `Shared by ${submission.display_name}` : "Wedding reception");
    const { error: galleryError } = await supabase.from("gallery_photos").insert({ url: approvedPath, caption });
    if (galleryError) {
      await supabase.storage.from("wedding-photos").remove([approvedPath]);
      setError(galleryError.message);
      setBusy(false);
      return;
    }
    const { error: reviewError } = await supabase.from("photo_submissions").update({
      status: "approved",
      approved_path: approvedPath,
    }).eq("id", submission.id);
    if (reviewError) {
      await supabase.from("gallery_photos").delete().eq("url", approvedPath);
      await supabase.storage.from("wedding-photos").remove([approvedPath]);
      setError(reviewError.message);
    } else {
      await supabase.storage
        .from("wedding-photo-submissions")
        .remove([submission.object_path]);
      setNote("Photo approved and added to the gallery.");
      await load();
    }
    setBusy(false);
  }
  async function rejectPhoto(submission: PhotoSubmission) {
    setBusy(true);
    setError("");
    const { error: removeError } = await supabase.storage
      .from("wedding-photo-submissions")
      .remove([submission.object_path]);
    if (removeError) {
      setError(removeError.message);
      setBusy(false);
      return;
    }
    const { error: updateError } = await supabase
      .from("photo_submissions")
      .update({ status: "rejected" })
      .eq("id", submission.id);
    if (updateError) setError(updateError.message);
    else {
      setNote("Photo removed from the review queue.");
      await load();
    }
    setBusy(false);
  }
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(f.get("email")),
      password: String(f.get("password")),
    });
    if (error) setError(error.message);
    else await load();
    setBusy(false);
  }
  const filtered = rows.filter(
    (r) =>
      r.full_name.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" ||
        r.attendance === filter ||
        (filter === "newcastle" && r.attendance === "both") ||
        (filter === "norwich" && r.attendance === "both")),
  );
  function exportCsv() {
    const values = [
      [
        "Name",
        "Email",
        "Attendance",
        "Newcastle guests",
        "Norwich guests",
        "Dietary",
        "Allergies",
        "Message",
        "Status",
        "Submitted",
      ],
      ...filtered.map((r) => [
        r.full_name,
        r.email.endsWith("@no-email.invalid") ? "" : r.email,
        r.attendance,
        r.newcastle_guests,
        r.norwich_guests,
        r.dietary.join("; "),
        r.allergies,
        r.message,
        r.status,
        r.created_at,
      ]),
    ];
    const csv = values
      .map((row) =>
        row
          .map((v) => {
            let text = String(v);
            if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
            return '"' + text.replaceAll('"', '""') + '"';
          })
          .join(","),
      )
      .join("\r\n");
    const url = URL.createObjectURL(
      new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `wedding-guests-${filter}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  async function update(id: string, status: string) {
    const { error } = await supabase
      .from("rsvps")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) setError(error.message);
    else setRows(rows.map((r) => (r.id === id ? { ...r, status } : r)));
  }
  return (
    <Shell>
      <section className="admin-page">
        {loading ? (
          <p>Checking your access…</p>
        ) : !allowed ? (
          <div className="admin-login">
            <p className="eyebrow">SEVGI & DAYYAN</p>
            <h1>For the couple</h1>
            <Ornament />
            {signedIn ? (
              <>
                <p>This account has not been granted access to the wedding guest lists.</p>
                <Button
                  onClick={async () => {
                    await supabase.auth.signOut();
                    setSignedIn(false);
                  }}
                >
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <form onSubmit={login}>
                  <label>
                    Email address
                    <input name="email" type="email" required autoComplete="email" />
                  </label>
                  <label>
                    Password
                    <input
                      name="password"
                      type="password"
                      required
                      autoComplete="current-password"
                    />
                  </label>
                  <Button type="submit" className="w-full" disabled={busy}>
                    {busy ? "Signing in…" : "Sign in"}
                  </Button>
                </form>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const f = new FormData(e.currentTarget);
                    const { error } = await supabase.auth.resetPasswordForEmail(
                      String(f.get("email")),
                      { redirectTo: window.location.origin + "/reset-password" },
                    );
                    setNote(error ? error.message : "Check your email for a password reset link.");
                  }}
                >
                  <label>
                    Password reset email
                    <input name="email" type="email" required />
                  </label>
                  <Button variant="link">Reset password</Button>
                </form>
              </>
            )}
          </div>
        ) : (
          <>
            <div className="admin-toolbar">
              <h1 className="mb-0">Our guest lists</h1>
              <Button
                variant="outline"
                onClick={async () => {
                  await supabase.auth.signOut();
                  setAllowed(false);
                  setSignedIn(false);
                  setRows([]);
                }}
              >
                <LogOut />
                Sign out
              </Button>
            </div>
            <div className="admin-summary">
              <div>
                <strong>{rows.length}</strong>Households
              </div>
              <div>
                <strong>{rows.reduce((a, r) => a + r.newcastle_guests, 0)}</strong>Newcastle guests
              </div>
              <div>
                <strong>{rows.reduce((a, r) => a + r.norwich_guests, 0)}</strong>Norwich guests
              </div>
              <div>
                <strong>{rows.filter((r) => r.attendance === "both").length}</strong>Attending both
              </div>
            </div>
            <div className="admin-tabs">
              {["all", "newcastle", "norwich", "both", "declined"].map((v) => (
                <Button
                  key={v}
                  variant={filter === v ? "default" : "outline"}
                  onClick={() => setFilter(v)}
                >
                  {v === "all" ? "All responses" : v.charAt(0).toUpperCase() + v.slice(1)}
                </Button>
              ))}
            </div>
            <div className="admin-toolbar">
              <input
                aria-label="Search guests by name"
                placeholder="Search guests by name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button variant="outline" onClick={exportCsv}>
                <Download />
                Export CSV
              </Button>
              <span>{filtered.length} responses</span>
            </div>
            {editing && (
              <form
                className="admin-edit"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  const n = Number(f.get("newcastle_guests"));
                  const w = Number(f.get("norwich_guests"));
                  const { error } = await supabase
                    .from("rsvps")
                    .update({
                      full_name: String(f.get("full_name")),
                      newcastle_guests: n,
                      norwich_guests: w,
                      attendance:
                        n > 0 ? (w > 0 ? "both" : "newcastle") : w > 0 ? "norwich" : "declined",
                      dietary: String(f.get("dietary"))
                        .split(",")
                        .map((v) => v.trim())
                        .filter(Boolean),
                      allergies: String(f.get("allergies")),
                      message: String(f.get("message")),
                      updated_at: new Date().toISOString(),
                    })
                    .eq("id", editing.id);
                  if (error) setError(error.message);
                  else {
                    setEditing(null);
                    await load();
                  }
                }}
              >
                <h3>Edit {editing.full_name}</h3>
                <label>
                  Full name
                  <input name="full_name" required defaultValue={editing.full_name} />
                </label>
                <div className="form-row">
                  <label>
                    Newcastle guests
                    <input
                      name="newcastle_guests"
                      type="number"
                      min={0}
                      max={100}
                      required
                      defaultValue={editing.newcastle_guests}
                    />
                  </label>
                  <label>
                    Norwich guests
                    <input
                      name="norwich_guests"
                      type="number"
                      min={0}
                      max={100}
                      required
                      defaultValue={editing.norwich_guests}
                    />
                  </label>
                </div>
                <label>
                  Dietary requirements (comma-separated)
                  <input name="dietary" defaultValue={editing.dietary.join(", ")} />
                </label>
                <label>
                  Allergies
                  <textarea name="allergies" defaultValue={editing.allergies} />
                </label>
                <label>
                  Message
                  <textarea name="message" defaultValue={editing.message} />
                </label>
                <Button>Save changes</Button>
                <Button variant="ghost" onClick={() => setEditing(null)} type="button">
                  Cancel
                </Button>
              </form>
            )}
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Reception response</th>
                    <th>Newcastle</th>
                    <th>Norwich</th>
                    <th>Dietary & allergies</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r.id}>
                      <td>
                        {r.full_name}
                        <br />
                        {r.email.endsWith("@no-email.invalid") ? "" : r.email}
                      </td>
                      <td>{r.attendance}</td>
                      <td>{r.newcastle_guests}</td>
                      <td>{r.norwich_guests}</td>
                      <td>
                        {r.dietary.join(", ")}
                        <br />
                        {r.allergies}
                      </td>
                      <td>{r.message || "—"}</td>
                      <td>
                        <select
                          aria-label={`Status for ${r.full_name}`}
                          value={r.status}
                          onChange={(e) => void update(r.id, e.target.value)}
                        >
                          {["pending", "confirmed", "declined"].map((v) => (
                            <option key={v}>{v}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label={`Edit ${r.full_name}`}
                          onClick={() => setEditing(r)}
                        >
                          <Pencil />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!filtered.length && <p>No responses yet.</p>}
            </div>
            <section className="admin-photos guest-submissions">
              <h2>Guest photo submissions</h2>
              <p>Review photos before adding them to the public gallery.</p>
              {submissions.length ? (
                <div className="guest-submission-grid">
                  {submissions.map((submission) => (
                    <article className="guest-submission" key={submission.id}>
                      <img src={submission.preview_url} alt={submission.caption || "Guest submitted wedding photo"} />
                      <div>
                        <strong>{submission.caption || "Wedding photo"}</strong>
                        {submission.display_name && <p>Shared by {submission.display_name}</p>}
                        <small>{new Date(submission.created_at).toLocaleString()}</small>
                      </div>
                      <div className="guest-submission-actions">
                        <Button disabled={busy} onClick={() => void approvePhoto(submission)}>Approve to gallery</Button>
                        <Button variant="outline" disabled={busy} onClick={() => void rejectPhoto(submission)}>Remove</Button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p>No photos are waiting for review.</p>
              )}
            </section>
            <div className="admin-photos">
              <h2>Our photographs</h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setBusy(true);
                  setError("");
                  const f = new FormData(e.currentTarget);
                  const file = f.get("photo");
                  if (!(file instanceof File) || !file.size) {
                    setBusy(false);
                    return;
                  }
                  if (
                    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
                    file.size > 10 * 1024 * 1024
                  ) {
                    setError("Choose a JPG, PNG or WebP photograph under 10 MB.");
                    setBusy(false);
                    return;
                  }
                  const path =
                    createSecureToken() +
                    "." +
                    (file.type === "image/png"
                      ? "png"
                      : file.type === "image/webp"
                        ? "webp"
                        : "jpg");
                  const { error } = await supabase.storage
                    .from("wedding-photos")
                    .upload(path, file);
                  if (error) setError(error.message);
                  else {
                    const { error } = await supabase
                      .from("gallery_photos")
                      .insert({ url: path, caption: String(f.get("caption") || "") });
                    if (error) setError(error.message);
                    else {
                      setNote("Photograph added to your gallery.");
                      await load();
                    }
                  }
                  setBusy(false);
                }}
              >
                <label>
                  Photograph
                  <input
                    name="photo"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    required
                  />
                </label>
                <label>
                  Caption
                  <input name="caption" maxLength={200} />
                </label>
                <Button disabled={busy}>
                  <Upload />
                  Upload photograph
                </Button>
              </form>
              {photos.map((p) => (
                <div key={p.id} className="admin-toolbar">
                  <span>{p.caption || "Wedding photograph"}</span>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Remove ${p.caption || "photograph"}`}
                    onClick={async () => {
                      const { error } = await supabase.storage
                        .from("wedding-photos")
                        .remove([p.url]);
                      if (error) {
                        setError(error.message);
                        return;
                      }
                      const { error: dbError } = await supabase
                        .from("gallery_photos")
                        .delete()
                        .eq("id", p.id);
                      if (dbError) setError(dbError.message);
                      else await load();
                    }}
                  >
                    <X />
                  </Button>
                </div>
              ))}
            </div>
          </>
        )}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {note && <p role="status">{note}</p>}
      </section>
    </Shell>
  );
}
