import type { Metadata } from "next";
import { getLocalizedSeo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { canonical, languages } =
    getLocalizedSeo("/service", locale);

  const content = {
    ua: {
      title: "Послуги стоматології у Львові — One Two Smile",
      description:
        "Стоматологічні послуги One Two Smile у Львові: лікування зубів, імплантація, ортодонтія та естетична стоматологія.",
    },
    en: {
      title: "Dental services in Lviv — One Two Smile",
      description:
        "Dental services at One Two Smile in Lviv: dental treatment, implants, orthodontics and aesthetic dentistry.",
    },
    pl: {
      title: "Usługi stomatologiczne we Lwowie — One Two Smile",
      description:
        "Usługi stomatologiczne One Two Smile we Lwowie: leczenie zębów, implanty, ortodoncja i stomatologia estetyczna.",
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