import type { Metadata } from "next";
import { MatchCard } from "@/components/MatchCard";
import { getWatchEventsForMatch, matches } from "@/lib/data";

export const metadata: Metadata = {
  title: "World Cup Matches",
  description: "Choose a World Cup match and find Miami venues showing it with sound, deals, reservations, and directions.",
};

export default function MatchesPage() {
  return (
    <main className="page">
      <div className="eyebrow">Match-first discovery</div>
      <h1>Pick the game first.</h1>
      <p className="hero-copy">
        Every result is tied to a specific match, so you know whether the venue is actually showing the game.
      </p>
      <section className="section grid">
        {matches.map((match) => (
          <MatchCard match={match} venueCount={getWatchEventsForMatch(match.id).length} key={match.id} />
        ))}
      </section>
    </main>
  );
}
