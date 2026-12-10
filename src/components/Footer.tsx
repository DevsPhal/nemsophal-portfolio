"use client";

import { ArrowUp, ArrowUpRight, Copyright } from "lucide-react";
import { personalInfo } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-black/[0.08] bg-surface/50 dark:border-white/[0.08]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <p className="flex items-center gap-1.5">
          <Copyright size={14} strokeWidth={2} aria-hidden="true" />
          <span>
            {new Date().getFullYear()} {personalInfo.name}. {t.footer.rights}
          </span>
        </p>

        <div className="flex flex-wrap items-center gap-4">
          {personalInfo.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ))}

          <span
            className="h-3.5 w-px bg-black/10 dark:bg-white/10"
            aria-hidden="true"
          />

          <a
            href="#home"
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-opacity hover:opacity-75"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
