import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { saveRsvp, readRsvp } from "@/lib/rsvp.functions";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Heart, Copy } from "lucide-react";
import { Ornament } from "./Shell";
export function RsvpForm() {
  const [attendance, setAttendance] = useState("both");
  const [token, setToken] = useState("");
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [defaults, setDefaults] = useState<Record<string, unknown>>({});
  const save = useServerFn(saveRsvp);
  const read = useServerFn(readRsvp);
  useEffect(() => {
    setToken(
      localStorage.getItem("wedding-update-code") || crypto.randomUUID() + crypto.randomUUID(),
    );
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    try {
      await save({
        data: {
          full_name: String(f.get("full_name")),
          email: String(f.get("email")),
          attendance: attendance as "both" | "newcastle" | "norwich" | "declined",
          newcastle_guests:
            attendance === "newcastle" || attendance === "both"
              ? Number(f.get("newcastle_guests"))
              : 0,
          norwich_guests:
            attendance === "norwich" || attendance === "both" ? Number(f.get("norwich_guests")) : 0,
          dietary: Array.isArray(defaults["dietary"]) ? defaults["dietary"].map(String) : [],
          allergies: String(defaults["allergies"] || ""),
          message: String(defaults["message"] || ""),
          token,
        },
      });
      localStorage.setItem("wedding-update-code", token);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  if (success)
    return (
      <section className="rsvp-page confirmation">
        <Heart size={35} />
        <p className="eyebrow">WITH ALL OUR LOVE</p>
        <h1>
          {attendance === "declined"
            ? "Thank you for letting us know"
            : "Thank you for being part of our celebrations"}
        </h1>
        <Ornament />
        <p>
          Your response has been received.
          {attendance !== "declined" && " We cannot wait to celebrate with you."}
        </p>
        <div className="script-signature">Sevgi & Dayyan</div>
        <div className="update-code">
          <label>YOUR PRIVATE UPDATE CODE</label>
          <input readOnly value={token} aria-label="Your private update code" />
          <Button variant="outline" onClick={() => navigator.clipboard.writeText(token)}>
            <Copy />
            Copy code
          </Button>
          <p>Keep this code to update your response on another device.</p>
        </div>
        <Button variant="link" onClick={() => setSuccess(false)}>
          Update your response <ArrowRight />
        </Button>
      </section>
    );
  return (
    <section className="rsvp-page">
      <div className="section-heading">
        <p className="eyebrow">WE WOULD LOVE TO CELEBRATE WITH YOU</p>
        <h1>Kindly RSVP</h1>
        <Ornament />
        <p>Newcastle, Norwich, or both. Let us know where we’ll see you.</p>
      </div>
      <Button
        variant="link"
        onClick={() => {
          setUpdating(!updating);
          setError("");
        }}
      >
        {updating ? "Return to RSVP" : "Already replied? Update your RSVP"}
      </Button>
      {updating && (
        <form
          className="update-form"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError("");
            const f = new FormData(e.currentTarget);
            const t = String(f.get("code"));
            try {
              const row = await read({ data: { email: String(f.get("email")), token: t } });
              setDefaults(row);
              setAttendance(row.attendance);
              setToken(t);
              setUpdating(false);
            } catch (err) {
              setError(err instanceof Error ? err.message : "Please try again.");
            } finally {
              setBusy(false);
            }
          }}
        >
          <label>
            Email address
            <input name="email" type="email" required />
          </label>
          <label>
            Private update code
            <input name="code" required minLength={32} defaultValue={token} />
          </label>
          <Button disabled={busy}>Find my response</Button>
        </form>
      )}
      {!updating && (
        <form className="rsvp-form" onSubmit={submit} key={String(defaults["email"] || "new")}>
          <div className="form-row">
            <label>
              Full name{" "}
              <input
                name="full_name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={150}
                defaultValue={String(defaults["full_name"] || "")}
                placeholder="Your full name"
              />
            </label>
            <label>
              Email address{" "}
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue={String(defaults["email"] || "")}
                placeholder="Your email address"
              />
            </label>
          </div>
          <fieldset>
            <legend>Which celebrations will you attend?</legend>
            <div className="attendance-options">
              {[
                ["newcastle", "Newcastle only", "18 March 2027"],
                ["norwich", "Norwich only", "21 March 2027"],
                ["both", "Both celebrations", "18 & 21 March 2027"],
                ["declined", "Sadly, cannot attend", "Sending our love"],
              ].map(([value, label, detail]) => (
                <label
                  className={
                    attendance === value ? "attendance-option selected" : "attendance-option"
                  }
                  key={value}
                >
                  <input
                    type="radio"
                    name="attendance"
                    value={value}
                    checked={attendance === value}
                    onChange={() => setAttendance(value ?? "both")}
                  />
                  <span>
                    <strong>{label}</strong>
                    <small>{detail}</small>
                  </span>
                  {attendance === value && <Check size={16} />}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="form-row">
            {(attendance === "newcastle" || attendance === "both") && (
              <label>
                Guests at Newcastle
                <input
                  name="newcastle_guests"
                  type="number"
                  required
                  min={1}
                  max={100}
                  defaultValue={Number(defaults["newcastle_guests"] || 1)}
                />
              </label>
            )}
            {(attendance === "norwich" || attendance === "both") && (
              <label>
                Guests at Norwich
                <input
                  name="norwich_guests"
                  type="number"
                  required
                  min={1}
                  max={100}
                  defaultValue={Number(defaults["norwich_guests"] || 1)}
                />
              </label>
            )}
          </div>
          <Button className="submit-rsvp" type="submit" disabled={busy || !token}>
            {busy ? "Saving your response…" : "Send your RSVP"}
            <ArrowRight />
          </Button>
          <p className="fine-print">Your response is shared privately with Sevgi & Dayyan.</p>
        </form>
      )}
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
    </section>
  );
}
