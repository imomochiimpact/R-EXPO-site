import Link from "next/link";
import type { NewsItem } from "@/types/news";
import styles from "./NewsRows.module.css";

export default function NewsRows({ items }: { items: NewsItem[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.id}>
          <Link href={`/news/detail?id=${item.id}`} className={styles.item}>
            <time className={styles.date}>{item.date}</time>
            <span className={styles.title}>{item.title}</span>
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
