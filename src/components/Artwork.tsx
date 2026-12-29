import type { CSSProperties, ReactNode } from "react";
import { artwork, type ArtworkName, type Frames, type Shape } from "@/data/artwork";
import styles from "./Artwork.module.css";

const prefixes = ["d", "t", "m"] as const;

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
 * The red line artwork behind each page. As in the Figma file, it is drawn
 * twice: once with the line and print effects, then again as a blurred glow.
 * On phones, "all night" is taken out of both and drawn solid on top.
 */
export default function Artwork({ name }: { name: ArtworkName }) {
  const { title, subtitle, stars, sparkles, cornerSparkle } = artwork[name];
  const home = name === "home";

  const scene: ReactNode = (
    <div className={styles.lines}>
      <div className={styles.dust} />
      {stars.map((frames, i) => (
        <div key={i} className={`${styles.shape} ${styles.star}`} style={toVars(frames)} />
      ))}
      <div className={`${styles.shape} ${styles.title}`} style={toVars(title.frames)}>
        {title.lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
      {sparkles.map((frames, i) => (
        <div key={i} className={`${styles.shape} ${styles.sparkle}`} style={toVars(frames)} />
      ))}
      {cornerSparkle && (
        <div
          className={`${styles.shape} ${styles.sparkle} ${styles.corner}`}
          style={toVars(cornerSparkle)}
        />
      )}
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
