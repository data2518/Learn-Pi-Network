"use client"

import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { ArrowLeft, Check, Clock, Copy, Eye, Flag, Target, UserRound } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { useI18n } from "@/components/i18n/language-provider"
import {
  HISTORY_FOUNDER,
  HISTORY_MILESTONES,
  HISTORY_MISSIONS,
  HISTORY_VISION,
  buildHistoryPlainText,
} from "@/lib/history-content"

type HistoryDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function SectionHeading({ icon: Icon, children }: { icon: typeof Clock; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 text-base font-bold text-[#FFD54F] on-dark-text font-heading">
      <Icon className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
      {children}
    </h3>
  )
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const area = document.createElement("textarea")
      area.value = text
      area.setAttribute("readonly", "")
      area.style.position = "fixed"
      area.style.opacity = "0"
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand("copy")
      document.body.removeChild(area)
      return ok
    } catch {
      return false
    }
  }
}

export function HistoryDialog({ open, onOpenChange }: HistoryDialogProps) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    const text = buildHistoryPlainText({
      title: t("kb.history.title"),
      history: t("kb.history.sectionHistory"),
      vision: t("kb.history.sectionVision"),
      mission: t("kb.history.sectionMission"),
      founder: t("kb.history.sectionFounder"),
    })
    const ok = await copyToClipboard(text)
    if (ok) {
      setCopied(true)
      toast.success(t("kb.history.copied"))
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2000)
    } else {
      toast.error(t("kb.history.copyFailed"))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="w-[calc(100%-1.5rem)] max-w-md max-h-[88vh] gap-0 overflow-hidden rounded-3xl border border-[#F39C12]/60 bg-transparent gradient-app-bg p-0 text-white shadow-2xl"
      >
        <div className="flex max-h-[88vh] flex-col">
          <header className="flex items-start gap-3 px-5 pt-5 pb-3 pe-12">
            <span className="flex items-center justify-center w-11 h-11 rounded-xl gradient-primary shrink-0">
              <Clock className="w-5 h-5 text-[#FFD700]" strokeWidth={2} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <DialogTitle className="text-lg font-bold leading-snug tracking-normal text-[#FFD54F] on-dark-text font-heading text-balance">
                {t("kb.history.title")}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-white/90 on-dark-text">
                {t("kb.history.sub")}
              </DialogDescription>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto scrollbar-thin px-5 pb-4 space-y-5">
            <section className="space-y-3" aria-label={t("kb.history.sectionHistory")}>
              <SectionHeading icon={Clock}>{t("kb.history.sectionHistory")}</SectionHeading>
              <ol className="space-y-3">
                {HISTORY_MILESTONES.map((m) => (
                  <li key={m.year} className="rounded-2xl glass-effect border border-white/50 p-4 smooth-shadow">
                    <p className="text-sm font-bold text-[#1E0A3C]">{m.year}</p>
                    <p className="card-title text-pretty">{m.heading}</p>
                    <p className="card-body text-pretty">{m.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-3" aria-label={t("kb.history.sectionVision")}>
              <SectionHeading icon={Eye}>{t("kb.history.sectionVision")}</SectionHeading>
              <div className="rounded-2xl glass-effect border border-white/50 p-4 smooth-shadow">
                <p className="card-body text-pretty">{HISTORY_VISION}</p>
              </div>
            </section>

            <section className="space-y-3" aria-label={t("kb.history.sectionMission")}>
              <SectionHeading icon={Target}>{t("kb.history.sectionMission")}</SectionHeading>
              <ol className="rounded-2xl glass-effect border border-white/50 p-4 space-y-2.5 smooth-shadow">
                {HISTORY_MISSIONS.map((mission, i) => (
                  <li key={mission} className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full gradient-primary text-[#FFD700] text-sm font-bold shrink-0">
                      {i + 1}
                    </span>
                    <span className="card-body text-pretty min-w-0">{mission}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-3" aria-label={t("kb.history.sectionFounder")}>
              <SectionHeading icon={UserRound}>{t("kb.history.sectionFounder")}</SectionHeading>
              <div className="rounded-2xl glass-effect border border-white/50 p-4 smooth-shadow flex items-start gap-3">
                <span className="flex items-center justify-center w-11 h-11 rounded-xl gradient-primary shrink-0">
                  <Flag className="w-5 h-5 text-[#FFD700]" strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="card-title text-pretty">{HISTORY_FOUNDER.name}</p>
                  {HISTORY_FOUNDER.roles.map((role) => (
                    <p key={role} className="card-body text-pretty">
                      {role}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <footer className="grid grid-cols-2 gap-3 border-t border-white/15 px-5 py-4">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl glass-dark px-3 text-base font-bold text-white on-dark-text active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD54F]"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              {t("common.back")}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl gradient-amber-cta px-3 text-base font-bold text-[#1E0A3C] active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              {copied ? t("kb.history.copied") : t("kb.history.copy")}
            </button>
          </footer>
        </div>
      </DialogContent>
    </Dialog>
  )
}
