import type { CSSProperties } from "react";
import TransitionLink from "@/components/common/pageTransition/TransitionLink";
import { CLOSING_GUEST } from "@/constants/closingGuest";
import GuestPhoto from "./GuestPhoto";
import styles from "./ClosingGuest.module.css";

export default function ClosingGuest() {
  const g = CLOSING_GUEST;

  return (
    <section
      id="guest"
      className={styles.guest}
      style={{ "--guest-color": g.color } as CSSProperties}
      aria-label="閉会式ゲスト"
    >
      <div className={styles.inner}>
        <div className={styles.top}>
          <div data-reveal="">
            <p className={styles.kicker}>
              <span className={styles.kickerBar} />
              <span className={styles.kickerEn}>CLOSING ACT</span>
              <span className={styles.kickerJa}>閉会式ゲスト</span>
            </p>
            <h2 className={styles.headline}>SPECIAL GUEST</h2>
          </div>
        </div>

        <GuestPhoto
          src={g.artist.src}
          alt={g.artist.alt}
          className={styles.photoArea}
        />

        <div className={styles.info} data-reveal="">
          <div className={styles.nameplate}>
            <p className={styles.name}>{g.name}</p>
            <p className={styles.role}>{g.role}</p>
          </div>
          <div>
            <p className={styles.catchText}>「{g.catchCopy}」</p>
            <p className={styles.lead}>{g.lead}</p>
            <TransitionLink href="/guest" tone="green" origin="underline" className={styles.profileLink}>
              プロフィールを読む <span data-transition-origin="">→</span>
            </TransitionLink>
          </div>
          <p className={styles.notice}>
            本ステージは立命館慶祥生徒・保護者（協賛申込者のみ）・招待者のみ観覧可能です。保護者の方は
            <TransitionLink href="/support" origin="underline" className={styles.noticeLink}>
              式典観覧券について
            </TransitionLink>
            をご確認ください。
          </p>
        </div>
      </div>
    </section>
  );
}
