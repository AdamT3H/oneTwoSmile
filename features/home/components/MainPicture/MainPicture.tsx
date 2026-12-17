import Image from "next/image";
import styles from "./MainPicture.module.css";
import initTranslations from "@/app/i18n";
import HeroSlider from "../HeroSlider/HeroSlider";

export default async function MainPicture(params: { locale: string }) {
  const { t } = await initTranslations(params.locale, ["home"]);

  const mainSlide = (
    <div className={styles.slideMain}>
      <div className={styles.overlay}>
        <div className={styles.containerCenter}>
          <Image
            className={styles.logoPic}
            src="/header/LogoW.png"
            width={170}
            height={170}
            alt="Логотип клініки One Two Smile"
          />
          <div className={styles.slogan}>
            {t("slogan")
              .split("\n")
              .map((line: string, i: number) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
          </div>
        </div>

        <div className={styles.containerEndButton}>
          <div className={styles.containerEnd}>
            {t("approach360")}
          </div>
          <button className={`${styles.bookBtn} OnlineBookingBtn`}>
            {t("onlineBooking")}
          </button>
        </div>
      </div>
    </div>
  );

  const extraSlides: React.ReactNode[] = [
    // <div className={`${styles.slide} ${styles.slideDemo}`} key="demo-1">
    //   <div className={styles.overlay}>
    //     <div className={styles.slideContent}>
    //       <h2 className={styles.slideTitle}>Другий слайд</h2>
    //       <p className={styles.slideText}>
    //         Тут може бути акція, новина або інша послуга клініки
    //       </p>
    //       <button className="OnlineBookingBtn" id={styles.OnlineBookingBtn3}>
    //         {t("onlineBooking")}
    //       </button>
    //     </div>
    //   </div>
    // </div>,
  ];

  return (
    <div className={styles.container}>
      <HeroSlider slides={[mainSlide, ...extraSlides]} />
    </div>
 
  );
}
