import type { Metadata } from "next";
import { getLocalizedSeo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { canonical, languages } =
    getLocalizedSeo("/policy", locale);

  const content = {
    ua: {
      title: "Політика конфіденційності — One Two Smile",
      description:
        "Дізнайтеся, як One Two Smile збирає, використовує, зберігає та захищає персональні дані.",
    },
    en: {
      title: "Privacy Policy — One Two Smile",
      description:
        "Learn how One Two Smile collects, uses, stores and protects personal data.",
    },
    pl: {
      title: "Polityka prywatności — One Two Smile",
      description:
        "Dowiedz się, w jaki sposób One Two Smile gromadzi, wykorzystuje, przechowuje i chroni dane osobowe.",
    },
  } as const;

  const page =
    content[locale as keyof typeof content] ?? content.ua;

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
      siteName: "One Two Smile",
      type: "website",
      locale:
        locale === "ua"
          ? "uk_UA"
          : locale === "pl"
            ? "pl_PL"
            : "en_US",
    },
  };
}