import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/wedding/Shell";
import { metadata } from "@/lib/wedding";
export const Route = createFileRoute("/reset-password")({
  head: () => metadata("Reset Password", "Reset your private wedding administration password."),
  component: Page,
});
function Page() {
  const [message, setMessage] = useState("");
  return (
    <Shell>
      <section className="rsvp-page">
        <h1>Reset your password</h1>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const { error } = await supabase.auth.updateUser({
              password: String(f.get("password")),
            });
            setMessage(error ? error.message : "Your password has been updated.");
          }}
        >
          <label>
            New password
            <input
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
            />
          </label>
          <Button>Save new password</Button>
        </form>
        <p role="status">{message}</p>
        <Button asChild variant="link">
          <Link to="/admin">Return to sign in</Link>
        </Button>
      </section>
    </Shell>
  );
}
