import type { Metadata } from "next";
import { MatchCard } from "@/components/MatchCard";
import { VenueCard } from "@/components/VenueCard";
import { getWatchEventsForMatch, matches } from "@/lib/data";

export const metadata: Metadata = {
  title: "Today",
  description: "Today's World Cup games in Miami and the best verified places to watch each match.",
};

export default function TodayPage() {
  const todaysMatches = matches.filter((match) => match.dateLabel === "Today");
  const firstResults = todaysMatches.flatMap((match) => getWatchEventsForMatch(match.id).slice(0, 2));

  return (
    <main className="page">
      <div className="eyebrow">Today in Miami</div>
      <h1>Games on today.</h1>
      <p className="hero-copy">Pick a match now, compare the best nearby options, then reserve or get directions.</p>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Today&apos;s matches</h2>
            <p>Updated around kickoff windows.</p>
          </div>
        </div>
        <div className="grid">
          {todaysMatches.map((match) => (
            <MatchCard match={match} venueCount={getWatchEventsForMatch(match.id).length} key={match.id} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Last-minute picks</h2>
        <div className="grid">
          {firstResults.map(({ event, venue, match }) => (
            <VenueCard venue={venue} event={event} match={match} key={event.id} />
          ))}
        </div>
      </section>
    </main>
  );
}
