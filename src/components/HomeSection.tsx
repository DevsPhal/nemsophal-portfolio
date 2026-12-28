"use client";

import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers,
  Mail,
  MapPin,
  Server,
} from "lucide-react";
import { getPersonalInfo } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

const FOCUS_ICONS = [Code2, Layers, Server] as const;

export default function HomeSection() {
  const { locale, t } = useLanguage();
  const personalInfo = getPersonalInfo(locale);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-black/[0.06] dark:border-white/[0.06]"
    >
      <div
        className="hero-grid-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-5xl flex-col justify-center gap-12 px-6 py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
            <div className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-surface px-3.5 py-1.5 text-xs font-medium text-muted shadow-xs dark:border-white/[0.08]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-accent" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{t.home.status}</span>
            </div>

            <p className="hero-enter mt-6 font-mono text-sm text-muted [animation-delay:60ms]">
              {t.home.greeting}
            </p>

            <h1 className="hero-enter mt-2 text-balance font-sans text-[clamp(2.35rem,1.4rem+3.2vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-foreground [animation-delay:110ms]">
              {personalInfo.name}
            </h1>

            <p className="hero-enter mt-3 text-lg font-medium text-zinc-700 sm:text-xl dark:text-zinc-200 [animation-delay:160ms]">
              {personalInfo.role}
            </p>

            <p className="hero-enter mt-4 max-w-lg text-pretty text-base leading-7 text-muted [animation-delay:210ms]">
              {personalInfo.tagline}
            </p>

            <div className="hero-enter mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start [animation-delay:260ms]">
              <a
                href="#explore"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                <span>{t.home.exploreCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#about"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-black/10 bg-surface px-6 text-sm font-medium text-foreground transition-colors hover:border-black/20 hover:bg-surface-subtle dark:border-white/10 dark:hover:border-white/20"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{t.home.contactCta}</span>
              </a>
            </div>

            <div className="hero-enter mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start [animation-delay:310ms]">
              {personalInfo.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/40 hover:text-foreground dark:border-white/[0.08]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="hero-enter order-1 flex flex-col items-center lg:order-2 [animation-delay:120ms]">
            <div className="relative rounded-3xl border border-black/[0.08] bg-surface p-2.5 shadow-sm transition-colors hover:border-accent/30 dark:border-white/[0.08]">
              <div className="aspect-square w-52 overflow-hidden rounded-2xl bg-surface-subtle sm:w-64 lg:w-72">
                <Image
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  width={288}
                  height={288}
                  priority
                  className="h-full w-full object-cover object-[center_12%]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-center gap-1.5 px-2 pb-1 text-xs font-medium text-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>
        </div>

        <ul className="grid gap-3 border-t border-black/[0.06] pt-8 sm:grid-cols-3 dark:border-white/[0.06]">
          {t.home.focusItems.map((item, index) => {
            const Icon = FOCUS_ICONS[index];
            return (
              <li
                key={item.label}
                className="hero-enter flex items-start gap-3 rounded-2xl border border-black/[0.07] bg-surface/80 p-4 transition-colors hover:border-accent/35 dark:border-white/[0.07]"
                style={{ animationDelay: `${350 + index * 70}ms` }}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{item.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
