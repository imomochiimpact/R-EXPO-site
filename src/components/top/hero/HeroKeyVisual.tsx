import Image from "next/image";
import { SHOW_HERO_GUEST_BUTTON } from "@/constants/closingGuest";
import { EVENT } from "@/constants/event";
import { EXTERNAL_LINKS } from "@/constants/links";
import FillButton from "@/components/common/fillButton/FillButton";
import { weekdayOf } from "@/lib/weekday";
import GuestButton from "./GuestButton";
import HeroObserver from "./HeroObserver";
import KvArtwork from "./KvArtwork";
import KvDecors from "./KvDecors";
import ScrollCue from "./ScrollCue";
import styles from "./HeroKeyVisual.module.css";

export default function HeroKeyVisual() {
  const weekday = weekdayOf(EVENT.date);

  return (
    <section className={styles.hero}>
      <div className={styles.observer}>
        <HeroObserver />
      </div>
      <h1 className={styles.srOnly}>R-EXPO 2027 Ritsumeikan Keisho Showcase</h1>

      <KvArtwork />

      <ScrollCue variant="sp" />

      <div className={styles.text}>
        <KvDecors />
        <div className={styles.textBody}>
          <p className={styles.eyebrow}>RITSUMEIKAN KEISHO SHOWCASE</p>
          <Image
            src="/logo/LogoH_white.svg"
            alt=""
            width={5587}
            height={1377}
            unoptimized
            className={styles.logo}
          />
          <div className={styles.info}>
            <div>
              <p className={styles.infoLabel}>DATE</p>
              <p className={styles.date}>
                {EVENT.date}
                {weekday && <span className={styles.weekday}>{weekday}</span>}
              </p>
            </div>
            <div>
              <p className={styles.infoLabel}>VENUE</p>
              <p className={styles.venue}>{EVENT.venue}</p>
              <p className={styles.note}>{EVENT.admission}</p>
            </div>
          </div>
          {EXTERNAL_LINKS.entry && (
            <div className={styles.infoButton}>
              <FillButton href={EXTERNAL_LINKS.entry} variant="white" external>
                来場予約はこちら
              </FillButton>
            </div>
          )}
          {SHOW_HERO_GUEST_BUTTON && <GuestButton />}
        </div>
        <ScrollCue variant="pc" />
      </div>

      {SHOW_HERO_GUEST_BUTTON && (
        <div className={styles.guestRow}>
          <GuestButton />
        </div>
      )}
    </section>
  );
}
