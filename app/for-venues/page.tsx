import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "For Venues",
  description: "Claim your Miami World Cup watch listing, update match schedules, promote specials, and get reservation/map/call clicks.",
};

export default function ForVenuesPage() {
  return (
    <main className="page">
      <section className="hero">
        <div>
          <div className="eyebrow">For venues</div>
          <h1>Get found by fans choosing where to watch each match.</h1>
          <p className="hero-copy">
            Update your game schedule, sound status, specials, reservation link, and country crowd tags before fans decide where to go.
          </p>
          <div className="button-row">
            <Link className="button primary" href="/claim">
              Claim your listing
            </Link>
            <a className="button" href="https://wa.me/13055550100">
              Text us
            </a>
          </div>
        </div>
        <div className="card">
          <h2>What fans see</h2>
          <div className="pill-row">
            <span className="pill good">Verified by venue</span>
            <span className="pill">Sound on</span>
            <span className="pill">No cover</span>
            <span className="pill info">Reservations</span>
          </div>
          <p>
            Your listing should answer the decision in 3 seconds: game, vibe, crowd, special, cover, and next action.
          </p>
        </div>
      </section>

      <section className="section grid">
        <article className="card">
          <h2>Update your schedule</h2>
          <p>Add the matches you are showing, whether sound is on, and when reservations are full.</p>
        </article>
        <article className="card">
          <h2>Promote real specials</h2>
          <p>Feature food, drink, cover, ticket, or group offers tied to specific games.</p>
        </article>
        <article className="card">
          <h2>Track useful clicks</h2>
          <p>Start with reservation, call, map, Instagram, and deal clicks. No bloated dashboard required.</p>
        </article>
      </section>
    </main>
  );
}
