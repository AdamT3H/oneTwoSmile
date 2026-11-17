"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "./CookieConsentBanner.module.css";
import {
  CookiePreferences,
  useCookieConsent,
} from "./CookieConsentProvider";

export default function CookieConsentBanner() {
    const { t } = useTranslation("cookieConsent");

    const {status, preferences, acceptAll, rejectOptional, savePreferences, reopenSettings} = useCookieConsent();

    const [settingsOpen, setSettingsOpen] = useState(false);
    const [analytics, setAnalytics] = useState(false);
    const [marketing, setMarketing] = useState(false);

    useEffect(() => {
        if(preferences) {
            setAnalytics(preferences.analytics);
            setMarketing(preferences.marketing);
        }
    }, [preferences]);

    useEffect(() => {
        const openSettings = () => {
            reopenSettings();
            setSettingsOpen(true);
        }

        window.addEventListener("open-cookie-settings", openSettings);
        return () => window.removeEventListener("open-cookie-settings", openSettings);
    }, [reopenSettings])

    if (status === "loading") {
        return null;
    }

    const isVisible = status === "required" || settingsOpen;

    if (!isVisible) {
        return null;
    }

    const saveCustomPreferences = () => {
        const nextPreferences: CookiePreferences = {
          necessary: true,
          analytics,
          marketing,
        };
    
        savePreferences(nextPreferences);
        setSettingsOpen(false);
    };

    return (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-consent-title"
          className={styles.overlay}
        >
            <section className={styles.banner}>
                <h2 id="cookie-consent-title" className={styles.title}>
                {t("title")}
                </h2>
    
                <p className={styles.description}>
                {t("description")}
                </p>
    
                {settingsOpen && (
                    <div className={styles.options}>
                        <label className={styles.option}>
                            <input
                                type="checkbox"
                                checked
                                disabled
                                className={styles.checkbox}
                            />
                            <span className={styles.optionText}>
                                <span className={styles.optionTitle}>{t("necessaryTitle")}</span>
                                <span className={styles.optionDescription}>{t("necessaryDescription")}</span>
                            </span>
                        </label>
        
                        <label className={styles.option}>
                            <input
                                type="checkbox"
                                checked={analytics}
                                onChange={(event) => setAnalytics(event.target.checked)}
                                className={styles.checkbox}
                            />
                            <span className={styles.optionText}>
                                <span className={styles.optionTitle}>{t("analyticsTitle")}</span>
                                <span className={styles.optionDescription}>{t("analyticsDescription")}</span>
                            </span>
                        </label>
        
                        <label className={styles.option}>
                            <input
                                type="checkbox"
                                checked={marketing}
                                onChange={(event) => setMarketing(event.target.checked)}
                                className={styles.checkbox}
                            />
                            <span className={styles.optionText}>
                                <span className={styles.optionTitle}>{t("marketingTitle")}</span>
                                <span className={styles.optionDescription}>{t("marketingDescription")}</span>
                            </span>
                        </label>
                    </div>
                )}
    
                <div className={styles.actions}>
                    {!settingsOpen && (
                        <>
                            <button
                                type="button"
                                onClick={acceptAll}
                                className={styles.buttonPrimary}
                            >
                                {t("acceptAll")}
                            </button>
                
                            <button
                                type="button"
                                onClick={rejectOptional}
                                className={styles.buttonSecondary}
                            >
                                {t("rejectOptional")}
                            </button>
                        </>
                    )}
    
                    {settingsOpen ? (
                        <button
                            type="button"
                            onClick={saveCustomPreferences}
                            className={styles.buttonPrimary}
                        >
                            {t("saveSettings")}
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setSettingsOpen(true)}
                            className={styles.buttonSecondary}
                        >
                            {t("settings")}
                        </button>
                    )}
    
              {settingsOpen && (
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className={styles.buttonSecondary}
                >
                  {t("close")}
                </button>
              )}
            </div>
          </section>
        </div>
    );
}