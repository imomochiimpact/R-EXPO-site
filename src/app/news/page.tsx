import type { Metadata } from "next";
import PageHeader from "@/components/common/pageHeader/PageHeader";
import NewsArticles from "@/components/news/newsArticles/NewsArticles";

export const metadata: Metadata = {
  title: "お知らせ",
};

export default function Page() {
  return (
    <main>
      <PageHeader label="NEWS" title="お知らせ" tone="blue" />
      <NewsArticles />
    </main>
  );
}
