"use client";

import Image from "next/image";
import { useState } from "react";
import type { Mix } from "@/data/mixes";
import styles from "./MixPlayer.module.css";

function widgetUrl(mix: Mix, autoPlay: boolean) {
  const params = new URLSearchParams({
    url: mix.url,
    color: "#ff1a1a",
    visual: "true",
    auto_play: String(autoPlay),
    show_user: "true",
    show_reposts: "true",
    show_comments: "false",
    hide_related: "true",
    show_teaser: "false",
    download: "false",
  });
  return `https://w.soundcloud.com/player/?${params}`;
}

export default function MixPlayer({ mixes }: { mixes: Mix[] }) {
  const [current, setCurrent] = useState(0);
  // Only start playing by itself after someone picks a mix.
  const [picked, setPicked] = useState(false);
  const mix = mixes[current];

  return (
    <div className={styles.layout}>
      <iframe
        // A new key swaps the whole frame, so mixes don't pile up in the back button.
        key={mix.url}
        className={styles.widget}
        src={widgetUrl(mix, picked)}
        title={`SoundCloud player: ${mix.title}`}
        allow="autoplay; encrypted-media"
      />
      <ol className={styles.list}>
        {mixes.map((item, i) => (
          <li key={item.url}>
            <button
              type="button"
              className={styles.mix}
              aria-pressed={i === current}
              onClick={() => {
                if (i === current) return;
                setCurrent(i);
                setPicked(true);
              }}
            >
              <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
              <Image className={styles.cover} src={item.cover} alt="" width={56} height={56} />
              <span className={styles.text}>
                <span className={styles.titleRow}>
                  <span className={styles.title}>{item.title}</span>
                  {item.repost && <span className={styles.repost}>Repost</span>}
                </span>
                <span className={styles.details}>{item.details}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
