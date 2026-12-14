import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { saveRsvp, readRsvp } from "@/lib/rsvp.functions";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Heart, Copy } from "lucide-react";
import { Ornament } from "./Shell";
import { createSecureToken } from "@/lib/utils";
import { events } from "@/lib/wedding";
export function RsvpForm() {
  const [attendance, setAttendance] = useState("norwich");
  const [token, setToken] = useState("");
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [defaults, setDefaults] = useState<Record<string, unknown>>({});
  const save = useServerFn(saveRsvp);
  const read = useServerFn(readRsvp);
  useEffect(() => {
    setToken(localStorage.getItem("wedding-update-code") || createSecureToken());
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
          attendance: attendance as "norwich" | "declined",
          newcastle_guests: 0,
          norwich_guests: attendance === "norwich" ? Number(f.get("norwich_guests")) : 0,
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
      <section id="rsvp" className="rsvp-page confirmation">
        <Heart size={35} />
        <p className="eyebrow">WITH ALL OUR LOVE</p>
        <h1>
          {attendance === "declined"
            ? "Thank you for letting us know"
            : "We can’t wait to celebrate with you"}
        </h1>
        <Ornament />
        <p>
          Your response has been received.
          {attendance !== "declined" && " We cannot wait to celebrate with you."}
        </p>
        <div className="script-signature">Dayyan & Sevgi</div>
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
    <section id="rsvp" className="rsvp-page">
      <div className="section-heading">
        <p className="eyebrow">WE WOULD LOVE TO CELEBRATE WITH YOU</p>
        <h1>Kindly RSVP</h1>
        <ul className="rsvp-family-names">
          {events.norwich.rsvpFamilies.map((name) => <li key={name}>{name}</li>)}
        </ul>
        <Ornament />
        <p>Please let us know if you’ll join us in Norwich on Sunday 21 March 2027.</p>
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
              const row = await read({ data: { token: t } });
              setDefaults(row);
              setAttendance(row.attendance === "declined" ? "declined" : "norwich");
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
            Private update code
            <input name="code" required minLength={32} defaultValue={token} />
          </label>
          <Button disabled={busy}>Find my response</Button>
        </form>
      )}
      {!updating && (
        <form className="rsvp-form" onSubmit={submit} key={String(defaults["full_name"] || "new")}>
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
          </div>
          <fieldset>
            <legend>Will you join us for our wedding?</legend>
            <div className="attendance-options">
              {[
                ["norwich", "Joyfully accepts", "Norwich · 21 March 2027"],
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
                    onChange={() => setAttendance(value ?? "norwich")}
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
            {attendance === "norwich" && (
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
          <p className="fine-print">Your response is shared privately with Dayyan & Sevgi.</p>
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
