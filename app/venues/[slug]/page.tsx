import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getDealsForVenue, getVenue, getWatchEventsForVenue, venues } from "@/lib/data";

export function generateStaticParams() {
  return venues.map((venue) => ({ slug: venue.slug }));
}

type VenuePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: VenuePageProps): Promise<Metadata> {
  const { slug } = await params;
  const venue = getVenue(slug);

  if (!venue) {
    return {};
  }

  return {
    title: venue.name,
    description: `${venue.name} World Cup watch schedule, sound, specials, reservations, and directions in ${venue.neighborhood}.`,
  };
}

export default async function VenuePage({ params }: VenuePageProps) {
  const { slug } = await params;
  const venue = getVenue(slug);

  if (!venue) {
    notFound();
  }

  const events = getWatchEventsForVenue(venue.id);
  const deals = getDealsForVenue(venue.id);

  return (
    <main className="page">
      <section className="detail-hero">
        <div className="eyebrow">{venue.neighborhood}</div>
        <h1>{venue.name}</h1>
        <p>
          {venue.food} · {venue.vibe} · {venue.price}
        </p>
        <div className="pill-row">
          <span className="pill good">{venue.trust}</span>
          <span className="pill">{venue.partnerTier}</span>
          <span className="pill">{venue.rating} rating</span>
        </div>
      </section>

      <section className="section two-col">
        <div className="card">
          <h2>World Cup info</h2>
          <div className="grid">
            {events.map(({ event, match }) => (
              <article className="card match-card" key={event.id}>
                <h3>{match.home} vs {match.away}</h3>
                <div className="pill-row">
                  <span className="pill info">{match.dateLabel}</span>
                  <span className="pill">{match.timeLabel}</span>
                  <span className="pill">{event.sound ? "Sound on" : "Sound not confirmed"}</span>
                  <span className="pill">{event.cover}</span>
                </div>
                <p>{event.specials}. {event.capacityNote}. Last verified {event.lastVerified}.</p>
                <Link className="button primary" href={`/matches/${match.slug}`}>
                  See match page
                </Link>
              </article>
            ))}
          </div>
        </div>

        <aside className="card">
          <h2>Go now</h2>
          <p>{venue.address}</p>
          <div className="button-row">
            <a className="button primary" href={venue.reservationUrl}>
              Reserve table
            </a>
            <a className="button" href={`tel:${venue.phone}`}>
              Call venue
            </a>
            <a className="button" href={`https://maps.google.com/?q=${encodeURIComponent(venue.address)}`}>
              Open in Maps
            </a>
            <a className="button" href={venue.website}>
              Website
            </a>
          </div>
          <div className="section">
            <h3>Details</h3>
            <p>
              {venue.ageRestriction}. {venue.parking}. Instagram: {venue.instagram}.
            </p>
          </div>
          <Link className="button dark" href="/claim">
            Claim/update this venue
          </Link>
        </aside>
      </section>

      {deals.length ? (
        <section className="section">
          <h2>Deals here</h2>
          <div className="grid">
            {deals.map((deal) => (
              <article className="card" key={deal.id}>
                <h3>{deal.title}</h3>
                <p>{deal.description}</p>
                <span className="pill">Code: {deal.code}</span>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
