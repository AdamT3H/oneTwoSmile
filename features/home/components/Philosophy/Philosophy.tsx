import styles from "./Philosophy.module.css";
import initTranslations from "@/app/i18n";

async function Philosophy(params: { locale: string }) {
  const { t } = await initTranslations(params.locale, ["philosophy"]);

  return (
    <section className="page-section">
      <div className={`page-content ${styles.container}`}>
        <div className={styles.introSection}>
          <h1 className={styles.mainText}>
            Місце, де тобі все зрозуміло
          </h1>

          <div className={styles.underline}></div>

          <p className={styles.subtext}>
            <span className={styles.brand}>ONE TWO SMILE</span>
            {" "}— три кроки до здорової усмішки
          </p>
        </div>

        {/* <div className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.leftSide}>
              ONE
            </div>
            <div className={styles.rightSide}>
              <p>Знайомство та діагностика</p>
              <p>Розповідаєш, що тебе турбує, а лікар уважно оглядає, проводить необхідну діагностику та пояснює, що відбувається із зубами. Без поспіху й незрозумілих термінів</p>
            </div>
          </div>
        </div> */}

        <div className={styles.cards}>
          <article className={styles.card}>
            <div className={styles.leftSide} style={{ backgroundImage: 'url("/main/DSC_0060.JPG")' }}>
              <span className={styles.stepLabel}>ONE</span>
            </div>
            <div className={styles.rightSide}>
              <h2 className={styles.cardTitle}>Знайомство та діагностика</h2>
              <p className={styles.cardText}>
                Розповідаєш, що тебе турбує, а лікар уважно оглядає, проводить
                необхідну діагностику та пояснює, що відбувається із зубами. Без
                поспіху й незрозумілих термінів.
              </p>
            </div>
          </article>

          <article className={styles.card}>
            <div className={styles.leftSide} style={{ backgroundImage: 'url("/main/DSC_0857.JPG")' }}>
              <span className={styles.stepLabel}>TWO</span>
            </div>
            <div className={styles.rightSide}>
              <h2 className={styles.cardTitle}>Узгоджуємо план лікування</h2>
              <p className={styles.cardText}>
                Ти знаєш, які процедури потрібні, у якій послідовності вони
                відбуватимуться та скільки коштуватимуть. Лікар відповідає на
                запитання й допомагає обрати рішення з урахуванням твоєї
                ситуації.
              </p>
            </div>
          </article>

          <article className={styles.card}>
            <div className={styles.leftSide} style={{ backgroundImage: 'url("/main/DSC_1032.JPG")' }}>
              <span className={styles.stepLabel}>SMILE</span>
            </div>
            <div className={styles.rightSide}>
              <h2 className={styles.cardTitle}>
                Лікуємо з турботою про результат і твій комфорт
              </h2>
              <p className={styles.cardText}>
                Наші досвідчені лікарі працюють із сучасним обладнанням та
                якісними матеріалами. Ми уважні до деталей і дбаємо, щоб ти
                почувалася спокійно не лише після лікування, а й під час кожного
                візиту.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Philosophy;