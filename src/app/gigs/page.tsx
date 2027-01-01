import type { Metadata } from "next";
import { cacheLife } from "next/cache";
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

function Section({ heading, rows }: { heading: string; rows: Gig[] }) {
  if (rows.length === 0) return null;
  return (
    <tbody>
      <tr>
        <th colSpan={2} scope="rowgroup" className={styles.heading}>
          {heading}
        </th>
      </tr>
      {rows.map((gig) => (
        <tr key={`${gig.date} ${gig.venue}`}>
          <td>
            <time dateTime={gig.date.endsWith("-00") ? gig.date.slice(0, 7) : gig.date}>
              {formatDate(gig.date)}
            </time>
          </td>
          <td>{gig.event ?? "Stereo Master"} @ {gig.venue}</td>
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
          <Section heading="Upcoming" rows={upcoming} />
          <Section heading="Past" rows={past} />
        </table>
      </div>
    </main>
  );
}
