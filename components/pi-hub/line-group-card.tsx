"use client"

import { useEffect, useRef, useState } from "react"
import { MessageCircle } from "lucide-react"
import { QRCodeSVG } from "qrcode.react"
import { useI18n } from "@/components/i18n/language-provider"

const LINE_GROUP_URL = "https://line.me/R/ti/g/9t9myhRfh8"
const COPIED_RESET_MS = 2000
const QR_SIZE = 160

const FALLBACK_STEP_KEYS = ["line.step1", "line.step2", "line.step3", "line.step4"] as const

// Clipboard API needs a secure context and permission; fall back to a hidden textarea.
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to textarea fallback
  }

  try {
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    document.body.appendChild(textarea)
    textarea.select()
    textarea.setSelectionRange(0, text.length)
    const ok = document.execCommand("copy")
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

// Pi Browser blocks direct links, so prefer the Pi SDK; then window.open; then same-tab navigation.
async function openLineGroup(url: string) {
  try {
    const pi = (window as unknown as { Pi?: { openUrlInSystemBrowser?: (u: string) => unknown } }).Pi
    if (pi && typeof pi.openUrlInSystemBrowser === "function") {
      await pi.openUrlInSystemBrowser(url)
      return
    }
  } catch {
    // fall through to window.open
  }

  try {
    const opened = window.open(url, "_blank")
    if (opened) return
  } catch {
    // fall through to location
  }

  window.location.href = url
}

export function LineGroupCard() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleJoin = () => {
    void openLineGroup(LINE_GROUP_URL)
  }

  const handleCopy = async () => {
    const ok = await copyText(LINE_GROUP_URL)
    if (!ok) return
    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), COPIED_RESET_MS)
  }

  return (
    <section
      aria-labelledby="line-group-title"
      className="w-full rounded-[20px] p-4 bg-purple-300/20 backdrop-blur-md border border-[#FFD700]/40 shadow-lg"
    >
      <div className="flex items-center gap-3">
        <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#2a0b5e] shrink-0">
          <MessageCircle className="w-6 h-6 text-[#FFD700]" strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="flex-1 min-w-0">
          <h2
            id="line-group-title"
            className="text-[17px] font-bold text-[#FFD54F] on-dark-text leading-snug text-pretty"
          >
            {t("line.title")}
          </h2>
          <p className="text-[15px] font-bold text-white on-dark-text leading-snug text-pretty">
            {t("line.subtitle")}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleJoin}
        className="mt-4 flex w-full items-center justify-center rounded-[14px] bg-[#06C755] px-5 min-h-[52px] text-[1.0625rem] font-extrabold text-white shadow-md hover:brightness-105 active:scale-[0.97] transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
      >
        {t("line.join")}
      </button>

      <div className="mt-3 rounded-2xl border border-white/20 bg-white/10 p-3">
        <h3 className="text-base font-bold text-[#FFD54F] on-dark-text">{t("line.fallbackTitle")}</h3>
        <ol className="mt-2 list-decimal ps-5 text-[15px] font-semibold text-white on-dark-text leading-relaxed">
          {FALLBACK_STEP_KEYS.map((stepKey) => (
            <li key={stepKey}>{t(stepKey)}</li>
          ))}
        </ol>
      </div>

      <div className="mt-3 flex flex-col items-center gap-2 text-center">
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full border border-[#FFD54F] px-4 min-h-[40px] text-sm font-bold text-[#FFD54F] hover:bg-[#FFD700]/10 active:scale-95 transition-all"
        >
          <span aria-live="polite">{copied ? t("line.copied") : t("line.copy")}</span>
        </button>
      </div>

      <figure className="mt-4 flex flex-col items-center gap-2">
        <QRCodeSVG
          value={LINE_GROUP_URL}
          size={QR_SIZE}
          bgColor="#ffffff"
          fgColor="#000000"
          marginSize={2}
          title={t("line.qrTitle")}
          className="rounded-lg"
        />
        <figcaption className="text-sm font-semibold text-white on-dark-text text-center">
          {t("line.qrCaption")}
        </figcaption>
      </figure>
    </section>
  )
}
