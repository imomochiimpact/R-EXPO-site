import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/common/pageHeader/PageHeader";
import NewsDetail from "@/components/news/newsDetail/NewsDetail";

export const metadata: Metadata = {
  title: "お知らせ",
};

export default function Page() {
  return (
    <main>
      <PageHeader label="NEWS" title="お知らせ" tone="blue" />
      <Suspense>
        <NewsDetail />
      </Suspense>
    </main>
  );
}
