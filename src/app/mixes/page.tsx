import type { Metadata } from "next";
import Artwork from "@/components/Artwork";
import MixPlayer from "@/components/MixPlayer";
import { mixes } from "@/data/mixes";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Mixes",
  description: "Listen to mixes by Stereo Master on SoundCloud.",
};

export default function MixesPage() {
  return (
    <main>
      <Artwork name="mixes" />
      <div className={`content ${styles.mixes}`}>
        <h1 className="visually-hidden">Mixes</h1>
        <MixPlayer mixes={mixes} />
      </div>
    </main>
  );
}
