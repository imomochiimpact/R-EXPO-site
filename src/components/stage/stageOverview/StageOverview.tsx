import StoreIcon from "@/components/common/storeIcon/StoreIcon";
import FillButton from "@/components/common/fillButton/FillButton";
import LoaderImage from "@/components/common/loaderImage/LoaderImage";
import SectionTitle from "@/components/common/sectionTitle/SectionTitle";
import StageShape from "@/components/common/stageShape/StageShape";
import { EXTERNAL_LINKS } from "@/constants/links";
import { STAGES } from "@/constants/stages";
import styles from "./StageOverview.module.css";

export default function StageOverview() {
  return (
    <section className={styles.section} aria-labelledby="stage-heading">
      <div className={styles.inner}>
        <SectionTitle id="stage-heading" title="4つのステージ" tone="pink" />
        <p className={styles.lead}>
          R-EXPO 2027は、4つのステージで構成されます。各企画の詳細は公式アプリでご覧いただけます。
        </p>
        <div className={styles.appLinks}>
          <FillButton href={EXTERNAL_LINKS.appStore} variant="white" size="sm" external icon={<StoreIcon store="apple" />}>
            App Store
          </FillButton>
          <FillButton href={EXTERNAL_LINKS.googlePlay} variant="white" size="sm" external icon={<StoreIcon store="googlePlay" />}>
            Google Play
          </FillButton>
        </div>
        <ol className={styles.list}>
          {STAGES.map((stage) => (
            <li key={stage.num} id={`stage-${stage.num}`} className={styles.row} data-tone={stage.tone} data-reveal="">
              <figure className={styles.figure}>
                <LoaderImage
                  src={stage.photo.src}
                  alt={stage.photo.past ? `R-EXPO 2026の様子：${stage.photo.label}` : stage.photo.label}
                  fill
                  sizes="(max-width: 979px) 100vw, 600px"
                  unoptimized
                  className={styles.image}
                />
                {stage.photo.past && <figcaption className={styles.caption}>R-EXPO 2026の様子</figcaption>}
              </figure>
              <div className={styles.body}>
                <div className={styles.band}>
                  <span className={styles.num}>{stage.num}</span>
                  <h3 className={styles.name}>{stage.name}</h3>
                  <StageShape shape={stage.shape} className={styles.shape} />
                </div>
                <div className={styles.text}>
                  <p className={styles.catch}>{stage.catch}</p>
                  <p className={styles.description}>{stage.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
