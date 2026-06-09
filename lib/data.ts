export type TrustStatus = "Verified by venue" | "Community reported" | "Unverified";
export type PartnerTier = "Free" | "Featured" | "Partner";
export type CrowdStatus = "Empty" | "Filling" | "Good crowd" | "Packed" | "Line outside";

export type Match = {
  id: string;
  slug: string;
  home: string;
  away: string;
  homeFlag: string;
  awayFlag: string;
  dateLabel: string;
  timeLabel: string;
  stage: string;
  stadium?: string;
  popular?: boolean;
};

export type Venue = {
  id: string;
  slug: string;
  name: string;
  neighborhood: string;
  address: string;
  distance: string;
  rating: number;
  price: "$" | "$$" | "$$$";
  food: string;
  vibe: string;
  phone: string;
  website: string;
  instagram: string;
  reservationUrl: string;
  familyFriendly: boolean;
  ageRestriction: string;
  parking: string;
  trust: TrustStatus;
  partnerTier: PartnerTier;
  tags: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
};

export type WatchEvent = {
  id: string;
  matchId: string;
  venueId: string;
  sound: boolean;
  cover: string;
  specials: string;
  reservations: "Available" | "Recommended" | "Full" | "Walk-ins";
  expectedCrowd: string;
  crowdStatus: CrowdStatus;
  capacityNote: string;
  status: "Confirmed showing" | "Community reported" | "Unverified";
  lastVerified: string;
  featured?: boolean;
};

export type Deal = {
  id: string;
  venueId: string;
  matchId?: string;
  title: string;
  description: string;
  valid: string;
  code: string;
};

export const matches: Match[] = [
  {
    id: "arg-mar",
    slug: "argentina-vs-morocco",
    home: "Argentina",
    away: "Morocco",
    homeFlag: "AR",
    awayFlag: "MA",
    dateLabel: "Sat, Jun 20",
    timeLabel: "3:00 PM",
    stage: "Group stage",
    stadium: "Hard Rock Stadium",
    popular: true,
  },
  {
    id: "bra-ger",
    slug: "brazil-vs-germany",
    home: "Brazil",
    away: "Germany",
    homeFlag: "BR",
    awayFlag: "DE",
    dateLabel: "Today",
    timeLabel: "6:00 PM",
    stage: "Group stage",
    popular: true,
  },
  {
    id: "usa-col",
    slug: "usa-vs-colombia",
    home: "USA",
    away: "Colombia",
    homeFlag: "US",
    awayFlag: "CO",
    dateLabel: "Today",
    timeLabel: "9:00 PM",
    stage: "Group stage",
    popular: true,
  },
  {
    id: "mex-spa",
    slug: "mexico-vs-spain",
    home: "Mexico",
    away: "Spain",
    homeFlag: "MX",
    awayFlag: "ES",
    dateLabel: "Tomorrow",
    timeLabel: "4:00 PM",
    stage: "Group stage",
  },
  {
    id: "por-fra",
    slug: "portugal-vs-france",
    home: "Portugal",
    away: "France",
    homeFlag: "PT",
    awayFlag: "FR",
    dateLabel: "Fri, Jun 26",
    timeLabel: "8:00 PM",
    stage: "Knockout round",
  },
];

