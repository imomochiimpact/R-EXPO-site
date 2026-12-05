import styles from "./ScrollCue.module.css";

export default function ScrollCue({ variant }: { variant: "pc" | "sp" }) {
  return (
    <div className={`${styles.scroll} ${styles[variant]}`} aria-hidden="true">
      <span className={styles.text}>SCROLL</span>
      <span className={styles.track}>
        <span className={styles.line} />
      </span>
    </div>
  );
}
