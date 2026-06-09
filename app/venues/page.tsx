import type { Metadata } from "next";
import { VenueCard } from "@/components/VenueCard";
import { venues } from "@/lib/data";

export const metadata: Metadata = {
  title: "Miami Venues",
  description: "Browse Miami venues that are showing World Cup matches with verification labels and direct actions.",
};

export default function VenuesPage() {
  return (
    <main className="page">
      <div className="eyebrow">Venue directory</div>
      <h1>Miami watch spots.</h1>
      <p className="hero-copy">
        This is not every bar in town. These are venues with match-specific watch info, verification status, and clear CTAs.
      </p>
      <section className="section grid">
        {venues.map((venue) => (
          <VenueCard venue={venue} key={venue.id} />
        ))}
      </section>
    </main>
  );
}
