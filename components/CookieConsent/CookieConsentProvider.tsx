"use client";

import { createContext, useState, useEffect, useCallback, useMemo, useContext } from "react";

const STORAGE_KEY = "one-two-smile-cookie-consent";
const CONSENT_VERSION = 1;

export type CookiePreferences = {
    necessary: true;
    analytics: boolean;
    marketing: boolean;
}

type ConsentStatus = "loading" | "required" | "decided";

type CookieConsentContextValue = {
    status: ConsentStatus;
    preferences: CookiePreferences | null;

    acceptAll: () => void;
    rejectOptional: () => void;
    savePreferences: (preferences: CookiePreferences) => void;
    reopenSettings: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

function isValidPreferences(value: unknown): value is CookiePreferences {
    if (!value || typeof value !== "object") {
        return false;
    }

    const preferences = value as Partial<CookiePreferences>;

    return (
        preferences.necessary === true &&
        typeof preferences.analytics === "boolean" &&
        typeof preferences.marketing === "boolean"
    );
}

export function CookieConsentProvider({
    children,
    onSettingsReopen,
}: {
    children: React.ReactNode;
    onSettingsReopen?: () => void;
}) {
    const [status, setStatus] = useState<ConsentStatus>("loading");
    const [preferences, setPreferences] = useState<CookiePreferences | null>(null);

    useEffect(() => {
        const savedValue = window.localStorage.getItem(STORAGE_KEY);

        if (!savedValue) {
            setStatus("required");
            return;
        }

        try {
            const savedConsent = JSON.parse(savedValue);

            if (savedConsent.version !== CONSENT_VERSION || !isValidPreferences(savedConsent.preferences)) {
                window.localStorage.removeItem(STORAGE_KEY);
                setStatus("required");
                return;
            }

            setPreferences(savedConsent.preferences);
            setStatus("decided");
        } catch {
            window.localStorage.removeItem(STORAGE_KEY);
            setStatus("required");
        }
    }, []);

    const savePreferences = useCallback((nextPreferences: CookiePreferences) => {
        window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                version: CONSENT_VERSION,
                preferences: nextPreferences,
                savedAt: new Date().toISOString(),
            }),
        );

        setPreferences(nextPreferences);
        setStatus("decided");
    }, [])

    const acceptAll = useCallback(() => {
        savePreferences({
            necessary: true,
            analytics: true,
            marketing: true,
        });
    }, [savePreferences]);

    const rejectOptional = useCallback(() => {
        savePreferences({
            necessary: true,
            analytics: false,
            marketing: false,
        });
    }, [savePreferences]);

    const reopenSettings = useCallback(() => {
        onSettingsReopen?.();
        setStatus("required");
    }, [onSettingsReopen]);

    const value = useMemo(() => ({
        status,
        preferences,
        acceptAll,
        rejectOptional,
        savePreferences,
        reopenSettings,
    }), [
        status,
        preferences,
        acceptAll,
        rejectOptional,
        savePreferences,
        reopenSettings,
    ]);

    return(
        <CookieConsentContext.Provider value={value}>
            {children}
        </CookieConsentContext.Provider>
    );
}

export function useCookieConsent() {
    const context = useContext(CookieConsentContext);

    if (!context) {
        throw new Error(
            "useCookieConsent must be used inside CookieConsentProvider",
        );
    }

    return context;
}