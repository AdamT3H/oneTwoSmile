import type { Metadata } from "next";
import { getLocalizedSeo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { canonical, languages } = getLocalizedSeo("/", locale);

  const content = {
    ua: {
      title: "One Two Smile — Стоматологія у Львові",
      description:
        "Сучасна стоматологія One Two Smile у Львові: лікування зубів, ортодонтія, імплантація та турбота про вашу усмішку.",
    },
    en: {
      title: "One Two Smile — Dentistry in Lviv",
      description:
        "Modern dentistry at One Two Smile in Lviv: dental treatment, orthodontics, implants and smile care.",
    },
    pl: {
      title: "One Two Smile — Stomatologia we Lwowie",
      description:
        "Nowoczesna stomatologia One Two Smile we Lwowie: leczenie zębów, ortodoncja, implanty i dbanie o uśmiech.",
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