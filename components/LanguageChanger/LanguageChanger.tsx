"use client";

import { useTransition, type ChangeEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import i18nConfig from "@/i18nConfig";

const LABELS: Record<string, string> = {
  en: "EN",
  ua: "UA",
  pl: "PL",
};

export default function LanguageChanger() {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const [isPending, startTransition] = useTransition();

  const locales = i18nConfig.locales as readonly string[];
  const segments = pathname.split("/");
  const hasLocalePrefix = locales.includes(segments[1]);
  const currentLocale = hasLocalePrefix ? segments[1] : i18nConfig.defaultLocale;

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.currentTarget.value;
    if ( !i18nConfig.locales.includes(nextLocale) || nextLocale === currentLocale) return;

    const routeSegments = hasLocalePrefix ? segments.slice(2) : segments.slice(1);
    const suffix = routeSegments.length ? `/${routeSegments.join("/")}` : "";
    const targetUrl = `/${nextLocale}${suffix}${window.location.search}${window.location.hash}`;

    startTransition(() => router.push(targetUrl));
  };

  return (
    <div className="flex items-center gap-2">
      <select
        aria-label="Language"
        onChange={handleChange}
        value={currentLocale}
        disabled={isPending}
        className="px-1.5 py-0.5 text-[15px] font-medium text-gray-400 border border-gray-300 bg-transparent rounded focus:outline-none focus:ring-1 focus:ring-gray-300"
      >
        {locales.map((l) => (
          <option key={l} value={l} lang={l}>
            {LABELS[l] ?? l}
          </option>
        ))}
      </select>
    </div>
  );
}
