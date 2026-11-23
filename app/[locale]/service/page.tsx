import AllService from "@/features/service/components/AllServices/AllServices";
import initTranslations from "../../i18n";
import TranslationsProvider from "@/components/TranslationsProvider.js";
import getServices from "@/features/service/services/getServices";
import getCategories from "@/features/service/services/getCategories";

export { generateMetadata } from "./metadata";

export default async function Service({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  const { category } = await searchParams;

  const selectedCategory = category ? Number(category) : null;

  const [{categories}, {services}] = await Promise.all([
    getCategories(),
    getServices(Number.isNaN(selectedCategory) ? null : selectedCategory)
  ])

  const { resources } = await initTranslations(locale, ["service"]);

  return (
    <div className="w-full">
      <TranslationsProvider
        resources={resources}
        locale={locale}
        namespaces={["service"]}
      >
        <AllService
          services={services}
          categories={categories}
        />
      </TranslationsProvider>
    </div>
  );
}
