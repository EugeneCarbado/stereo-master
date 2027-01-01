import type { CSSProperties, ReactNode } from "react";
import { artwork, type ArtworkName, type Frames, type Shape } from "@/data/artwork";
import styles from "./Artwork.module.css";

const prefixes = ["d", "t", "m"] as const;

/** Per-shape timing, so the stars and sparkles never move in step. */
function withTiming(frames: Frames<Shape>, timing: Record<string, string | number>) {
  return { ...toVars(frames), ...timing } as CSSProperties;
}

/** Turns [desktop, tablet, mobile] shapes into CSS variables: --dx, --tx, --mx… */
function toVars(frames: Frames<Shape>): CSSProperties {
  const vars: Record<string, number> = {};
  frames.forEach((shape, i) => {
    const p = prefixes[i];
    vars[`--${p}x`] = shape?.x ?? 0;
    vars[`--${p}y`] = shape?.y ?? 0;
    vars[`--${p}s`] = shape?.size ?? 0;
    vars[`--${p}r`] = -(shape?.rotate ?? 0);
  });
  return vars as CSSProperties;
}

/**
 * The red line artwork behind each page. It is drawn twice: once crisp, then
 * again as a blurred glow. The gaps between the lines and the print grain are a
 * still texture between the two, so only the shapes move and the browser never
 * has to redraw the whole screen. On phones, "all night" is taken out of both
 * and drawn solid on top.
 *
 * All the movement is in the "Motion" section of Artwork.module.css.
 */
export default function Artwork({ name }: { name: ArtworkName }) {
  const { title, subtitle, stars, sparkles, cornerSparkle } = artwork[name];
  const home = name === "home";

  const words = title.lines.map((line) => <span key={line}>{line}</span>);
  const allSparkles = [
    ...sparkles.map((frames) => ({ frames, corner: false })),
    ...(cornerSparkle ? [{ frames: cornerSparkle, corner: true }] : []),
  ];

  const scene: ReactNode = (
    <div className={styles.lines}>
      <div className={styles.dust} />
      <div className={styles.roll} />
      {stars.map((frames, i) => (
        <div
          key={i}
          className={`${styles.shape} ${styles.star}`}
          style={withTiming(frames, { "--i": i, "--time": `${(4 + ((i * 0.7) % 2.4)).toFixed(1)}s` })}
        >
          <i />
        </div>
      ))}
      <div className={`${styles.shape} ${styles.title}`} style={toVars(title.frames)}>
        <div className={styles.halo}>{words}</div>
        <div className={styles.text}>{words}</div>
      </div>
      {allSparkles.map(({ frames, corner }, i) => (
        <div
          key={i}
          className={`${styles.shape} ${styles.sparkle} ${corner ? styles.corner : ""}`}
          style={withTiming(frames, {
            "--time": `${(2.2 + i * 0.55).toFixed(2)}s`,
            "--wait": `${(-i * 1.3).toFixed(1)}s`,
          })}
        >
          <i />
        </div>
      ))}
      {subtitle && (
        <div className={`${styles.shape} ${styles.subtitle}`} style={toVars(subtitle)}>
          <span>Disco, Italo</span>
          <span>&amp; Beyond</span>
          <span className={styles.night}>all night</span>
        </div>
      )}
    </div>
  );

  return (
    <div className={`${styles.artwork} ${home ? styles.home : styles.inner}`} aria-hidden="true">
      <div className={styles.print}>{scene}</div>
      <div className={styles.texture} />
      <div className={styles.glow}>{scene}</div>
      {/* On phones the line effect makes "all night" unreadable, so it is drawn solid. */}
      {subtitle && (
        <div className={styles.solid}>
          <div className={`${styles.shape} ${styles.subtitle}`} style={toVars(subtitle)}>
            <span className={styles.night}>all night</span>
          </div>
        </div>
      )}
    </div>
  );
}
