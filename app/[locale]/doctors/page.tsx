import initTranslations from "../../i18n";
import TranslationsProvider from "@/components/TranslationsProvider.js";
import AboutTeam from "@/features/doctors/components/AboutTeam/AboutTeam";
import AboutTeamForm from "@/features/doctors/components/AboutTeamForm/AboutTeamForm";
import AboutTeamGrid from "@/features/doctors/components/AboutTeamGrid/AboutTeamGrid";
import { getTeam } from "@/features/doctors/services/getTeam";

export { generateMetadata } from "./metadata";

export default async function OurTeam({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const team = await getTeam(locale);

  const { resources } = await initTranslations(locale, ["aboutTeamGrid", "aboutTeamForm"]);

  return (
    <div className="w-full">
      <AboutTeam locale={locale}/>
      <TranslationsProvider
        resources={resources}
        locale={locale}
        namespaces={["aboutTeamGrid", "aboutTeamForm"]}
      >
        <AboutTeamGrid team={team} locale={locale} />
        <AboutTeamForm/>
      </TranslationsProvider>
    </div>
  );
}
