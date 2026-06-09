import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { FilterChips } from "@/components/FilterChips";
import { VenueCard } from "@/components/VenueCard";
import { getMatch, getWatchEventsForMatch, matches } from "@/lib/data";

export function generateStaticParams() {
  return matches.map((match) => ({ slug: match.slug }));
}

type MatchPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: MatchPageProps): Promise<Metadata> {
  const { slug } = await params;
  const match = getMatch(slug);

  if (!match) {
    return {};
  }

  return {
    title: `${match.home} vs ${match.away}`,
    description: `Find Miami venues showing ${match.home} vs ${match.away} with sound, cover info, specials, reservations, and directions.`,
  };
}

export default async function MatchPage({ params }: MatchPageProps) {
  const { slug } = await params;
  const match = getMatch(slug);

  if (!match) {
    notFound();
  }

  const results = getWatchEventsForMatch(match.id);

  return (
    <main className="page">
      <section className="detail-hero">
        <div className="eyebrow">Specific match guide</div>
        <h1>
          <span className="flag">{match.homeFlag}</span> {match.home} vs {match.away} <span className="flag">{match.awayFlag}</span>
        </h1>
        <p>
          {match.dateLabel} · {match.timeLabel} · {match.stage}
          {match.stadium ? ` · ${match.stadium}` : ""}
        </p>
        <div className="pill-row">
          <span className="pill good">{results.length} verified or reported places</span>
          <span className="pill">Call ahead for high-demand games</span>
        </div>
      </section>

      <div className="sticky-filters">
        <FilterChips chips={["Sound on", "Closest", "No cover", "Reservations", "Best food", "Good for groups", "Family-friendly"]} />
      </div>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Best places showing this match</h2>
            <p>Sorted with featured verified venues first, clearly labeled.</p>
          </div>
          <Link className="button" href="/map">
            List / map
          </Link>
        </div>
        <div className="grid">
          {results.map(({ event, venue }) => (
            <VenueCard venue={venue} event={event} match={match} key={event.id} />
          ))}
        </div>
      </section>

      <section className="section card">
        <h2>Report crowd status</h2>
        <p>Help other fans before kickoff. No account needed.</p>
        <div className="button-row">
          {["Empty", "Filling", "Packed", "Line outside", "Sound on", "No sound"].map((status) => (
            <button className="button" type="button" key={status}>
              {status}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
