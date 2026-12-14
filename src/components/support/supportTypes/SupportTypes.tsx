import SectionTitle from "@/components/common/sectionTitle/SectionTitle";
import { INDIVIDUAL_SPONSORSHIP_OPEN } from "@/constants/support";
import type { AccentTone } from "@/types/tone";
import styles from "./SupportTypes.module.css";

type Plan = {
  price?: number;
  perUnit?: boolean;
  benefit: string;
  closed?: boolean;
};

const TARGETS: { label: string; note?: string }[] = [
  { label: "法人向け" },
  { label: "個人向け", note: "（保護者の方のみ）" },
];

const TYPES: { name: string; tone: AccentTone; plans: Plan[] }[] = [
  {
    name: "寄付",
    tone: "blue",
    plans: [{ price: 200000, benefit: "ブース出展が可能" }],
  },
  {
    name: "協賛",
    tone: "pink",
    plans: [
      { price: 5000, perUnit: true, benefit: "公式パンフレットへの広告掲載が可能" },
      {
        price: 3000,
        perUnit: true,
        benefit: "式典の観覧、各企画の優先観覧が可能",
        closed: !INDIVIDUAL_SPONSORSHIP_OPEN,
      },
    ],
  },
  {
    name: "協力",
    tone: "green",
    plans: [{ benefit: "ポスター掲示やチラシ配布などでのご協力" }],
  },
];

export default function SupportTypes() {
  return (
    <section className={styles.section} aria-labelledby="support-types-heading">
      <div className={styles.inner}>
        <SectionTitle id="support-types-heading" title="支援タイプ" />
        <table className={styles.table} aria-labelledby="support-types-heading" data-reveal="">
          <thead>
            <tr>
              <td className={styles.corner} />
              {TARGETS.map((target) => (
                <th key={target.label} scope="col" className={styles.target}>
                  {target.label}
                  {target.note && <span className={styles.targetNote}>{target.note}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TYPES.map((type) => (
              <tr key={type.name} data-tone={type.tone}>
                <th scope="row" className={styles.name}>
                  {type.name}
                </th>
                {type.plans.map((plan) => (
                  <td
                    key={plan.benefit}
                    className={styles.cell}
                    data-closed={plan.closed}
                    colSpan={type.plans.length === 1 ? TARGETS.length : 1}
                  >
                    {plan.closed && <p className={styles.closed}>受付終了</p>}
                    {plan.price && (
                      <p className={styles.price}>
                        {plan.perUnit && <span className={styles.unitBefore}>一口</span>}
                        {plan.price.toLocaleString("ja-JP")}
                        <span className={styles.unitAfter}>円</span>
                      </p>
                    )}
                    <p className={styles.benefit}>{plan.benefit}</p>
                    {plan.closed && (
                      <p className={styles.closedNote}>上限に達したため、受付を終了しました。</p>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
