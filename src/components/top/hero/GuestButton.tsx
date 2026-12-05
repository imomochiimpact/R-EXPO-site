"use client";

import type { MouseEvent } from "react";
import { CLOSING_GUEST } from "@/constants/closingGuest";
import styles from "./GuestButton.module.css";

export default function GuestButton() {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("guest");
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <a
      href="#guest"
      className={styles.guestButton}
      style={{ backgroundColor: CLOSING_GUEST.color }}
      onClick={onClick}
    >
      <span className={styles.guestText}>
        <span className={styles.guestLabel}>CLOSING ACT</span>
        <span className={styles.guestTitle}>スペシャルゲスト出演決定</span>
        <span className={styles.guestName}>{CLOSING_GUEST.name}</span>
      </span>
      <span className={styles.guestArrow} aria-hidden="true">
        ↓
      </span>
    </a>
  );
}
