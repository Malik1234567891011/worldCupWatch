import type { Metadata } from "next";
import { matches } from "@/lib/data";

export const metadata: Metadata = {
  title: "Claim Venue",
  description: "Short venue claim form for Miami World Cup watch listings.",
};

export default function ClaimPage() {
  return (
    <main className="page">
      <div className="eyebrow">Claim or update</div>
      <h1>Tell us what your venue is showing.</h1>
      <p className="hero-copy">
        Short form first. We can verify and update your listing manually before building a full portal.
      </p>

      <form className="section form-card">
        <div className="control-grid">
          <div className="field">
            <label htmlFor="venue">Venue name</label>
            <input id="venue" name="venue" placeholder="Batch Gastropub" autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="role">Your role</label>
            <input id="role" name="role" placeholder="Owner, manager, marketing" />
          </div>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone or WhatsApp</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="instagram">Instagram</label>
            <input id="instagram" name="instagram" placeholder="@yourvenue" />
          </div>
        </div>

        <div className="field">
          <label htmlFor="matches">Which games are you showing?</label>
          <select id="matches" name="matches" defaultValue="">
            <option value="" disabled>
              Choose a match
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
            <label htmlFor="sound">Sound on?</label>
            <select id="sound" name="sound" defaultValue="yes">
              <option value="yes">Yes</option>
              <option value="major">Only major matches</option>
              <option value="no">Not confirmed</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="reservation">Reservation link</label>
            <input id="reservation" name="reservation" type="url" placeholder="https://..." />
          </div>
        </div>

        <div className="field">
          <label htmlFor="details">Specials, cover, capacity, country crowd</label>
          <textarea id="details" name="details" rows={5} placeholder="No cover, sound on, Brazil crowd expected, $25 buckets..." />
        </div>

        <div className="button-row">
          <button className="button primary" type="submit">
            Submit claim
          </button>
          <a className="button" href="https://wa.me/13055550100">
            Send by WhatsApp
          </a>
        </div>
      </form>
    </main>
  );
}
