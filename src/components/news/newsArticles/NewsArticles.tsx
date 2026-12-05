"use client";

import Link from "next/link";
import TransitionLink from "@/components/common/pageTransition/TransitionLink";
import { useNews } from "@/lib/useNews";
import styles from "./NewsArticles.module.css";

export default function NewsArticles() {
  const { news, loading } = useNews();

  return (
    <div className={styles.inner}>
      {news.length === 0 ? (
        <p className={styles.empty}>{loading ? "読み込み中です。" : "現在、お知らせはありません。"}</p>
      ) : (
        <ul className={styles.timeline}>
          {news.map((item, i) => (
            <li key={item.id} className={styles.cell} style={{ gridRow: i + 1, animationDelay: `${Math.min(i, 6) * 0.12}s` }}>
              <Link href={`/news/detail?id=${item.id}`} className={styles.card}>
                <time className={styles.date}>{item.date}</time>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className={styles.home}>
        <TransitionLink href="/" origin="underline" className={styles.homeLink}>
          トップページへ
        </TransitionLink>
      </p>
    </div>
  );
}
