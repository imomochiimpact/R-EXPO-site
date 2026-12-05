import FillButton from "@/components/common/fillButton/FillButton";
import SectionTitle from "@/components/common/sectionTitle/SectionTitle";
import StageShape from "@/components/common/stageShape/StageShape";
import { STAGES } from "@/constants/stages";
import styles from "./ProgramsTeaser.module.css";

export default function ProgramsTeaser() {
  return (
    <section className={styles.section} aria-labelledby="teaser-heading">
      <div className={styles.inner}>
        <div data-reveal="">
          <SectionTitle id="teaser-heading" title="いろんな「好き」が集まる" tone="pink" />
          <p className={styles.lead}>
            バンドやダンス、研究、海外研修発表会まで。4つのステージで、中高生の個性が集まります。
          </p>
        </div>
        <ul className={styles.list}>
          {STAGES.map((stage) => (
            <li key={stage.num} className={styles.item} data-tone={stage.tone} data-reveal="">
              <p className={styles.name}>
                <StageShape shape={stage.shape} className={styles.shape} />
                {stage.num} {stage.name}
              </p>
              <p className={styles.catch}>{stage.catch}</p>
            </li>
          ))}
        </ul>
        <div data-reveal="">
          <FillButton href="/about" variant="white">
            企画を詳しく見る
          </FillButton>
        </div>
      </div>
    </section>
  );
}
