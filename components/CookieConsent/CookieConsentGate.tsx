"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { useCookieConsent } from "./CookieConsentProvider";

export default function ConsentGate() {
    const {status, preferences} = useCookieConsent();

    const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

    if (status !== "decided" || !gtmId || (!preferences?.analytics && !preferences?.marketing)) {
        return null;
    }

    return <GoogleTagManager gtmId={gtmId} />
}