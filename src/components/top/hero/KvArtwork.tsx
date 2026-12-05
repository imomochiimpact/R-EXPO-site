import { KV_BASE, KV_LAYERS, KV_STAR_TRAIL_ENTER } from "@/constants/keyVisual";
import StarTrail from "./StarTrail";
import { blinkVars, vars } from "./kvStyle";
import styles from "./KvImages.module.css";

const KV_SIZES =
  "(min-width: 980px) calc(clamp(560px, 100vh - 80px, 920px) * 0.707), 100vw";

const srcSet = (file: string) =>
  `${KV_BASE}${file}-s.webp 1200w, ${KV_BASE}${file}-l.webp 2400w`;

export default function KvArtwork() {
  return (
    <div className={styles.kv} role="img" aria-label="R-EXPO 2027 キービジュアル">
      <div
        className={styles.layer}
        style={vars({ "--enter": `${KV_STAR_TRAIL_ENTER}s`, inset: 0 })}
      >
        <StarTrail />
      </div>
      {KV_LAYERS.map((l) => (
        <div
          key={l.file}
          className={styles.layer}
          style={vars({
            left: `${l.left}%`,
            top: `${l.top}%`,
            width: `${l.width}%`,
            height: `${l.height}%`,
            "--enter": `${l.enter}s`,
          })}
        >
          {/* output: "export" で unoptimized のため、-s / -l の出し分けは srcSet が必要で next/image は使えない */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={l.blink ? styles.blink : styles.still}
            style={l.blink ? blinkVars(l.blink) : undefined}
            src={`${KV_BASE}${l.file}-l.webp`}
            srcSet={srcSet(l.file)}
            sizes={KV_SIZES}
            alt=""
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}
