import FillButton from "@/components/common/fillButton/FillButton";
import { EVENT } from "@/constants/event";
import { SHOW_KEY_VISUAL } from "@/constants/keyVisual";
import { EXTERNAL_LINKS } from "@/constants/links";
import { weekdayOf } from "@/lib/weekday";
import styles from "./EventSummary.module.css";

export default function EventSummary() {
  const weekday = weekdayOf(EVENT.date);

  return (
    <section
      className={styles.summary}
      data-kv={SHOW_KEY_VISUAL}
      aria-label="開催概要">
      <div className={styles.inner}>
        <div data-reveal="">
          <p className={styles.label}>DATE</p>
          <p className={styles.date}>
            {EVENT.date}
            {weekday && <span className={styles.weekday}>{weekday}</span>}
          </p>
        </div>
        <div data-reveal="">
          <p className={styles.label}>VENUE</p>
          <p className={styles.venue}>{EVENT.venue}</p>
          <p className={styles.note}>{EVENT.admission}</p>
        </div>
        {EXTERNAL_LINKS.entry && (
          <div data-reveal="">
            <FillButton href={EXTERNAL_LINKS.entry} variant="navy" external>
              来場予約はこちら
            </FillButton>
          </div>
        )}
      </div>
    </section>
  );
}
