import type { Metadata } from "next";
import { getLocalizedSeo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { canonical, languages } =
    getLocalizedSeo("/ourTeam", locale);

  const content = {
    ua: {
      title: "Наші лікарі — One Two Smile",
      description:
        "Познайомтеся з лікарями та спеціалістами стоматології One Two Smile у Львові.",
    },
    en: {
      title: "Our doctors — One Two Smile",
      description:
        "Meet the doctors and specialists of One Two Smile dental clinic in Lviv.",
    },
    pl: {
      title: "Nasi lekarze — One Two Smile",
      description:
        "Poznaj lekarzy i specjalistów kliniki stomatologicznej One Two Smile we Lwowie.",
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
      images: [
        {
          url: "https://www.onetwosmile.org/main/team.png",
          width: 1200,
          height: 630,
          alt: "One Two Smile doctors",
        },
      ],
    },
  };
}