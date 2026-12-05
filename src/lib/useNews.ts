"use client";

import { useEffect, useState } from "react";
import type { NewsItem } from "@/types/news";

const FETCH_TIMEOUT_MS = 10_000;

const JST_DATE = new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" });

function toNews(json: unknown): NewsItem[] | null {
  const list = (json as { announcements?: unknown } | null)?.announcements;
  if (!Array.isArray(list)) return null;
  const items: NewsItem[] = [];
  for (const a of list) {
    const { id, title, content, created_at } = (a ?? {}) as Record<string, unknown>;
    const d = typeof created_at === "string" ? new Date(created_at) : null;
    if (typeof id !== "number" || typeof title !== "string" || !d || Number.isNaN(d.getTime())) continue;
    items.push({
      id,
      date: JST_DATE.format(d).replaceAll("/", "."),
      title,
      content: typeof content === "string" ? content.trim() : undefined,
    });
  }
  return items;
}

export function useNews() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;
    const ctrl = new AbortController();
    let active = true;
    const timer = window.setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
    const request = base
      ? fetch(`${base}/announcements?event=rexpo&target=site`, { signal: ctrl.signal }).then((res) => (res.ok ? res.json() : null))
      : Promise.resolve(null);
    request
      .then((json) => {
        const items = toNews(json);
        if (items && active) setNews(items);
      })
      .catch(() => {})
      .finally(() => {
        window.clearTimeout(timer);
        if (active) setLoading(false);
      });
    return () => {
      active = false;
      ctrl.abort();
      window.clearTimeout(timer);
    };
  }, []);

  return { news, loading };
}