export const venues: Venue[] = [
  {
    id: "batch-brickell",
    slug: "batch-gastropub-brickell",
    name: "Batch Gastropub",
    neighborhood: "Brickell",
    address: "30 SW 12th St, Miami, FL",
    distance: "0.6 mi",
    rating: 4.6,
    price: "$$",
    food: "American pub food",
    vibe: "Big screens, loud, group-friendly",
    phone: "(305) 808-5555",
    website: "https://example.com/batch",
    instagram: "@batchbrickell",
    reservationUrl: "https://example.com/reserve/batch",
    familyFriendly: false,
    ageRestriction: "21+ after 8 PM",
    parking: "Garage nearby, rideshare easiest",
    trust: "Verified by venue",
    partnerTier: "Featured",
    tags: ["Sound on", "Reservations", "Big screens", "Good for groups", "No cover"],
    coordinates: { lat: 25.7624, lng: -80.1937 },
  },
  {
    id: "fritz-franz",
    slug: "fritz-and-franz-coral-gables",
    name: "Fritz & Franz Bierhaus",
    neighborhood: "Coral Gables",
    address: "60 Merrick Way, Coral Gables, FL",
    distance: "3.2 mi",
    rating: 4.5,
    price: "$$",
    food: "German beer hall",
    vibe: "Soccer-first, communal tables",
    phone: "(305) 774-1883",
    website: "https://example.com/fritz",
    instagram: "@fritzandfranz",
    reservationUrl: "https://example.com/reserve/fritz",
    familyFriendly: true,
    ageRestriction: "All ages before 9 PM",
    parking: "Street and city garages",
    trust: "Verified by venue",
    partnerTier: "Partner",
    tags: ["Sound on", "Family-friendly", "Outdoor seating", "Country crowd"],
    coordinates: { lat: 25.7507, lng: -80.257 },
  },
  {
    id: "grails-wynwood",
    slug: "grails-wynwood",
    name: "Grails Sports Bar",
    neighborhood: "Wynwood",
    address: "2800 N Miami Ave, Miami, FL",
    distance: "1.8 mi",
    rating: 4.4,
    price: "$$",
    food: "Wings, burgers, cocktails",
    vibe: "Nightlife energy, packed for big games",
    phone: "(786) 870-4313",
    website: "https://example.com/grails",
    instagram: "@grailsmiami",
    reservationUrl: "https://example.com/reserve/grails",
    familyFriendly: false,
    ageRestriction: "21+",
    parking: "Paid lots nearby",
    trust: "Community reported",
    partnerTier: "Free",
    tags: ["Big screens", "Drink specials", "21+", "Packed"],
    coordinates: { lat: 25.8035, lng: -80.1959 },
  },
  {
    id: "doral-yard",
    slug: "the-doral-yard",
    name: "The Doral Yard",
    neighborhood: "Doral",
    address: "8455 NW 53rd St, Doral, FL",
    distance: "10.5 mi",
    rating: 4.7,
    price: "$$",
    food: "Food hall",
    vibe: "Outdoor, family-friendly, Latin crowd",
    phone: "(305) 744-5038",
    website: "https://example.com/doral-yard",
    instagram: "@thedoralyard",
    reservationUrl: "https://example.com/reserve/doral-yard",
    familyFriendly: true,
    ageRestriction: "All ages",
    parking: "Free garage validation",
    trust: "Verified by venue",
    partnerTier: "Featured",
    tags: ["Family-friendly", "Outdoor seating", "Colombia fans", "No cover"],
    coordinates: { lat: 25.821, lng: -80.3354 },
  },
  {
    id: "ball-chain",
    slug: "ball-and-chain-little-havana",
    name: "Ball & Chain",
    neighborhood: "Little Havana",
    address: "1513 SW 8th St, Miami, FL",
    distance: "2.7 mi",
    rating: 4.5,
    price: "$$",
    food: "Cuban bites",
    vibe: "Live music, tourist-friendly, festive",
    phone: "(305) 643-7820",
    website: "https://example.com/ball-chain",
    instagram: "@ballandchainmia",
    reservationUrl: "https://example.com/reserve/ball-chain",
    familyFriendly: true,
    ageRestriction: "All ages daytime",
    parking: "Street parking",
    trust: "Unverified",
    partnerTier: "Free",
    tags: ["Tourist-friendly", "Food specials", "Outdoor seating"],
    coordinates: { lat: 25.7653, lng: -80.2198 },
  },
  {
    id: "montys",
    slug: "montys-coconut-grove",
    name: "Monty's Raw Bar",
    neighborhood: "Coconut Grove",
    address: "2550 S Bayshore Dr, Miami, FL",
    distance: "5.1 mi",
    rating: 4.3,
    price: "$$",
    food: "Seafood, raw bar",
    vibe: "Waterfront, casual, group-friendly",
    phone: "(305) 858-1431",
    website: "https://example.com/montys",
    instagram: "@montysrawbar",
    reservationUrl: "https://example.com/reserve/montys",
    familyFriendly: true,
    ageRestriction: "All ages",
    parking: "Valet and paid lots",
    trust: "Verified by venue",
    partnerTier: "Free",
    tags: ["Outdoor seating", "Family-friendly", "Good for groups"],
    coordinates: { lat: 25.729, lng: -80.2349 },
  },
];

