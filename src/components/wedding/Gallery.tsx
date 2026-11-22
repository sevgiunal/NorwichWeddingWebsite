import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Ornament } from "./Shell";
export function Gallery() {
  const [photos, setPhotos] = useState<{ id: string; url: string; caption: string }[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("gallery_photos")
        .select("id,url,caption")
        .order("created_at");
      if (error) {
        setError("Photographs are temporarily unavailable.");
        return;
      }
      const results = await Promise.all(
        (data || []).map(async (p) => {
          const { data } = await supabase.storage
            .from("wedding-photos")
            .createSignedUrl(p.url, 3600);
          return { ...p, url: data?.signedUrl || "" };
        }),
      );
      setPhotos(results.filter((p) => p.url));
    }
    void load();
  }, []);
  return (
    <section className="gallery-section">
      <p className="eyebrow">MEMORIES TO TREASURE</p>
      <h1>Our photographs</h1>
      <Ornament />
      <div className="gallery-grid">
        {photos.length
          ? photos.map((p) => (
              <Button
                className="photo-button"
                variant="ghost"
                key={p.id}
                onClick={() => setActive(p.url)}
                aria-label={`View ${p.caption || "photograph"}`}
              >
                <img
                  src={p.url}
                  alt={p.caption || "Sevgi and Dayyan wedding gallery"}
                  loading="lazy"
                />
              </Button>
            ))
          : ["Engagement photographs", "Our moments together", "Family & loved ones"].map(
              (label) => (
                <div className="photo-placeholder" key={label}>
                  <ImageIcon size={28} />
                  <h3>{label}</h3>
                  <p>Our photographs are coming soon</p>
                </div>
              ),
            )}
      </div>
      {error && <p role="alert">{error}</p>}
      {active && (
        <div
          className="photo-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding photograph"
          onClick={() => setActive(null)}
        >
          <Button
            size="icon"
            variant="secondary"
            aria-label="Close photograph"
            onClick={() => setActive(null)}
          >
            <X />
          </Button>
          <img src={active} alt="Wedding gallery photograph" />
        </div>
      )}
    </section>
  );
}
