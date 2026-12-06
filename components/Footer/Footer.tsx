"use client";

import styles from "./Footer.module.css";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import clinicInfo from "@/data/clinicInfo";
import { usePathname } from "next/navigation";
import i18nConfig from "@/i18nConfig";

export default function Footer() {
  const { t } = useTranslation("footer");
  const pathname = usePathname();
  const pathLocale = pathname.split("/")[1];

  const locale = i18nConfig.locales.includes(pathLocale)
    ? pathLocale
    : i18nConfig.defaultLocale;

  return (
    <div className={styles.container}>
      <div className={styles.sloganSection}>
        <p className={styles.slogan}>{t("slogan")}</p>
      </div>

      <div className={styles.footerMainSection}>
        <div className={styles.workingHours}>
          <p className={styles.workingHoursTitle}>{t("workingHoursTitle")}</p>
          <h2>{t("monFri")}</h2>
          <h2>{t("sat")}</h2>
          <h2>{t("sun")}</h2>
        </div>

        <div className={styles.footerContactSection}>
          <span className={styles.messengerTitle}>Звязок із нами</span>

          <div className={styles.messengerLinks}>
            <a
              href={clinicInfo.telegram}
              className={styles.telegramLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
            >
              <Image src="/footer/telegramLogo.png" alt="Telegram" width={20} height={20} />
            </a>

            <a 
              href={clinicInfo.viber} 
              className={styles.viberLink} 
              aria-label="Viber"
            >
              <Image src="/footer/viberLogo.png" alt="Viber" width={20} height={20} />
            </a>

            <a
              href={clinicInfo.whatsapp}
              className={styles.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <Image src="/footer/whatsappLogo.png" alt="WhatsApp" width={20} height={20} />
            </a>

          </div>

          <h2>{clinicInfo.email}</h2>

          <span className={styles.socialLinksTitle}>Наші соціальні мережі</span>

          <div className={styles.socialLinks}>
            <Link href={clinicInfo.instagram} className={styles.instagramLink}>
              <Image
                src="/footer/instagramLogo.png"
                alt="Instagram Logo"
                width={20}
                height={20}
              />
            </Link>
            <Link href={clinicInfo.youtube} className={styles.youtubeLink}>
              <Image
                src="/footer/youtube-logo.png"
                alt="Youtube Logo"
                width={20}
                height={20}
              />
            </Link>
            <Link href={clinicInfo.facebook} className={styles.facebookLink}>
              <Image
                src="/footer/facebook-logo-108.png"
                alt="Facebook Logo"
                width={20}
                height={20}
              />
            </Link>
          </div>
        </div>

        <div className={styles.contactSection}>
          <div className={styles.contactInfo}>
            <div className={styles.phoneRow}>
              <Image
                src="/header/Phone.png"
                alt="Header Background"
                width={13}
                height={0}
                objectFit="cover"
              />
              <div>{clinicInfo.phone}</div>
            </div>
            <div className={styles.address}>
              {t("address")}
            </div>
          </div>

          <div className={styles.directionsLink}>
            <Image
              className={`${styles.directionsArrowStart} ${styles.animate}`}
              src="/footer/arrow-png-image-start.png"
              width={55}
              height={30}
              alt="Get directions"
            />
            <Link
              href="https://maps.app.goo.gl/bnpUocXTCRD4bthe8"
              className={styles.directionsText}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("footer:route")}
            </Link>
            <Image
              className={`${styles.directionsArrowEnd} ${styles.animate}`}
              src="/footer/arrow-png-image-end.png"
              width={55}
              height={30}
              alt="Get directions"
            />
          </div>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <div className={styles.legalLinks}>
          <Link href={`/${locale}/privacyPolicy`} className={styles.legalLink}>
            {t("privacyPolicy")}
          </Link>
          <button
            type="button"
            className={`${styles.legalLink} ${styles.cookieSettingsButton}`}
            onClick={() =>
              window.dispatchEvent(new Event("open-cookie-settings"))
            }
          >
            {t("cookieSettings")}
          </button>
        </div>
        <p className={styles.license}>{t("license")}</p>
      </div>
    </div>
  );
}