export const watchEvents: WatchEvent[] = [
  {
    id: "we-1",
    matchId: "arg-mar",
    venueId: "batch-brickell",
    sound: true,
    cover: "No cover",
    specials: "$25 beer buckets, empanada platter",
    reservations: "Recommended",
    expectedCrowd: "Argentina fans",
    crowdStatus: "Filling",
    capacityNote: "Tables for groups of 4+ moving fast",
    status: "Confirmed showing",
    lastVerified: "Jun 9",
    featured: true,
  },
  {
    id: "we-2",
    matchId: "arg-mar",
    venueId: "doral-yard",
    sound: true,
    cover: "No cover",
    specials: "Family lunch bundle",
    reservations: "Available",
    expectedCrowd: "Argentina and Colombia fans",
    crowdStatus: "Good crowd",
    capacityNote: "Outdoor tables available",
    status: "Confirmed showing",
    lastVerified: "Jun 9",
    featured: true,
  },
  {
    id: "we-3",
    matchId: "bra-ger",
    venueId: "fritz-franz",
    sound: true,
    cover: "No cover before 5 PM",
    specials: "German beer flight",
    reservations: "Walk-ins",
    expectedCrowd: "Germany fans",
    crowdStatus: "Good crowd",
    capacityNote: "Communal tables open",
    status: "Confirmed showing",
    lastVerified: "Jun 8",
  },
  {
    id: "we-4",
    matchId: "bra-ger",
    venueId: "grails-wynwood",
    sound: true,
    cover: "$20 cover after kickoff",
    specials: "Caipirinha pitchers",
    reservations: "Full",
    expectedCrowd: "Brazil fans",
    crowdStatus: "Packed",
    capacityNote: "Standing room likely",
    status: "Community reported",
    lastVerified: "Jun 9",
  },
  {
    id: "we-5",
    matchId: "usa-col",
    venueId: "doral-yard",
    sound: true,
    cover: "No cover",
    specials: "Arepa sampler and beer special",
    reservations: "Recommended",
    expectedCrowd: "Colombia fans",
    crowdStatus: "Filling",
    capacityNote: "Best for families and groups",
    status: "Confirmed showing",
    lastVerified: "Jun 9",
    featured: true,
  },
  {
    id: "we-6",
    matchId: "usa-col",
    venueId: "ball-chain",
    sound: false,
    cover: "No cover",
    specials: "Mojito happy hour",
    reservations: "Walk-ins",
    expectedCrowd: "Mixed tourists",
    crowdStatus: "Empty",
    capacityNote: "Call ahead to confirm sound",
    status: "Unverified",
    lastVerified: "Jun 7",
  },
  {
    id: "we-7",
    matchId: "mex-spa",
    venueId: "batch-brickell",
    sound: true,
    cover: "No cover",
    specials: "Taco trio and lager",
    reservations: "Available",
    expectedCrowd: "Mexico and Spain fans",
    crowdStatus: "Filling",
    capacityNote: "Bar seats open",
    status: "Confirmed showing",
    lastVerified: "Jun 9",
  },
  {
    id: "we-8",
    matchId: "por-fra",
    venueId: "montys",
    sound: true,
    cover: "No cover",
    specials: "Waterfront watch party menu",
    reservations: "Available",
    expectedCrowd: "Portugal fans",
    crowdStatus: "Good crowd",
    capacityNote: "Outdoor seating available",
    status: "Confirmed showing",
    lastVerified: "Jun 8",
  },
];

export const deals: Deal[] = [
  {
    id: "deal-1",
    venueId: "batch-brickell",
    matchId: "arg-mar",
    title: "$25 beer buckets",
    description: "Show this page during Argentina vs Morocco.",
    valid: "Valid from 1 hour before kickoff through final whistle",
    code: "ARG25",
  },
  {
    id: "deal-2",
    venueId: "doral-yard",
    matchId: "usa-col",
    title: "Free kids drink with family combo",
    description: "Good for groups watching USA vs Colombia.",
    valid: "Today only",
    code: "FAMILY",
  },
  {
    id: "deal-3",
    venueId: "grails-wynwood",
    matchId: "bra-ger",
    title: "Caipirinha pitcher special",
    description: "Available while Brazil vs Germany is on.",
    valid: "Kickoff to final whistle",
    code: "BRAZIL",
  },
];

export const neighborhoods = [
  "Brickell",
  "Coral Gables",
  "Downtown",
  "Wynwood",
  "South Beach",
  "Doral",
  "Little Havana",
  "Miami Beach",
  "Coconut Grove",
  "Aventura",
];

export const countries = [
  "Argentina",
  "Brazil",
  "Colombia",
  "Mexico",
  "USA",
  "Spain",
  "Portugal",
  "France",
  "England",
  "Morocco",
  "Uruguay",
  "Ecuador",
];

export function getMatch(slug: string) {
  return matches.find((match) => match.slug === slug);
}

export function getVenue(slug: string) {
  return venues.find((venue) => venue.slug === slug);
}

export function getWatchEventsForMatch(matchId: string) {
  return watchEvents
    .filter((event) => event.matchId === matchId)
    .map((event) => ({
      event,
      venue: venues.find((venue) => venue.id === event.venueId)!,
      match: matches.find((match) => match.id === event.matchId)!,
    }))
    .sort((a, b) => Number(Boolean(b.event.featured)) - Number(Boolean(a.event.featured)));
}

export function getWatchEventsForVenue(venueId: string) {
  return watchEvents
    .filter((event) => event.venueId === venueId)
    .map((event) => ({
      event,
      match: matches.find((match) => match.id === event.matchId)!,
      venue: venues.find((venue) => venue.id === event.venueId)!,
    }));
}

export function getDealsForVenue(venueId: string) {
  return deals.filter((deal) => deal.venueId === venueId);
}

export function slugify(value: string) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
