"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Markdown, { type Components } from "react-markdown";
import TransitionLink from "@/components/common/pageTransition/TransitionLink";
import { useNews } from "@/lib/useNews";
import styles from "./NewsDetail.module.css";

const isExternal = (href: string | undefined) => !!href && /^https?:\/\//.test(href);

const MD_COMPONENTS: Components = {
  a: ({ href, children }) =>
    isExternal(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <a href={href}>{children}</a>
    ),
  // eslint-disable-next-line @next/next/no-img-element
  img: ({ src, alt }) => (typeof src === "string" ? <img src={src} alt={alt ?? ""} loading="lazy" decoding="async" /> : null),
};

export default function NewsDetail() {
  const id = Number(useSearchParams().get("id"));
  const { news, loading } = useNews();
  const item = news.find((n) => n.id === id);

  return (
    <div className={styles.inner}>
      {item ? (
        <article className={styles.article}>
          <time className={styles.date}>{item.date}</time>
          <h2 className={styles.title}>{item.title}</h2>
          {item.content && (
            <div className={styles.content}>
              <Markdown components={MD_COMPONENTS} skipHtml>{item.content}</Markdown>
            </div>
          )}
        </article>
      ) : (
        <p className={styles.empty}>{loading ? "読み込み中です。" : "このお知らせは見つかりませんでした。"}</p>
      )}
      <div className={styles.back}>
        <Link href="/news" className={styles.backLink}>
          ← お知らせ一覧へ
        </Link>
        <TransitionLink href="/" origin="underline" className={styles.backLink}>
          トップページへ
        </TransitionLink>
      </div>
    </div>
  );
}
