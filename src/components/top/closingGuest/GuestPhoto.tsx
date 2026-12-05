import styles from "./GuestPhoto.module.css";

type Props = {
  src: string;
  alt: string;
  className?: string;
};

export default function GuestPhoto({ src, alt, className }: Props) {
  return (
    <div className={`${styles.photoWrap} ${className ?? ""}`} data-reveal="">
      <div className={styles.shadow} />
      <div className={styles.frame}>
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.photo} src={src} alt={alt} />
        )}
      </div>
      <svg
        className={styles.sparkle}
        viewBox="0 0 100 100"
        overflow="visible"
        aria-hidden="true"
      >
        <path
          d="M50 4 C54 36 64 46 96 50 C64 54 54 64 50 96 C46 64 36 54 4 50 C36 46 46 36 50 4 Z"
          fill="#FFFFFF"
          stroke="#00164A"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className={styles.burst}
        viewBox="0 0 40 40"
        overflow="visible"
        aria-hidden="true"
      >
        <path
          d="M12 30 L2 22 M20 18 L16 4 M32 14 L38 2"
          fill="none"
          stroke="#00164A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
