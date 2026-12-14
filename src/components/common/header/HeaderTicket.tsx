import { EXTERNAL_LINKS } from "@/constants/links";
import styles from "./HeaderTicket.module.css";

export default function HeaderTicket() {
  if (!EXTERNAL_LINKS.entry) return null;

  return (
    <a href={EXTERNAL_LINKS.entry} target="_blank" rel="noopener noreferrer" className={styles.ticket}>
      <svg viewBox="0 0 118 36" className={styles.shape} aria-hidden="true">
        <path
          d="M3 0 H83 A5 5 0 0 0 93 0 H115 A3 3 0 0 1 118 3 V33 A3 3 0 0 1 115 36 H93 A5 5 0 0 0 83 36 H3 A3 3 0 0 1 0 33 V3 A3 3 0 0 1 3 0 Z"
          className={styles.paper}
        />
        <path d="M88 8 V28" className={styles.perforation} />
      </svg>
      <span className={styles.label}>来場予約</span>
      <span className={styles.arrow} aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
