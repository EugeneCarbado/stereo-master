import type { Metadata } from "next";
import Artwork from "@/components/Artwork";
import PlatformIcon from "@/components/PlatformIcon";
import { booking, links } from "@/data/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book Stereo Master, or find Stereo Master on Linktree, Resident Advisor and SoundCloud.",
};

export default function ContactPage() {
  return (
    <main>
      <Artwork name="contact" />
      <div className={`content ${styles.contact}`}>
        <h1 className="visually-hidden">Contact</h1>
        <p className={styles.booking}>
          Booking:{" "}
          {booking.isPlaceholder ? (
            booking.email
          ) : (
            <a className={styles.email} href={`mailto:${booking.email}`}>
              {booking.email}
            </a>
          )}
        </p>
        <ul className={styles.links}>
          {links.map(({ platform, label, href }) => (
            <li key={platform}>
              <a href={href} aria-label={label} title={label}>
                <PlatformIcon platform={platform} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
