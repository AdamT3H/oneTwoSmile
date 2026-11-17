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
      <div className={styles.meinText}>
        <h1>{t("slogan")}</h1>
      </div>

      <div className={styles.workingDaysAndMap}>
        <div className={styles.workingDays}>
          <h1>{t("workingHoursTitle")}</h1>
          <h2>{t("monFri")}</h2>
          <h2>{t("sat")}</h2>
        </div>

        <div className={styles.infoAndMyDiv}>
          <div className={styles.info}>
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

          <div className={styles.myDiv}>
            <Image
              className={`${styles.arrowPngImageStart} ${styles.animate}`}
              src="/footer/arrow-png-image-start.png"
              width={55}
              height={30}
              alt="Get directions"
            />
            <Link
              href="https://maps.app.goo.gl/bnpUocXTCRD4bthe8"
              className={styles.mapText}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("footer:route")}
            </Link>
            <Image
              className={`${styles.arrowPngImageEnd} ${styles.animate}`}
              src="/footer/arrow-png-image-end.png"
              width={55}
              height={30}
              alt="Get directions"
            />
          </div>
        </div>
      </div>

      <div className={styles.linksAndGmail}>
        <h2>{clinicInfo.email}</h2>
        <div className={styles.links}>
          <Link href={clinicInfo.instagram} className={styles.instagram}>
            <Image
              src="/main/instagramLogo.png"
              alt="Instagram Logo"
              width={20}
              height={20}
            />
          </Link>
          <Link href={clinicInfo.youtube} className={styles.youtube}>
            <Image
              src="/main/youtube-logo.png"
              alt="Youtube Logo"
              width={20}
              height={20}
            />
          </Link>
          <Link href={clinicInfo.facebook} className={styles.facebook}>
            <Image
              src="/main/facebook-logo-108.png"
              alt="Facebook Logo"
              width={20}
              height={20}
            />
          </Link>
        </div>
        <div className={styles.legalLinks}>
          <Link href={`/${locale}/privacyPolicy`} className={styles.policyLink}>
            {t("privacyPolicy")}
          </Link>
          <button
            type="button"
            className={`${styles.policyLink} ${styles.cookieButton}`}
            onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
          >
            {t("cookieSettings")}
          </button>
        </div>
      </div>
    </div>
  );
}
