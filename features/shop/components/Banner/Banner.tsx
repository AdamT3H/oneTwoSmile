import styles from "./Banner.module.css";
import Image from "next/image";
import initTranslations from "@/app/i18n";

export default async function Banner({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const { t } = await initTranslations(locale, [
    "banerOnShop",
  ]);
  
  return (
    <div className={styles.container}>
      <div className={styles.logoWrapper}>
        <Image
          src="/header/Logo.png"
          alt="Логотип клініки One Two Smile"
          width={150}
          height={150}
          priority
        />
      </div>
      <div className={styles.textWrapper}>
        <h2 className={`${styles.mainText} ${styles.desktopText}`}>
          {t('banerOnShop:text')}
        </h2>
      </div>
    </div>
  );
}
