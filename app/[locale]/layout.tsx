import EasyWeekIntegration from "@/components/EasyWeekIntegration";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import TranslationsProvider from "@/components/TranslationsProvider";
import { Montserrat } from "next/font/google";
import initTranslations from "../i18n";
import { CookieConsentProvider } from "@/components/CookieConsent/CookieConsentProvider";
import CookieConsentBanner from "@/components/CookieConsent/CookieConsentBanner";
import ConsentGate from "@/components/CookieConsent/CookieConsentGate";
import { notFound } from "next/navigation";
import i18nConfig from "@/i18nConfig";

const HTML_LANG: Record<string, string> = {
  ua: "uk",
  en: "en",
  pl: "pl",
};

export function generateStaticParams() {
  return i18nConfig.locales.map((locale) => ({ locale }));
}

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {

  const { locale } = await params;

  if (!(i18nConfig.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  const { resources } = await initTranslations(locale, ["header", "footer", "cookieConsent"]);

  return (
    <html lang={HTML_LANG[locale] ?? locale} className={montserrat.variable}>
      <head>
        <link rel="preconnect" href="https://widget.easyweek.io" crossOrigin="" />
      </head>
      
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              "@id": "https://www.onetwosmile.org/#dentist",
              name: "One Two Smile",
              url: "https://www.onetwosmile.org",
              telephone: "+380974774749",
              image: "https://www.onetwosmile.org/logo.png",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Львів",
                addressCountry: "UA"
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                  ],
                  opens: "09:00",
                  closes: "21:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "10:00",
                  closes: "17:00",
                },
              ],
            })
          }}
        />
  
        <TranslationsProvider
          resources={resources}
          locale={locale}
          namespaces={["header", "footer", "cookieConsent"]}
        >
          <CookieConsentProvider>
            <ConsentGate />

            <Header />
            <EasyWeekIntegration />
            {children}
            <Footer />

            <CookieConsentBanner/>
          </CookieConsentProvider>
        </TranslationsProvider>
      </body>
    </html>
  );
}
