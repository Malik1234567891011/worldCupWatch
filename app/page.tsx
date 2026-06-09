import Link from "next/link";
import { FilterChips } from "@/components/FilterChips";
import { MatchCard } from "@/components/MatchCard";
import { VenueCard } from "@/components/VenueCard";
import { countries, getWatchEventsForMatch, matches, neighborhoods, venues, watchEvents, slugify } from "@/lib/data";

export default function Home() {
  const popularMatches = matches.filter((match) => match.popular);
  const featuredEvents = watchEvents
    .filter((event) => event.featured)
    .slice(0, 3)
    .map((event) => ({
      event,
      venue: venues.find((venue) => venue.id === event.venueId)!,
      match: matches.find((match) => match.id === event.matchId)!,
    }));

  return (
    <main className="page">
      <section className="hero">
        <div>
          <div className="eyebrow">Miami watch finder</div>
          <h1>Find where to watch the World Cup in Miami.</h1>
          <p className="hero-copy">
            Pick the match, choose your area, and compare places by sound, cover, crowd, food, and reservation options.
          </p>
          <div className="button-row">
            <Link className="button primary" href="/today">
              See today&apos;s games
            </Link>
            <Link className="button" href="/matches">
              Browse matches
            </Link>
          </div>
        </div>

        <form className="search-panel">
          <div className="field">
            <label htmlFor="match">Pick a match</label>
            <select id="match" name="match" defaultValue="">
              <option value="" disabled>
                Choose match
              </option>
              {matches.map((match) => (
                <option value={match.slug} key={match.id}>
                  {match.home} vs {match.away} · {match.dateLabel}
                </option>
              ))}
            </select>
          </div>
          <div className="control-grid">
            <div className="field">
              <label htmlFor="team">Team or country</label>
              <select id="team" name="team" defaultValue="">
                <option value="" disabled>
                  Choose team
                </option>
                {countries.map((country) => (
                  <option value={slugify(country)} key={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="area">Neighborhood</label>
              <select id="area" name="area" defaultValue="">
                <option value="" disabled>
                  Choose area
                </option>
                {neighborhoods.map((neighborhood) => (
                  <option value={slugify(neighborhood)} key={neighborhood}>
                    {neighborhood}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <FilterChips />
          <div className="button-row">
            <Link className="button primary" href={`/matches/${popularMatches[0].slug}`}>
              Find places
            </Link>
            <Link className="button" href="/map">
              Use map
            </Link>
          </div>
        </form>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Popular matches</h2>
            <p>Fast paths for the games people are already asking about.</p>
          </div>
          <Link className="button" href="/matches">
            All matches
          </Link>
        </div>
        <div className="grid">
          {popularMatches.map((match) => (
            <MatchCard match={match} venueCount={getWatchEventsForMatch(match.id).length} key={match.id} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Verified picks</h2>
            <p>Useful details on the card, before you tap.</p>
          </div>
        </div>
        <div className="grid">
          {featuredEvents.map(({ event, venue, match }) => (
            <VenueCard event={event} venue={venue} match={match} key={event.id} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Browse by area or team</h2>
            <p>Local pages are actionable, not long generic articles.</p>
          </div>
        </div>
        <div className="grid">
          <div className="card">
            <h3>Miami areas</h3>
            <div className="pill-row">
              {neighborhoods.slice(0, 8).map((neighborhood) => (
                <Link className="pill" href={`/neighborhoods/${slugify(neighborhood)}`} key={neighborhood}>
                  {neighborhood}
                </Link>
              ))}
            </div>
          </div>
          <div className="card">
            <h3>Country crowds</h3>
            <div className="pill-row">
              {countries.slice(0, 8).map((country) => (
                <Link className="pill" href={`/watch/${slugify(country)}`} key={country}>
                  {country}
                </Link>
              ))}
            </div>
          </div>
          <div className="card">
            <h3>Venue owners</h3>
            <p>Claim your listing, update match schedules, and promote real specials.</p>
            <Link className="button dark" href="/claim">
              Claim listing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
