import type { Metadata } from "next";
import AppPromo from "@/components/top/appPromo/AppPromo";
// import ArchivePreview from "@/components/top/archivePreview/ArchivePreview";
import ClosingGuest from "@/components/top/closingGuest/ClosingGuest";
// import ConceptIntro from "@/components/top/conceptIntro/ConceptIntro";
import EventSummary from "@/components/top/eventSummary/EventSummary";
import Hero from "@/components/top/hero/Hero";
import NewsList from "@/components/top/newsList/NewsList";
import PageLinks from "@/components/top/pageLinks/PageLinks";
import ProgramsTeaser from "@/components/top/programsTeaser/ProgramsTeaser";
import SupportCta from "@/components/top/supportCta/SupportCta";
import { OGP_IMAGE, SITE_DESCRIPTION, SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  title: { absolute: "トップ | R-EXPO 2027" },
};

// 検索結果のサムネイルに OGP 画像を使ってもらうための指定（KV の分割画像が選ばれていたため）
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "R-EXPO 2027",
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: OGP_IMAGE,
    width: 1200,
    height: 630,
  },
  image: OGP_IMAGE,
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <Hero />
      <EventSummary />
      <ProgramsTeaser />
      <ClosingGuest />
      <AppPromo />
      {/* <ConceptIntro /> */}
      {/* <ArchivePreview /> */}
      <NewsList />
      <SupportCta />
      <PageLinks />
    </main>
  );
}
