"use client";

import { useLayoutEffect, useState, useSyncExternalStore } from "react";
import styles from "./MixPlayer.module.css";

// Given a profile, SoundCloud's player lists its latest tracks, so new mixes appear by themselves.
const params = new URLSearchParams({
  url: "https://soundcloud.com/stereo-master",
  color: "#ff1a1a",
  // The big-artwork player only has room for a few rows of the list.
  visual: "false",
  auto_play: "false",
  show_user: "true",
  show_reposts: "true",
  show_comments: "false",
  hide_related: "true",
  show_teaser: "false",
  download: "false",
});

const isPhone = () => matchMedia("(max-width: 599px)").matches;
// Nothing to watch: turning a phone round shouldn't reload the player and stop the mix.
const ignoreChanges = () => () => {};

export default function MixPlayer() {
  // The server can't know the width, so the player waits for the browser.
  const phone = useSyncExternalStore(ignoreChanges, isPhone, () => null);
  // Counts visits to the page, so each one gets a fresh player.
  const [visit, setVisit] = useState(0);

  // Next.js hides a page on leaving it instead of removing it, which would leave the mix
  // playing. Pausing isn't enough, as a player that is still starting up can ignore it.
  useLayoutEffect(() => {
    return () => setVisit((n) => n + 1);
  }, []);

  if (phone === null) return <div className={styles.widget} />;

  return (
    <iframe
      key={`${visit} ${phone}`}
      className={styles.widget}
      // On phones the cover leaves no room for the mix's title.
      src={`https://w.soundcloud.com/player/?${params}&show_artwork=${!phone}`}
      title="SoundCloud player: mixes by Stereo Master"
      allow="autoplay; encrypted-media"
    />
  );
}
