import { INDIVIDUAL_SPONSORSHIP_OPEN } from "@/constants/support";
import styles from "./SupportNotice.module.css";

export default function SupportNotice() {
  if (INDIVIDUAL_SPONSORSHIP_OPEN) return null;

  return (
    <section className={styles.section} aria-label="受付終了のお知らせ">
      <div className={styles.box}>
        <span className={styles.badge}>受付終了</span>
        <div>
          <p className={styles.title}>個人向け協賛（一口3,000円）は受付を終了しました</p>
          <p className={styles.text}>
            上限に達したため、新しいお申し込みは受け付けておりません。たくさんのお申し込みをいただき、ありがとうございました。
          </p>
        </div>
      </div>
    </section>
  );
}
