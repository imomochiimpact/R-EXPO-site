import TransitionLink from "@/components/common/pageTransition/TransitionLink";
import { LATEST_HISTORY } from "@/constants/history";
import ArchiveMarquee from "./ArchiveMarquee";
import styles from "./ArchivePreview.module.css";

export default function ArchivePreview() {
  const { year, title, photos } = LATEST_HISTORY;
  const previews = photos.filter((photo) => photo.src);

  return (
    <section className={styles.archive} aria-labelledby="archive-heading">
      <div className={styles.inner}>
        <div className={styles.head} data-reveal="">
          <div>
            <p className={styles.label}>ARCHIVE {year}</p>
            <h2 id="archive-heading" className={styles.heading}>
              昨年度の様子
            </h2>
          </div>
          <TransitionLink href="/history" origin="underline" className={styles.more}>
            過去の開催を詳しく見る <span data-transition-origin="">→</span>
          </TransitionLink>
        </div>
      </div>
      <ArchiveMarquee photos={previews} href={`/history/${year}`} title={title} />
    </section>
  );
}
