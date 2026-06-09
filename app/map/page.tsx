import type { Metadata } from "next";
import { FilterChips } from "@/components/FilterChips";
import { VenueCard } from "@/components/VenueCard";
import { matches, venues, watchEvents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Map",
  description: "Map-aware list of Miami venues showing World Cup matches, with filters and bottom-sheet style venue details.",
};

export default function MapPage() {
  const mapItems = watchEvents.slice(0, 5).map((event) => ({
    event,
    venue: venues.find((venue) => venue.id === event.venueId)!,
    match: matches.find((match) => match.id === event.matchId)!,
  }));

  return (
    <main className="page">
      <div className="eyebrow">List + map</div>
      <h1>Map-aware, match-aware.</h1>
      <p className="hero-copy">
        The map only matters when it answers the same question as the list: who is showing this match, with sound and clear terms?
      </p>
      <div className="sticky-filters">
        <FilterChips chips={["Showing today", "Sound on", "Open now", "No cover", "Near me", "Reservations"]} />
      </div>
      <section className="section two-col">
        <div className="map-panel" aria-label="Stylized Miami venue map">
          <div className="pill-row">
            <span className="pill good">Miami</span>
            <span className="pill">Tap a spot for details</span>
          </div>
          <div className="pin-list">
            {mapItems.slice(0, 3).map(({ venue, match }) => (
              <div className="card" key={`${venue.id}-${match.id}`}>
                <h3>{venue.name}</h3>
                <p>
                  {venue.neighborhood} · Showing {match.home} vs {match.away}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid">
          {mapItems.map(({ event, venue, match }) => (
            <VenueCard event={event} venue={venue} match={match} key={event.id} />
          ))}
        </div>
      </section>
    </main>
  );
}
