import styles from "./GuestProfile.module.css";

const HIGHLIGHT = /(「[^」]+」|[0-9.]+億回(?:再生)?(?:超|を超える)?|1位)/;

const emphasize = (text: string) =>
  text.split(HIGHLIGHT).map((part, i) =>
    i % 2 ? (
      <strong
        key={i}
        className={
          part.startsWith("「") ? `${styles.mark} ${styles.work}` : styles.mark
        }
      >
        {part}
      </strong>
    ) : (
      part
    ),
  );

export default function GuestProfile({ profile }: { profile: string }) {
  return (
    <div className={styles.profile}>
      <details className={styles.more}>
        <summary>
          <span className={styles.profileLabel}>PROFILE</span>
          プロフィールを読む
        </summary>
        <ol className={styles.timeline}>
          {profile
            .split("\n")
            .filter(Boolean)
            .map((line) => {
              const year = line.match(/^(\d{4})年/)?.[1];
              return (
                <li key={line} className={styles.entry}>
                  <span className={styles.year} aria-hidden="true">
                    {year}
                  </span>
                  <p>{emphasize(line)}</p>
                </li>
              );
            })}
        </ol>
      </details>
    </div>
  );
}
