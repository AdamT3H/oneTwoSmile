export const SITE_URL = "https://www.onetwosmile.org";

const locales = ["ua", "en", "pl"] as const;

const hreflangByLocale = {
  ua: "uk",
  en: "en",
  pl: "pl",
} as const;

export function getLocalizedSeo(path: string, locale: string) {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  const localizedUrls = Object.fromEntries(
    locales.map((currentLocale) => [
      hreflangByLocale[currentLocale],
      `${SITE_URL}/${currentLocale}${cleanPath}`,
    ]),
  );

  return {
    canonical: `${SITE_URL}/${locale}${cleanPath}`,
    languages: {
      ...localizedUrls,
      "x-default": `${SITE_URL}/ua${cleanPath}`,
    },
  };
}