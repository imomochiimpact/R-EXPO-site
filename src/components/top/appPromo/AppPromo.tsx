import Image from "next/image";
import LoaderImage from "@/components/common/loaderImage/LoaderImage";
import FillButton from "@/components/common/fillButton/FillButton";
import StoreIcon from "@/components/common/storeIcon/StoreIcon";
import SectionTitle from "@/components/common/sectionTitle/SectionTitle";
import { EXTERNAL_LINKS } from "@/constants/links";
import styles from "./AppPromo.module.css";

const APP_IMAGE_BASE = "https://img.r-expo.site/common/app/";

const FEATURES = [
  "会場ごとのタイムテーブル",
  "気になる企画をお気に入りに保存",
  "会場マップとフード情報",
];

const SHOTS = [
  { src: `${APP_IMAGE_BASE}timetable.webp`, alt: "アプリのタイムテーブル画面の紹介" },
  { src: `${APP_IMAGE_BASE}events.webp`, alt: "アプリの企画一覧画面の紹介" },
  { src: `${APP_IMAGE_BASE}map.webp`, alt: "アプリのマップ画面の紹介" },
];

export default function AppPromo() {
  return (
    <section className={styles.section} aria-labelledby="app-heading">
      <div className={styles.inner}>
        <div className={styles.text} data-reveal="">
          <SectionTitle id="app-heading" title="公式アプリ R-EVENTS" tone="blue" />
          <div className={styles.lead}>
            <Image src={`${APP_IMAGE_BASE}icon.webp`} alt="" width={192} height={192} unoptimized className={styles.icon} />
            <p>企画の詳しい情報は、アプリでご覧いただけます。</p>
          </div>
          <ul className={styles.features}>
            {FEATURES.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className={styles.stores}>
            <div className={styles.buttons}>
              <FillButton href={EXTERNAL_LINKS.appStore} variant="solid" external icon={<StoreIcon store="apple" />}>
                App Store
              </FillButton>
              <FillButton href={EXTERNAL_LINKS.googlePlay} variant="solid" external icon={<StoreIcon store="googlePlay" />}>
                Google Play
              </FillButton>
            </div>
          </div>
        </div>
        <ul className={styles.shots} data-reveal="">
          {SHOTS.map((shot) => (
            <li key={shot.src} className={styles.shotFrame}>
              <LoaderImage
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 979px) 30vw, 200px"
                unoptimized
                loading="eager"
                className={styles.shot}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
