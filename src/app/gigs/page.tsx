import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import type { CSSProperties } from "react";
import Artwork from "@/components/Artwork";
import { gigs, type Gig } from "@/data/gigs";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Gigs",
  description: "Upcoming and past gigs by Stereo Master.",
};

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const order = (i: number) => ({ "--i": i }) as CSSProperties;

function formatDate(date: string) {
  const [year, month, day] = date.split("-");
  return `${day} ${months[Number(month) - 1]} ${year}`;
}

/** Today in London as YYYY-MM-DD, which sorts and compares as plain text. */
function today() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** `start` is how many rows come before this section, so rows appear in order. */
function Section({ heading, rows, start }: { heading: string; rows: Gig[]; start: number }) {
  if (rows.length === 0) return null;
  return (
    <tbody>
      <tr style={order(start)}>
        <th colSpan={2} scope="rowgroup" className={styles.heading}>
          {heading}
        </th>
      </tr>
      {rows.map((gig, i) => (
        <tr key={`${gig.date} ${gig.venue}`} className={styles.gig} style={order(start + i + 1)}>
          <td>
            <time dateTime={gig.date.endsWith("-00") ? gig.date.slice(0, 7) : gig.date}>
              {formatDate(gig.date)}
            </time>
          </td>
          <td>Stereo Master @ {gig.venue}</td>
        </tr>
      ))}
    </tbody>
  );
}

export default async function GigsPage() {
  // Refresh hourly so gigs move from Upcoming to Past without a new deploy.
  "use cache";
  cacheLife("hours");

  const now = today();
  const sorted = [...gigs].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sorted.filter((gig) => gig.date >= now);
  const past = sorted.filter((gig) => gig.date < now).reverse();

  return (
    <main>
      <Artwork name="gigs" />
      <div className={`content ${styles.gigs}`}>
        <h1 className="visually-hidden">Gigs</h1>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Event</th>
            </tr>
          </thead>
          <Section heading="Upcoming" rows={upcoming} start={0} />
          <Section heading="Past" rows={past} start={upcoming.length && upcoming.length + 1} />
        </table>
      </div>
    </main>
  );
}
