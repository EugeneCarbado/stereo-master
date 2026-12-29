/**
 * Your gigs. This is the only file you need to edit to add one.
 *
 * Copy a line, then change the date (YYYY-MM-DD) and the venue. The order
 * doesn't matter: the site sorts them and moves each gig from Upcoming to
 * Past the day after it happens.
 *
 * These rows are placeholders ("00" days and "Venue") until the real gigs go in.
 */
export type Gig = { date: string; venue: string };

export const gigs: Gig[] = [
  { date: "2027-01-00", venue: "Venue" },
  { date: "2027-02-00", venue: "Venue" },
  { date: "2027-03-00", venue: "Venue" },
  { date: "2026-12-00", venue: "Venue" },
  { date: "2026-11-00", venue: "Venue" },
  { date: "2026-10-00", venue: "Venue" },
  { date: "2026-09-00", venue: "Venue" },
];
