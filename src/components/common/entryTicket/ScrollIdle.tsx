"use client";

import { useEffect } from "react";

const IDLE_MS = 800;

// スマホ・タブレットだけ、スクロール中と止まってから IDLE_MS の間 html[data-scrolling] を付ける
export default function ScrollIdle() {
  useEffect(() => {
    const root = document.documentElement;
    const mobile = window.matchMedia("(max-width: 979px)");
    let timer = 0;

    const stop = () => {
      delete root.dataset.scrolling;
    };
    const onScroll = () => {
      if (!mobile.matches) return;
      if (!root.dataset.scrolling) root.dataset.scrolling = "true";
      window.clearTimeout(timer);
      timer = window.setTimeout(stop, IDLE_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      stop();
    };
  }, []);

  return null;
}
