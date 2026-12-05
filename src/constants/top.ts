import type { AccentTone } from "@/types/tone";
import { LATEST_HISTORY } from "./history";

export const TOP_LINKS: {
  href: string;
  title: string;
  sub: string;
  tone: AccentTone;
}[] = [
  { href: "/about", title: "イベントを知る", sub: "コンセプトや企画をご紹介します", tone: "pink" },
  { href: "/location", title: "会場へ行く", sub: "会場までのアクセスをご案内します", tone: "green" },
  { href: "/support", title: "支援する", sub: "寄付・協賛の方法をご案内します", tone: "blue" },
  { href: `/history/${LATEST_HISTORY.year}`, title: "過去の様子", sub: "昨年度の開催を振り返ります", tone: "purple" },
];

export const HERO_IMAGE = {
  src: "https://img.r-expo.site/2027/brand/tmpHero.webp",
  alt: "楽しげに話す男女",
};
