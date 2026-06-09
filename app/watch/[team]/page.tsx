import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MatchCard } from "@/components/MatchCard";
import { VenueCard } from "@/components/VenueCard";
import { countries, getWatchEventsForMatch, matches, slugify, venues, watchEvents } from "@/lib/data";

export function generateStaticParams() {
  return countries.map((country) => ({ team: slugify(country) }));
}

function getCountry(slug: string) {
  return countries.find((country) => slugify(country) === slug);
}

type TeamPageProps = {
  params: Promise<{ team: string }>;
};

export async function generateMetadata({ params }: TeamPageProps): Promise<Metadata> {
  const { team } = await params;
  const country = getCountry(team);

  if (!country) {
    return {};
  }

  return {
    title: `Watch ${country} World Cup Games in Miami`,
    description: `Best Miami places to watch ${country} World Cup matches with sound, fans, specials, and reservations.`,
  };
}

export default async function TeamPage({ params }: TeamPageProps) {
  const { team } = await params;
  const country = getCountry(team);

  if (!country) {
    notFound();
  }

  const countryMatches = matches.filter((match) => match.home === country || match.away === country);
  const countryEvents = watchEvents
    .filter((event) => event.expectedCrowd.toLowerCase().includes(country.toLowerCase()))
    .map((event) => ({
      event,
      venue: venues.find((venue) => venue.id === event.venueId)!,
      match: matches.find((match) => match.id === event.matchId)!,
    }));

  return (
    <main className="page">
      <div className="eyebrow">Country crowd guide</div>
      <h1>Watch {country} games in Miami.</h1>
      <p className="hero-copy">
        Upcoming matches, fan-heavy venues, and practical watch-party details for {country} supporters.
      </p>

      <section className="section">
        <h2>Upcoming {country} matches</h2>
        <div className="grid">
          {(countryMatches.length ? countryMatches : matches.slice(0, 3)).map((match) => (
            <MatchCard match={match} venueCount={getWatchEventsForMatch(match.id).length} key={match.id} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Fan-heavy picks</h2>
        <div className="grid">
          {(countryEvents.length ? countryEvents : watchEvents.slice(0, 3).map((event) => ({
            event,
            venue: venues.find((venue) => venue.id === event.venueId)!,
            match: matches.find((match) => match.id === event.matchId)!,
          }))).map(({ event, venue, match }) => (
            <VenueCard event={event} venue={venue} match={match} key={event.id} />
          ))}
        </div>
      </section>
    </main>
  );
}
