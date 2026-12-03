"use client"

import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { ArrowLeft, Check, Copy, Quote, Rocket, ShieldCheck } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { useI18n } from "@/components/i18n/language-provider"
import {
  MEMBERSHIP_BANNER,
  MEMBERSHIP_POINTS,
  MEMBERSHIP_QUOTE,
  buildMembershipPlainText,
} from "@/lib/membership-content"

type MembershipDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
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

export function MembershipDialog({ open, onOpenChange }: MembershipDialogProps) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    const ok = await copyToClipboard(buildMembershipPlainText())
    if (ok) {
      setCopied(true)
      toast.success(t("kb.membership.copied"))
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2000)
    } else {
      toast.error(t("kb.membership.copyFailed"))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-md max-h-[88vh] gap-0 overflow-hidden rounded-3xl border border-[#F39C12]/60 bg-transparent gradient-app-bg p-0 text-white shadow-2xl">
        <div className="flex max-h-[88vh] flex-col">
          <header className="flex items-start gap-3 px-5 pt-5 pb-3 pe-12">
            <span className="flex items-center justify-center w-11 h-11 rounded-xl gradient-primary shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#FFD700]" strokeWidth={2} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <DialogTitle className="text-lg font-bold leading-snug tracking-normal text-[#FFD54F] on-dark-text font-heading text-balance">
                {t("kb.membership.title")}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-white/90 on-dark-text">
                {t("kb.membership.sub")}
              </DialogDescription>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto scrollbar-thin px-5 pb-4 space-y-5">
            <figure className="rounded-2xl glass-effect border border-[#F39C12]/60 p-4 smooth-shadow flex items-start gap-3">
              <Quote className="w-6 h-6 text-[#F39C12] shrink-0 rtl:-scale-x-100" aria-hidden="true" />
              <blockquote className="card-title text-pretty min-w-0">{MEMBERSHIP_QUOTE}</blockquote>
            </figure>

            <ol className="space-y-3" aria-label={t("kb.membership.pointsLabel")}>
              {MEMBERSHIP_POINTS.map((point, i) => (
                <li
                  key={point.en}
                  className="flex items-start gap-3 rounded-2xl glass-effect border border-white/50 p-4 smooth-shadow"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full gradient-primary text-[#FFD700] text-sm font-bold shrink-0">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="card-title text-pretty">{point.en}</p>
                    <p className="text-sm font-bold text-[#1E0A3C] text-pretty">{point.th}</p>
                    <p className="card-body text-pretty">{point.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex items-start gap-3 rounded-2xl gradient-primary border border-[#F39C12]/60 p-4 glow-shadow">
              <Rocket className="w-6 h-6 text-[#FFD54F] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-base font-bold text-white on-dark-text leading-relaxed text-pretty min-w-0">
                {MEMBERSHIP_BANNER}
              </p>
            </div>
          </div>

          <footer className="grid grid-cols-2 gap-3 border-t border-white/15 px-5 py-4">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl glass-dark px-3 text-base font-bold text-white on-dark-text text-center active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD54F]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
              {t("common.backHomeTh")}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl gradient-amber-cta px-3 text-base font-bold text-[#1E0A3C] text-center active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {copied ? (
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              {copied ? t("kb.membership.copied") : t("kb.membership.copy")}
            </button>
          </footer>
        </div>
      </DialogContent>
    </Dialog>
  )
}
