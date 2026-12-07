import Image from "next/image";
import styles from "./MainPicture.module.css";
import initTranslations from "@/app/i18n";
import HeroSlider from "../HeroSlider/HeroSlider";

export default async function MainPicture(params: { locale: string }) {
  const { t } = await initTranslations(params.locale, ["home"]);
  const isEnglish = params.locale === "en";

  const mainSlide = (
    <div className={styles.slideMain}>
      <div className={styles.overlay}>
        <div
          className={`${styles.containerCenter} ${
            isEnglish ? styles.containerCenterENG : ""
          }`}
        >
          <Image
            className={`${styles.logoPic} ${isEnglish ? styles.logoPicEN : ""}`}
            src="/header/LogoW.png"
            width={170}
            height={170}
            alt="Logo"
          />
          <div className={isEnglish ? styles.sloganEN : styles.slogan}>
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

        <div
          className={`${styles.containerEndButton} ${
            isEnglish ? styles.containerEndButtonENG : ""
          }`}
        >
          <div
            className={`${styles.containerEnd} ${
              isEnglish ? styles.containerEndENG : ""
            }`}
          >
            {t("approach360")}
          </div>
          <button id={styles.OnlineBookingBtnId} className="OnlineBookingBtn">
            {t("onlineBooking")}
          </button>
        </div>

        <button id={styles.OnlineBookingBtnId2} className="OnlineBookingBtn">
          {t("onlineBooking")}
        </button>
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
    <div
      className={`${styles.container} ${isEnglish ? styles.containerEN : ""}`}
    >
      <HeroSlider slides={[mainSlide, ...extraSlides]} />
    </div>
 
  );
}
