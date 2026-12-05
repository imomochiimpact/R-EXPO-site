import styles from "./Concept.module.css";

export default function Concept() {
  return (
    <section className={styles.section} aria-labelledby="concept-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <p className={styles.label} lang="en">
            DISCOVER YOUR INNER WORLD
          </p>
          <h2 id="concept-heading" className={styles.theme}>
            <span className={styles.line}>
              まだ見ぬ<em className={styles.key}>個性</em>を
            </span>
            <span className={styles.last}>映し出せ。</span>
          </h2>
        </div>
        <div className={styles.body}>
          <p>R-EXPOは、中高生一人ひとりの個性と挑戦を発信するイベントです。</p>
          <p>
            教室での学びや探究の成果、ステージで放つ表現、社会とつながる企画。
            <br />
            そのすべての出発点にあるのは、誰かに与えられた課題ではなく、自分の中から湧き上がった「やりたい！」という想いです。
            <br />
            学校や年齢といった枠を越え、様々な人々が出会い、刺激し合い、まだ見ぬ可能性を見つける場所へ。
          </p>
        </div>
      </div>
    </section>
  );
}
