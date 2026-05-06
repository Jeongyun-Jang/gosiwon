"use client"

import { useTranslation } from "react-i18next"
import { Building2, Globe, ShieldCheck, Check, Sparkles, Phone, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { useLocalizedHref } from "@/lib/use-locale"

export function AboutContent() {
  const { t } = useTranslation()
  const href = useLocalizedHref()

  return (
    <div>
      {/* Page hero */}
      <section className="bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-3xl fade-in-up">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium tracking-wide mb-6">
              <Sparkles className="h-3.5 w-3.5 text-accent-bright" />
              About Elivingtel
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold tracking-tight leading-[1.1] mb-5 text-balance">
              {t("about.title")}
            </h1>
            <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-2xl">
              {t("page_about.hero_subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Environment */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <Reveal variant="left" className="md:col-span-4">
                <span className="eyebrow mb-4">01 — Environment</span>
                <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mt-4 mb-4 leading-tight">
                  {t("about.environment.title")}
                </h2>
                <p className="text-neutral-500 leading-relaxed">
                  {t("about.environment.description")}
                </p>
              </Reveal>
              <div className="md:col-span-8 space-y-5">
                <Reveal variant="up" delay={120} className="rounded-2xl border border-neutral-200/80 bg-white p-6 md:p-7 shadow-soft hover-lift">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <h3 className="font-bold text-neutral-900 text-lg">
                      {t("about.environment.public.title")}
                    </h3>
                  </div>
                  <p className="text-neutral-600 leading-relaxed">
                    {t("about.environment.public.body")}
                  </p>
                </Reveal>
                <Reveal variant="up" delay={200} className="rounded-2xl border border-neutral-200/80 bg-white p-6 md:p-7 shadow-soft hover-lift">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <h3 className="font-bold text-neutral-900 text-lg">
                      {t("about.environment.life.title")}
                    </h3>
                  </div>
                  <p className="text-neutral-600 leading-relaxed">
                    {t("about.environment.life.body")}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global */}
      <section className="section surface">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <Reveal variant="left" className="md:col-span-4">
                <span className="eyebrow mb-4">02 — Global</span>
                <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mt-4 mb-4 leading-tight">
                  {t("about.global.title")}
                </h2>
              </Reveal>
              <Reveal variant="right" delay={120} className="md:col-span-8">
                <div className="rounded-2xl bg-white border border-neutral-200/80 p-7 md:p-8 shadow-soft hover-lift">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-white">
                      <Globe className="h-5 w-5" />
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="chip-accent">English</span>
                      <span className="chip-accent">中文</span>
                      <span className="chip-accent">日本語</span>
                    </div>
                  </div>
                  <p className="text-neutral-600 leading-relaxed text-base">
                    {t("about.global.body")}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <Reveal variant="left" className="md:col-span-4">
                <span className="eyebrow mb-4">03 — Safety</span>
                <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mt-4 mb-4 leading-tight">
                  {t("about.security.title")}
                </h2>
                <p className="text-neutral-500 leading-relaxed">
                  {t("about.security.description")}
                </p>
              </Reveal>
              <Reveal variant="right" delay={120} className="md:col-span-8">
                <div className="rounded-2xl bg-slate-900 text-white p-7 md:p-9 relative overflow-hidden">
                  <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
                  <div className="relative">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-accent-bright mb-5">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <ul className="space-y-4">
                      {[0, 1, 2, 3].map((i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white mt-0.5 shrink-0">
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                          <span className="text-white/85 leading-relaxed text-sm md:text-base">
                            {t(`about.security.items.${i}`)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-tight bg-white border-t border-neutral-100">
        <div className="container">
          <Reveal variant="up" className="rounded-3xl bg-gradient-to-br from-neutral-100 to-neutral-50 p-8 md:p-14 text-center max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-3 text-balance">
              {t("page_about.cta_title")}
            </h3>
            <p className="text-neutral-500 mb-7">{t("page_about.cta_description")}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:01032044961">
                <Button variant="cta" size="lg">
                  <Phone className="h-4 w-4" />
                  010-3204-4961
                </Button>
              </a>
              <Link href={href("/contact")}>
                <Button variant="outline" size="lg" className="group">
                  {t("page_about.cta_contact_link")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
