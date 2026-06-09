import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MatchCard } from "@/components/MatchCard";
import { VenueCard } from "@/components/VenueCard";
import { getWatchEventsForMatch, matches, neighborhoods, slugify, venues, watchEvents } from "@/lib/data";

export function generateStaticParams() {
  return neighborhoods.map((neighborhood) => ({ slug: slugify(neighborhood) }));
}

function getNeighborhood(slug: string) {
  return neighborhoods.find((neighborhood) => slugify(neighborhood) === slug);
}

type NeighborhoodPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: NeighborhoodPageProps): Promise<Metadata> {
  const { slug } = await params;
  const neighborhood = getNeighborhood(slug);

  if (!neighborhood) {
    return {};
  }

  return {
    title: `World Cup Watch Spots in ${neighborhood}`,
    description: `Find World Cup venues in ${neighborhood} with sound, no-cover options, reservations, deals, and directions.`,
  };
}

export default async function NeighborhoodPage({ params }: NeighborhoodPageProps) {
  const { slug } = await params;
  const neighborhood = getNeighborhood(slug);

  if (!neighborhood) {
    notFound();
  }

  const localVenues = venues.filter((venue) => venue.neighborhood === neighborhood);
  const localEvents = watchEvents
    .filter((event) => localVenues.some((venue) => venue.id === event.venueId))
    .map((event) => ({
      event,
      venue: venues.find((venue) => venue.id === event.venueId)!,
      match: matches.find((match) => match.id === event.matchId)!,
    }));

  return (
    <main className="page">
      <div className="eyebrow">Neighborhood guide</div>
      <h1>World Cup in {neighborhood}.</h1>
      <p className="hero-copy">Places showing today&apos;s matches, plus the practical details that decide where your group goes.</p>

      <section className="section">
        <h2>Showing near {neighborhood}</h2>
        <div className="grid">
          {(localEvents.length ? localEvents : watchEvents.slice(0, 3).map((event) => ({
            event,
            venue: venues.find((venue) => venue.id === event.venueId)!,
            match: matches.find((match) => match.id === event.matchId)!,
          }))).map(({ event, venue, match }) => (
            <VenueCard event={event} venue={venue} match={match} key={event.id} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Popular matches nearby</h2>
        <div className="grid">
          {matches.slice(0, 3).map((match) => (
            <MatchCard match={match} venueCount={getWatchEventsForMatch(match.id).length} key={match.id} />
          ))}
        </div>
      </section>
    </main>
  );
}
