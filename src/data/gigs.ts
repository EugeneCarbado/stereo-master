/**
 * Your gigs. This is the only file you need to edit to add one.
 *
 * Copy a line, then change the date (YYYY-MM-DD) and the text. The order doesn't
 * matter: the site sorts them and moves each gig from Upcoming to Past the day
 * after it happens.
 */
export type Gig = { date: string; gig: string; };

export const gigs: Gig[] = [
  { date: "2027-02-26", gig: "Disco Demolition, @renae, Manchester, UK🇬🇧" },
  { date: "2027-04-29", gig: "Disco Demolition, @renae, Manchester, UK🇬🇧" },
  { date: "2022-07-01", gig: "Summer House Of Hedonism, @Looking Glass, London, UK🇬🇧"},
  { date: "2024-12-31", gig: "Disco Puss New Year's Eve, @YES, Manchester, UK🇬🇧"},
  { date: "2026-04-25", gig: "Velika Radost w/ Miss Millie, @OSSSA, Belgrade, Serbia🇷🇸"},
  { date: "2026-07-12", gig: "Disco Demolition, @renae, Manchester, UK🇬🇧"},
  { date: "2026-10-17", gig: "Stereo Master, @GRUB Stretford, Manchester, UK🇬🇧"},
  { date: "2026-11-26", gig: "Disco Demolition, @renae, Manchester, UK🇬🇧"},
  { date: "2026-09-20", gig: "Disco Demolition, @renae, Manchester, UK🇬🇧"},
  { date: "2021-11-27", gig: "Dance Karma presents Meraki Floorfillers, @Selina Camden, London, UK🇬🇧" },
  { date: "2026-01-14", gig: "Stereo Master all night long, @renae, Manchester, UK🇬🇧"},
];
