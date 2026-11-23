import type { Metadata } from "next";
import { getLocalizedSeo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { canonical, languages } =
    getLocalizedSeo("/shop", locale);

  const content = {
    ua: {
      title: "Косметичні засоби та догляд — Магазин One Two Smile",
      description:
        "Купуйте косметичні засоби та засоби догляду One Two Smile з доставкою по Україні.",
    },
    en: {
      title: "Cosmetics and skincare — One Two Smile Shop",
      description:
        "Shop cosmetics and skincare products from One Two Smile with delivery across Ukraine.",
    },
    pl: {
      title: "Kosmetyki i pielęgnacja — Sklep One Two Smile",
      description:
        "Kup kosmetyki i produkty do pielęgnacji One Two Smile z dostawą na terenie Ukrainy.",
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