import type { Metadata } from "next";
import Artwork from "@/components/Artwork";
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
        <ul className={styles.list}>
          <li>
            Booking:{" "}
            {booking.isPlaceholder ? (
              booking.email
            ) : (
              <a className={styles.email} href={`mailto:${booking.email}`}>
                {booking.email}
              </a>
            )}
          </li>
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
