import type { Metadata } from "next";
import PageHeader from "@/components/common/pageHeader/PageHeader";
import GuestProfile from "@/components/guest/GuestProfile";
import { CLOSING_GUEST } from "@/constants/closingGuest";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "ゲストプロフィール",
};

const GUESTS = [CLOSING_GUEST];

export default function Page() {
  return (
    <main>
      <PageHeader label="GUEST" title="ゲストプロフィール" tone="green" />
      <div className={styles.body}>
        {GUESTS.map((g) => (
          <GuestProfile
            key={g.name}
            name={g.name}
            role={g.role}
            color={g.color}
            profile={g.profile}
            photo={g.artist}
          />
        ))}
      </div>
    </main>
  );
}
