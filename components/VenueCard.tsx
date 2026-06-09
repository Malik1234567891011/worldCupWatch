import Link from "next/link";
import type { Match, Venue, WatchEvent } from "@/lib/data";

export function VenueCard({
  venue,
  event,
  match,
}: {
  venue: Venue;
  event?: WatchEvent;
  match?: Match;
}) {
  return (
    <article className={`venue-card ${event?.featured ? "featured" : ""}`}>
      <div className="venue-top">
        <div>
          <div className="venue-name">{venue.name}</div>
          <div className="venue-meta">
            {venue.neighborhood} · {venue.distance} · {venue.food}
          </div>
        </div>
        <span className={`pill trust ${venue.trust === "Verified by venue" ? "good" : "warn"}`}>
          {venue.trust}
        </span>
      </div>

      {event ? (
        <>
          <div className="pill-row">
            <span className="pill good">{event.status}</span>
            <span className="pill">{event.sound ? "Sound on" : "Sound not confirmed"}</span>
            <span className="pill">{event.cover}</span>
            <span className="pill info">{event.reservations}</span>
          </div>
          <p>
            {event.expectedCrowd}. {event.specials}. {event.capacityNote}.
          </p>
          <div className="pill-row">
            <span className="pill">Crowd: {event.crowdStatus}</span>
            <span className="pill">Last verified {event.lastVerified}</span>
            {match ? <span className="pill">{match.home} vs {match.away}</span> : null}
          </div>
        </>
      ) : (
        <>
          <p>{venue.vibe}. {venue.parking}.</p>
          <div className="pill-row">
            {venue.tags.slice(0, 4).map((tag) => (
              <span className="pill" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </>
      )}

      <div className="venue-actions">
        <a className="button primary" href={venue.reservationUrl}>
          Reserve
        </a>
        <a className="button" href={`tel:${venue.phone}`}>
          Call
        </a>
        <a className="button" href={`https://maps.google.com/?q=${encodeURIComponent(venue.address)}`}>
          Directions
        </a>
        <Link className="button" href={`/venues/${venue.slug}`}>
          Details
        </Link>
      </div>
    </article>
  );
}
