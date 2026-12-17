import styles from "./Philosophy.module.css";
import initTranslations from "@/app/i18n";

async function Philosophy(params: { locale: string }) {
  const { t } = await initTranslations(params.locale, ["philosophy"]);

  return (
    <section className="page-section">
      <div className={`page-content ${styles.container}`}>
        <div className={styles.introSection}>
          <h1 className={styles.mainText}>
            {t("title")}
          </h1>

          <div className={styles.underline}></div>

          <p className={styles.subtext}>
            <span className={styles.brand}>ONE TWO SMILE</span>
            {" "} — {t("subtext")}
          </p>
        </div>

        <div className={styles.cards}>
          <article className={styles.card}>
            <div className={styles.leftSide} style={{ backgroundImage: 'url("/main/DSC_0060.JPG")' }}>
              <span className={styles.stepLabel}>ONE</span>
            </div>
            <div className={styles.rightSide}>
              <h2 className={styles.cardTitle}>{t("steps.one.title")}</h2>
              <p className={styles.cardText}>{t("steps.one.text")}</p>
            </div>
          </article>

          <article className={styles.card}>
            <div className={styles.leftSide} style={{ backgroundImage: 'url("/main/DSC_0857.png")' }}>
              <span className={styles.stepLabel}>TWO</span>
            </div>
            <div className={styles.rightSide}>
              <h2 className={styles.cardTitle}>{t("steps.two.title")}</h2>
              <p className={styles.cardText}>{t("steps.two.text")}</p>
            </div>
          </article>

          <article className={styles.card}>
            <div className={styles.leftSide} style={{ backgroundImage: 'url("/main/DSC_1032.JPG")' }}>
              <span className={styles.stepLabel}>SMILE</span>
            </div>
            <div className={styles.rightSide}>
              <h2 className={styles.cardTitle}>{t("steps.smile.title")}</h2>
              <p className={styles.cardText}>{t("steps.smile.text")}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Philosophy;