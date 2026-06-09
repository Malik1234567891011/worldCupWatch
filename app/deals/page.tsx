import type { Metadata } from "next";
import Link from "next/link";
import { deals, matches, venues } from "@/lib/data";

export const metadata: Metadata = {
  title: "Deals",
  description: "World Cup food and drink specials from Miami venues, tied to specific matches when available.",
};

export default function DealsPage() {
  return (
    <main className="page">
      <div className="eyebrow">Game-day specials</div>
      <h1>Deals worth checking before kickoff.</h1>
      <p className="hero-copy">Venue specials should be concrete, current, and easy to claim from your phone.</p>

      <section className="section grid">
        {deals.map((deal) => {
          const venue = venues.find((item) => item.id === deal.venueId)!;
          const match = matches.find((item) => item.id === deal.matchId);

          return (
            <article className="card" key={deal.id}>
              <div className="pill-row">
                <span className="pill good">{venue.name}</span>
                {match ? <span className="pill">{match.home} vs {match.away}</span> : null}
              </div>
              <h2>{deal.title}</h2>
              <p>{deal.description}</p>
              <p>{deal.valid}</p>
              <div className="button-row">
                <span className="pill info">Code: {deal.code}</span>
                <Link className="button primary" href={`/venues/${venue.slug}`}>
                  View venue
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
