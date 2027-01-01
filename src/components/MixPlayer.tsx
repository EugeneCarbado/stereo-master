"use client";

import Image from "next/image";
import Script from "next/script";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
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

/** The parts of SoundCloud's widget API used here. */
type Widget = {
  bind: (event: string, listener: () => void) => void;
};
type SoundCloud = {
  Widget: ((frame: HTMLIFrameElement) => Widget) & { Events: Record<string, string> };
};

export default function MixPlayer({ mixes }: { mixes: Mix[] }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [current, setCurrent] = useState(0);
  // Only start playing by itself after someone picks a mix.
  const [picked, setPicked] = useState(false);
  const [apiReady, setApiReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  // Counts visits to the page, so each one gets a fresh player.
  const [visit, setVisit] = useState(0);
  const mix = mixes[current];

  // Follow the player, so the sound bars only move while a mix is playing.
  useEffect(() => {
    const api = (window as { SC?: SoundCloud }).SC;
    if (!apiReady || !api || !frame.current) return;
    const { PLAY, PAUSE, FINISH } = api.Widget.Events;
    const widget = api.Widget(frame.current);
    widget.bind(PLAY, () => setPlaying(true));
    widget.bind(PAUSE, () => setPlaying(false));
    widget.bind(FINISH, () => setPlaying(false));
  }, [apiReady, mix.url, visit]);

  // Next.js hides a page on leaving it instead of removing it, which would leave the mix
  // playing. Pausing isn't enough: a player that is still starting up can ignore it, and
  // going back can reload the frame and autoplay it. So swap in one that stays silent.
  useLayoutEffect(() => {
    return () => {
      setPicked(false);
      setPlaying(false);
      setVisit((n) => n + 1);
    };
  }, []);

  return (
    <div className={styles.layout}>
      <Script src="https://w.soundcloud.com/player/api.js" onReady={() => setApiReady(true)} />
      <iframe
        ref={frame}
        // A new key swaps the whole frame, so mixes don't pile up in the back button.
        key={`${mix.url} ${visit}`}
        className={styles.widget}
        src={widgetUrl(mix, picked)}
        title={`SoundCloud player: ${mix.title}`}
        allow="autoplay; encrypted-media"
      />
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Mix</th>
          </tr>
        </thead>
        <tbody>
          {mixes.map((item, i) => (
            <tr key={item.url} style={{ "--i": i } as CSSProperties}>
              <td>{item.date}</td>
              <td>
                <button
                  type="button"
                  className={styles.mix}
                  aria-pressed={i === current}
                  onClick={() => {
                    if (i === current) return;
                    setCurrent(i);
                    setPicked(true);
                    setPlaying(false);
                  }}
                >
                  <Image className={styles.cover} src={item.cover} alt="" width={44} height={44} />
                  <span>
                    {item.title}
                    {item.repostFrom && (
                      <span className={styles.repost}>Repost from {item.repostFrom}</span>
                    )}
                  </span>
                  {i === current && playing && (
                    <span className={styles.bars} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
