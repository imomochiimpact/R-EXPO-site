import { EXTERNAL_LINKS } from "@/constants/links";
import ScrollIdle from "./ScrollIdle";
import styles from "./EntryTicket.module.css";

// 四隅の角丸は --radius と同じ 3
const OUTLINE =
  "M3 0 H179 A9 9 0 0 0 197 0 H257 A3 3 0 0 1 260 3 V73 A3 3 0 0 1 257 76 H197 A9 9 0 0 0 179 76 H3 A3 3 0 0 1 0 73 V3 A3 3 0 0 1 3 0 Z";

export default function EntryTicket() {
  if (!EXTERNAL_LINKS.entry) return null;

  return (
    <>
      <ScrollIdle />
      <a href={EXTERNAL_LINKS.entry} target="_blank" rel="noopener noreferrer" className={styles.ticket}>
        <svg viewBox="-2 -2 269 85" className={styles.shape} aria-hidden="true">
          <defs>
            <clipPath id="entry-ticket-body">
              <rect x="-10" y="-10" width="198" height="106" />
            </clipPath>
            <clipPath id="entry-ticket-stub">
              <rect x="188" y="-10" width="92" height="106" />
            </clipPath>
          </defs>
          <g clipPath="url(#entry-ticket-body)">
            <path d={OUTLINE} transform="translate(5 5)" className={styles.shadow} />
            <path d={OUTLINE} className={styles.white} />
            <path d={OUTLINE} className={styles.line} />
          </g>
          <g clipPath="url(#entry-ticket-stub)" className={styles.stub}>
            <path d={OUTLINE} transform="translate(5 5)" className={styles.shadow} />
            <path d={OUTLINE} className={styles.navy} />
            <path d={OUTLINE} className={styles.line} />
            <path d="M188 14 V62" className={styles.perforation} />
            <text x="224" y="38" className={styles.arrow}>
              ↗
            </text>
            <text x="225" y="57" className={styles.entry}>
              ENTRY
            </text>
          </g>
        </svg>
        <span className={styles.label}>来場予約はこちら</span>
      </a>
    </>
  );
}
