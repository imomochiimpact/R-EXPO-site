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

export const metadata: Metadata = {
  title: { absolute: "トップ | R-EXPO 2027" },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <EventSummary />
      <ClosingGuest />
      <ProgramsTeaser />
      <AppPromo />
      {/* <ConceptIntro /> */}
      {/* <ArchivePreview /> */}
      <SupportCta />
      <NewsList />
      <PageLinks />
    </main>
  );
}
