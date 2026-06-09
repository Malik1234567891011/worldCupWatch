const defaultChips = [
  "Sound on",
  "Near me",
  "No cover",
  "Reservations",
  "Big screens",
  "Country crowd",
  "Best food",
  "Family-friendly",
];

export function FilterChips({ chips = defaultChips }: { chips?: string[] }) {
  return (
    <div className="chip-strip" aria-label="Quick filters">
      {chips.map((chip) => (
        <button className="chip" type="button" key={chip}>
          {chip}
        </button>
      ))}
    </div>
  );
}
