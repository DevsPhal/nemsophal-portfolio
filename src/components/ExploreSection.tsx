"use client";

import { useState } from "react";
import { Award, Code2, Database, Layers, Server, Trophy, Wrench } from "lucide-react";
import { getAchievements, getCertificates, skills } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { useInView } from "@/hooks/useInView";

type SkillCategoryKey = keyof typeof skills;
type FilterKey = "all" | SkillCategoryKey;

export default function ExploreSection() {
  const { locale, t } = useLanguage();
  const achievements = getAchievements(locale);
  const certificates = getCertificates(locale);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const { ref: skillsRef, inView: skillsInView } = useInView<HTMLDivElement>(0.1);
  const { ref: achievementsRef, inView: achievementsInView } =
    useInView<HTMLDivElement>(0.15);
  const { ref: certificatesRef, inView: certificatesInView } =
    useInView<HTMLDivElement>(0.15);

  const skillCategories: {
    key: SkillCategoryKey;
    label: string;
    icon: typeof Code2;
    items: { name: string; level: number }[];
  }[] = [
    {
      key: "frontend",
      label: t.explore.frontend,
      icon: Code2,
      items: skills.frontend,
    },
    {
      key: "backend",
      label: t.explore.backend,
      icon: Server,
      items: skills.backend,
    },
    {
      key: "architecture",
      label: t.explore.architecture,
      icon: Layers,
      items: skills.architecture,
    },
    {
      key: "databases",
      label: t.explore.databases,
      icon: Database,
      items: skills.databases,
    },
    {
      key: "tools",
      label: t.explore.tools,
      icon: Wrench,
      items: skills.tools,
    },
  ];

  const visibleCategories =
    activeFilter === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.key === activeFilter);

  return (
    <section id="explore" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="scroll-reveal max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            {t.explore.eyebrow}
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.explore.heading}
          </h2>
          <p className="mt-2 text-pretty text-base text-muted">
            {t.explore.subtitle}
          </p>
        </div>

        <div ref={skillsRef} className="mt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              {t.explore.skills}
            </h3>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={activeFilter === "all"}
                onClick={() => setActiveFilter("all")}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeFilter === "all"
                    ? "bg-foreground text-background"
                    : "border border-black/[0.08] bg-surface text-muted hover:text-foreground dark:border-white/[0.08]"
                }`}
              >
                {t.explore.allCategories}
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  aria-pressed={activeFilter === cat.key}
                  onClick={() => setActiveFilter(cat.key)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeFilter === cat.key
                      ? "bg-foreground text-background"
                      : "border border-black/[0.08] bg-surface text-muted hover:text-foreground dark:border-white/[0.08]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`mt-6 grid gap-5 ${
              visibleCategories.length === 1
                ? "grid-cols-1"
                : "sm:grid-cols-2 lg:grid-cols-6"
            }`}
          >
            {visibleCategories.map((category, index) => {
              const Icon = category.icon;
              const bentoSpan =
                visibleCategories.length === 1
                  ? ""
                  : index < 3
                    ? "lg:col-span-2"
                    : index === visibleCategories.length - 1
                      ? "sm:col-span-2 lg:col-span-3"
                      : "lg:col-span-3";
              return (
                <div
                  key={`${activeFilter}-${category.key}`}
                  data-visible={skillsInView}
                  style={{ animationDelay: `${index * 60}ms` }}
                  className={`focus-reveal rounded-2xl border border-black/[0.08] bg-surface p-6 transition-colors hover:border-accent/35 dark:border-white/[0.08] ${bentoSpan}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-subtle text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h4 className="font-semibold text-foreground">
                        {category.label}
                      </h4>
                    </div>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {category.items.length}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-4">
                    {category.items.map((skill, skillIndex) => (
                      <li key={skill.name}>
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-foreground">
                            {skill.name}
                          </span>
                          <span className="font-mono text-xs text-muted tabular-nums">
                            {skill.level}%
                          </span>
                        </div>
                        <div
                          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle"
                          aria-hidden="true"
                        >
                          <div className="h-full" style={{ width: `${skill.level}%` }}>
                            <div
                              data-visible={skillsInView}
                              style={{
                                transitionDelay: `${index * 50 + skillIndex * 45}ms`,
                              }}
                              className="skill-meter-fill h-full w-full rounded-full bg-foreground"
                            />
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div ref={achievementsRef} className="mt-16">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-subtle text-accent">
              <Trophy className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              {t.explore.achievements}
            </h3>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {achievements.map((item, index) => (
              <article
                key={item.title}
                data-visible={achievementsInView}
                style={{ animationDelay: `${index * 95}ms` }}
                className="focus-reveal flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-surface p-6 transition-[border-color,transform] duration-200 hover:border-accent/40 motion-safe:hover:-translate-y-0.5 dark:border-white/[0.08]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted dark:border-white/[0.08]">
                      {item.year}
                    </span>
                    <span
                      className="font-mono text-xs font-medium text-accent/80 tabular-nums"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <h4 className="mt-3 text-base font-semibold leading-snug text-foreground">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div ref={certificatesRef} className="mt-16">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-subtle text-accent">
              <Award className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              {t.explore.certificates}
            </h3>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {certificates.map((cert, index) => (
              <article
                key={cert.title}
                data-visible={certificatesInView}
                style={{ animationDelay: `${index * 95}ms` }}
                className="focus-reveal flex items-start justify-between gap-4 rounded-2xl border border-black/[0.08] bg-surface p-6 transition-[border-color,transform] duration-200 hover:border-accent/40 motion-safe:hover:-translate-y-0.5 dark:border-white/[0.08]"
              >
                <div>
                  <h4 className="text-base font-semibold leading-snug text-foreground">
                    {cert.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-muted">{cert.issuer}</p>
                </div>
                <span className="shrink-0 rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted dark:border-white/[0.08]">
                  {cert.year}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
