"use client"

import { ArrowLeft, ArrowDown } from "lucide-react"
import type { HomeSection } from "@/lib/pi-hub-data"
import { useI18n } from "@/components/i18n/language-provider"

type SectionDetailProps = {
  section: HomeSection
  nextSection: HomeSection | null
  onBack: () => void
  onNext: () => void
}

/** Detail page for one home section: back arrow, gold title/icon, glass content cards, next button. */
export function SectionDetail({ section, nextSection, onBack, onNext }: SectionDetailProps) {
  const { t } = useI18n()
  const Icon = section.icon
  const blockNumbers = Array.from({ length: section.blockCount }, (_, i) => i + 1)

  return (
    <div key={section.id} className="space-y-5 pb-6 px-0.5">
      <header className="flex items-center gap-3 pt-1 animate-fade-in-up">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("common.back")}
          className="flex items-center justify-center w-10 h-10 rounded-xl glass-dark text-[#FFD700] active:scale-95 transition-transform shrink-0"
        >
          <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
        </button>
        <span className="flex items-center justify-center w-11 h-11 rounded-xl gradient-primary shrink-0 glow-shadow">
          <Icon className="w-5 h-5 text-[#FFD700]" strokeWidth={2} />
        </span>
        <h1 className="flex-1 min-w-0 text-lg font-bold text-[#FFD54F] on-dark-text leading-snug font-heading text-balance">
          {t(`sec.${section.id}.title`)}
        </h1>
      </header>

      <div className="flex flex-col gap-3">
        {blockNumbers.map((n, index) => (
          <article
            key={n}
            className="p-4 rounded-2xl glass-effect border border-white/50 smooth-shadow animate-fade-in-up"
            style={{ animationDelay: `${(index + 1) * 90}ms` }}
          >
            <h2 className="card-title mb-1.5">{t(`sec.${section.id}.b${n}h`)}</h2>
            <p className="card-body text-pretty">{t(`sec.${section.id}.b${n}b`)}</p>
          </article>
        ))}
      </div>

      <button
        type="button"
        onClick={nextSection ? onNext : onBack}
        className="shimmer-btn w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-[#1E0A3C] font-bold text-[17px] text-center gradient-amber-cta hover:brightness-105 active:scale-95 transition-all glow-shadow-gold min-h-[48px] animate-fade-in-up"
        style={{ animationDelay: `${(section.blockCount + 1) * 90}ms` }}
      >
        {nextSection ? (
          <>
            {t("common.next")}
            <ArrowDown className="w-4 h-4 shrink-0" strokeWidth={2.5} />
          </>
        ) : (
          t("common.backHome")
        )}
      </button>
    </div>
  )
}
