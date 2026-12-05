import RevealCard from "@/components/common/revealCard/RevealCard";
import { TOP_LINKS } from "@/constants/top";
import styles from "./PageLinks.module.css";

export default function PageLinks() {
  return (
    <section className={styles.section} aria-label="詳しいページ">
      <ul className={styles.list}>
        {TOP_LINKS.map((link) => (
          <li key={link.href} data-reveal="">
            <RevealCard
              href={link.href}
              title={link.title}
              sub={link.sub}
              tone={link.tone}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
