"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Eye,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { decodeContact, getEducation, getPersonalInfo } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { useInView } from "@/hooks/useInView";

export default function AboutSection() {
  const { locale, t } = useLanguage();
  const personalInfo = getPersonalInfo(locale);
  const education = getEducation(locale);
  const [emailRevealed, setEmailRevealed] = useState(false);
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const { ref: educationRef, inView: educationInView } =
    useInView<HTMLDivElement>(0.2);

  async function handleCopy(field: "email" | "phone", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts.
    }
  }

  return (
    <section
      id="about"
      className="border-b border-black/[0.06] py-20 sm:py-24 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="scroll-reveal max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            {t.about.eyebrow}
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.about.heading}
          </h2>
          <p className="mt-2 text-pretty text-base text-muted">
            {t.about.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="scroll-reveal flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-surface p-6 sm:p-8 lg:col-span-6 dark:border-white/[0.08]">
            <div>
              <p className="max-w-[60ch] text-pretty text-base leading-7 text-muted">
                {personalInfo.bio}
              </p>

              <div className="mt-8 border-t border-black/[0.06] pt-6 dark:border-white/[0.06]">
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted">
                  {t.about.contactHeading}
                </h3>

                <dl className="mt-4 space-y-3.5 text-sm">
                  <div className="flex items-center justify-between gap-4 rounded-xl bg-surface-subtle/70 px-3.5 py-2.5">
                    <dt className="flex items-center gap-2 font-medium text-muted">
                      <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>{t.about.location}</span>
                    </dt>
                    <dd className="text-right font-medium text-foreground">
                      {personalInfo.location}
                    </dd>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-subtle/70 px-3.5 py-2.5">
                    <dt className="flex items-center gap-2 font-medium text-muted">
                      <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>{t.about.email}</span>
                    </dt>
                    <dd className="flex items-center gap-2">
                      {emailRevealed ? (
                        <>
                          <a
                            href={`mailto:${decodeContact(personalInfo.emailEncoded)}`}
                            className="font-mono text-xs font-medium text-foreground underline-offset-4 hover:underline sm:text-sm"
                          >
                            {decodeContact(personalInfo.emailEncoded)}
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                "email",
                                decodeContact(personalInfo.emailEncoded)
                              )
                            }
                            aria-label={`${t.about.copy} ${t.about.email}`}
                            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-black/10 bg-surface px-2 text-xs font-medium text-muted transition-colors hover:text-foreground dark:border-white/10"
                          >
                            {copiedField === "email" ? (
                              <>
                                <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                                <span>{t.about.copied}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" aria-hidden="true" />
                                <span>{t.about.copy}</span>
                              </>
                            )}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEmailRevealed(true)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-black/10 bg-surface px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                        >
                          <Eye className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                          <span>{t.about.reveal}</span>
                        </button>
                      )}
                    </dd>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-subtle/70 px-3.5 py-2.5">
                    <dt className="flex items-center gap-2 font-medium text-muted">
                      <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>{t.about.phone}</span>
                    </dt>
                    <dd className="flex items-center gap-2">
                      {phoneRevealed ? (
                        <>
                          <a
                            href={`tel:${decodeContact(personalInfo.phoneEncoded).replace(/\s+/g, "")}`}
                            className="font-mono text-xs font-medium text-foreground underline-offset-4 hover:underline sm:text-sm"
                          >
                            {decodeContact(personalInfo.phoneEncoded)}
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                "phone",
                                decodeContact(personalInfo.phoneEncoded)
                              )
                            }
                            aria-label={`${t.about.copy} ${t.about.phone}`}
                            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-black/10 bg-surface px-2 text-xs font-medium text-muted transition-colors hover:text-foreground dark:border-white/10"
                          >
                            {copiedField === "phone" ? (
                              <>
                                <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                                <span>{t.about.copied}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" aria-hidden="true" />
                                <span>{t.about.copy}</span>
                              </>
                            )}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPhoneRevealed(true)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-black/10 bg-surface px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                        >
                          <Eye className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                          <span>{t.about.reveal}</span>
                        </button>
                      )}
                    </dd>
                  </div>
                </dl>

                <span className="sr-only" aria-live="polite">
                  {copiedField ? t.about.copied : ""}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
              {personalInfo.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-surface-subtle/60 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 dark:border-white/10"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div
            ref={educationRef}
            className="scroll-reveal rounded-2xl border border-black/[0.08] bg-surface p-6 sm:p-8 lg:col-span-6 dark:border-white/[0.08]"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-subtle text-accent">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {t.about.education}
              </h3>
            </div>

            <ol className="mt-8 space-y-7 border-l border-black/10 pl-6 dark:border-white/10">
              {education.map((item, index) => (
                <li
                  key={item.school}
                  data-visible={educationInView}
                  style={{ animationDelay: `${index * 110}ms` }}
                  className="focus-reveal relative"
                >
                  <span
                    className={`absolute -left-[29px] top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full ring-4 ring-surface ${
                      index === 0 ? "bg-accent" : "bg-zinc-400 dark:bg-zinc-600"
                    }`}
                    aria-hidden="true"
                  >
                    {index === 0 && (
                      <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-accent" />
                    )}
                  </span>
                  <span className="inline-block rounded-full border border-black/[0.08] bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted dark:border-white/[0.08]">
                    {item.period}
                  </span>
                  <h4 className="mt-2 text-base font-semibold text-foreground">
                    {item.degree}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {item.school}
                  </p>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
