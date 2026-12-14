import CopyButton from "@/components/common/copyButton/CopyButton";
import FillButton from "@/components/common/fillButton/FillButton";
import SectionTitle from "@/components/common/sectionTitle/SectionTitle";
import { EXTERNAL_LINKS } from "@/constants/links";
import { SITE_URL } from "@/constants/site";
import { INDIVIDUAL_SPONSORSHIP_OPEN } from "@/constants/support";
import styles from "./SupportApply.module.css";

export default function SupportApply() {
  return (
    <div className={styles.grid}>
      <section aria-labelledby="support-apply-heading" data-reveal="">
        <SectionTitle id="support-apply-heading" title="申込方法" />
        <ol className={styles.steps}>
          <li className={styles.step}>
            <span className={styles.num}>01</span>
            <div>
              <h3 className={styles.stepTitle}>個人向け協賛（保護者の方のみ）</h3>
              {INDIVIDUAL_SPONSORSHIP_OPEN ? (
                <p className={styles.text}>ツムギノアンケートへの入力をお願いします。</p>
              ) : (
                <p className={styles.text}>
                  <strong className={styles.closed}>上限に達したため、受付を終了しました。</strong>
                  たくさんのお申し込みをいただき、ありがとうございました。すでにお申し込みいただいた方へのご案内は次のとおりです。
                </p>
              )}
              <ul className={styles.subList}>
                {INDIVIDUAL_SPONSORSHIP_OPEN && <li>1月31日をもって申込を締め切らせていただきます。</li>}
                <li>2月初旬に式典観覧券を生徒にお渡しいたします。</li>
                <li>2月25日に協賛額を学費口座から引き落とさせていただきます（領収証の発行はありません）。</li>
              </ul>
            </div>
          </li>
          <li className={styles.step}>
            <span className={styles.num}>02</span>
            <div>
              <h3 className={styles.stepTitle}>その他のご支援</h3>
              <p className={styles.text}>
                下記の申込フォームに必要事項をご入力ください。その後、必要に応じて、ご入力いただいたメールアドレスへ本校よりご連絡を差し上げます。
              </p>
              <ul className={styles.subList}>
                <li>寄付・協賛いただける方：特典のご案内など</li>
                <li>協力いただける方：ポスターやチラシをお渡しするご相談など</li>
              </ul>
              <FillButton href={EXTERNAL_LINKS.supportForm} variant="solid" external className={styles.action}>
                申込フォームを開く
              </FillButton>
            </div>
          </li>
        </ol>
      </section>

      <section aria-labelledby="support-other-heading" data-reveal="">
        <SectionTitle id="support-other-heading" title="その他のお願い" />
        <p className={styles.note}>
          メール・アプリ・ホームページなどで、本サイトの URL をご案内いただけますと幸いです。
        </p>
        <div className={styles.urlBox}>
          <a href={SITE_URL} className={styles.url}>
            {SITE_URL}
          </a>
          <CopyButton text={SITE_URL} label="URLをコピー" />
        </div>
        <div className={styles.sponsors}>
          <p className={styles.sponsorsTitle}>ご支援いただいた皆さまへ</p>
          <p className={styles.sponsorsText}>ご紹介ページは後日公開します。</p>
        </div>
      </section>
    </div>
  );
}
