import { KV_BASE, KV_DECORS } from "@/constants/keyVisual";
import { blinkVars } from "./kvStyle";
import styles from "./KvImages.module.css";

export default function KvDecors() {
  return (
    <div className={styles.decors} aria-hidden="true">
      {KV_DECORS.map((d, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          className={`${styles.decor} ${styles.blink}`}
          style={{ left: d.left, top: d.top, width: d.width, ...blinkVars(d.blink) }}
          src={`${KV_BASE}${d.file}-s.webp`}
          alt=""
          draggable={false}
        />
      ))}
    </div>
  );
}
