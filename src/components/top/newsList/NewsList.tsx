"use client";

import FillButton from "@/components/common/fillButton/FillButton";
import NewsRows from "@/components/news/newsRows/NewsRows";
import { useNews } from "@/lib/useNews";
import styles from "./NewsList.module.css";

const TOP_COUNT = 3;

export default function NewsList() {
  const { news } = useNews();

  if (news.length === 0) return null;

  return (
    <section className={styles.news} aria-labelledby="news-heading">
      <div className={styles.inner}>
        <div>
          <h2 id="news-heading" className={styles.heading}>
            お知らせ
          </h2>
        </div>
        <div className={styles.listWrap}>
          <NewsRows items={news.slice(0, TOP_COUNT)} />
          <div className={styles.more}>
            <FillButton href="/news" size="sm">
              もっと見る
            </FillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
