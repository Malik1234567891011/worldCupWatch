import Link from "next/link";
import type { Match } from "@/lib/data";

export function MatchCard({ match, venueCount }: { match: Match; venueCount: number }) {
  return (
    <article className="card match-card">
      <div className="match-title">
        <span className="flag">{match.homeFlag}</span>
        <span>{match.home}</span>
        <span>vs</span>
        <span>{match.away}</span>
        <span className="flag">{match.awayFlag}</span>
      </div>
      <div className="meta-row">
        <span className="pill info">{match.dateLabel}</span>
        <span className="pill">{match.timeLabel}</span>
        <span className="pill">{match.stage}</span>
      </div>
      <p>{venueCount} verified or reported Miami venues showing this match.</p>
      <Link className="button primary" href={`/matches/${match.slug}`}>
        Find places
      </Link>
    </article>
  );
}
