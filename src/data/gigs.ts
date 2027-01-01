/**
 * Your gigs. This is the only file you need to edit to add one.
 *
 * Copy a line, then change the date (YYYY-MM-DD) and the venue. Add an event if
 * the night has its own name, or leave it out to show "Stereo Master". The order
 * doesn't matter: the site sorts them and moves each gig from Upcoming to
 * Past the day after it happens.
 *
 * Rows with a "00" day and "Venue" are placeholders until the real gigs go in.
 */
export type Gig = { date: string; event?: string; venue: string };

export const gigs: Gig[] = [
  { date: "2027-04-29", event: "Disco Demolition Night", venue: "renae, Manchester, UK 🇬🇧" },
  { date: "2027-11-25", event: "Disco Demolition Night", venue: "renae, Manchester, UK 🇬🇧" },
  { date: "2027-01-00", venue: "Venue" },
  { date: "2027-02-00", venue: "Venue" },
  { date: "2027-03-00", venue: "Venue" },
  { date: "2026-12-00", venue: "Venue" },
  { date: "2026-11-00", venue: "Venue" },
  { date: "2026-10-00", venue: "Venue" },
  { date: "2026-09-00", venue: "Venue" },
];
