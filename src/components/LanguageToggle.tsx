"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { locale, toggleLocale, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.language.toggle}
      className="flex h-9 min-w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-surface px-3 font-mono text-xs font-medium text-zinc-700 transition-colors hover:bg-black/5 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
    >
      {locale === "en" ? "ខ្មែរ" : "EN"}
    </button>
  );
}
