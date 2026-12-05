"use client";

import type { MouseEvent } from "react";
import { GENRES } from "@/constants/genres";
import { STAGES } from "@/constants/stages";
import styles from "./Programs.module.css";

const jumpTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
};

export default function Programs() {
  return (
    <section className={styles.section} aria-labelledby="programs-heading">
      <div className={styles.inner}>
        <h2 id="programs-heading" className={styles.heading} data-reveal="">
          どんな企画が見られるの？
        </h2>
        <p className={styles.hint} data-reveal="">
          気になる言葉を押すと、ステージの紹介へ移動します
        </p>
        <ul className={styles.list} data-reveal="">
          {GENRES.map((genre) => (
            <li
              key={genre.label}
              className={styles.item}
              data-tone={STAGES.find((s) => s.num === genre.stage)?.tone}
            >
              <a
                href={`#stage-${genre.stage}`}
                className={styles.word}
                onClick={(e) => jumpTo(e, `stage-${genre.stage}`)}
              >
                {genre.label}
                <span className={styles.arrow} aria-hidden="true">
                  ↓
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.more} lang="en" data-reveal="">
          and more…
        </p>
        <p className={styles.closing} data-reveal="">
          いろんな「好き」が集まる
          <strong>個性の祭典</strong>
        </p>
      </div>
    </section>
  );
}
