import type { CSSProperties } from "react";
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

type Props = {
  name: string;
  role: string;
  color: string;
  profile: string;
  photo: { src: string; alt: string };
};

export default function GuestProfile({
  name,
  role,
  color,
  profile,
  photo,
}: Props) {
  return (
    <article
      className={styles.profile}
      style={{ "--guest-color": color } as CSSProperties}
      data-reveal=""
    >
      <div className={styles.photo}>
        {photo.src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.photoImage} src={photo.src} alt={photo.alt} />
        )}
      </div>
      <div className={styles.text}>
        <header className={styles.head}>
          <p className={styles.role}>{role}</p>
          <h2 className={styles.name}>{name}</h2>
        </header>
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
      </div>
    </article>
  );
}
