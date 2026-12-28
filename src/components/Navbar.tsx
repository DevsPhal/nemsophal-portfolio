"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { personalInfo } from "@/data/profile";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";

const SECTION_IDS = ["home", "about", "explore"] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const progressRef = useRef<HTMLDivElement | null>(null);
  const { t } = useLanguage();

  const links = [
    { id: "home", href: "#home", label: t.nav.home },
    { id: "about", href: "#about", label: t.nav.about },
    { id: "explore", href: "#explore", label: t.nav.explore },
  ];

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const progressEl = progressRef.current;
    if (!progressEl) return;
    if (
      CSS.supports("animation-timeline", "scroll()") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.08] bg-background/80 backdrop-blur-md dark:border-white/[0.08]">
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>

      <nav
        aria-label={t.nav.primaryLabel}
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6"
      >
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground"
          onClick={() => setOpen(false)}
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-black/10 bg-surface font-mono text-xs font-bold text-foreground transition-colors group-hover:border-accent/50 dark:border-white/10"
            aria-hidden="true"
          >
            NS
          </span>
          <span>{personalInfo.name}</span>
        </a>

        <div className="hidden items-center gap-2 sm:flex">
          <ul className="flex items-center gap-1 rounded-full border border-black/[0.08] bg-surface/80 p-1 dark:border-white/[0.08]">
            {links.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-foreground text-background"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mx-1.5 h-5 w-px bg-black/10 dark:bg-white/10" aria-hidden="true" />
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            aria-label={t.nav.toggleMenu}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-surface text-foreground transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-nav-menu"
          className="border-t border-black/[0.08] bg-background/95 px-6 py-4 backdrop-blur-md sm:hidden dark:border-white/[0.08]"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-surface-subtle text-foreground"
                        : "text-muted hover:bg-surface-subtle hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.contactCta}</span>
          </a>
        </div>
      )}

      <div
        ref={progressRef}
        className="scroll-progress pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-accent"
        aria-hidden="true"
      />
    </header>
  );
}
