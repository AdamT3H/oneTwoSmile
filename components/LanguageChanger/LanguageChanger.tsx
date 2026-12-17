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
  <div className="relative inline-flex items-center">
    <select
      aria-label="Language"
      onChange={handleChange}
      value={currentLocale}
      disabled={isPending}
      className="appearance-none cursor-pointer rounded-md border border-gray-300 bg-transparent py-0.5 pl-2 pr-6 text-[15px] font-medium text-gray-500 transition-colors hover:border-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300 disabled:opacity-50"
    >
      {locales.map((l) => (
        <option key={l} value={l} lang={l}>
          {LABELS[l] ?? l}
        </option>
      ))}
    </select>

    <svg
      className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-gray-400"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);
}
