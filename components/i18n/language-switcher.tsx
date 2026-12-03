"use client"

import { useState } from "react"
import { Check, Globe } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { LANGUAGES, type LanguageCode } from "@/lib/i18n"
import { useI18n } from "@/components/i18n/language-provider"

/** Globe button that opens a bottom sheet listing every language by its native name. */
export function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n()
  const [open, setOpen] = useState(false)

  const choose = (code: LanguageCode) => {
    setLanguage(code)
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("lang.open")}
        aria-haspopup="dialog"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl glass-dark text-[#FFD700] transition-transform active:scale-95"
      >
        <Globe className="h-5 w-5" strokeWidth={2.2} />
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          aria-describedby={undefined}
          className="max-h-[85vh] overflow-y-auto rounded-t-[20px] border-t border-[#FFD700]/50 gradient-app-bg px-4 pb-8 text-white"
        >
          <SheetHeader className="px-0">
            <SheetTitle className="flex items-center gap-2 text-lg font-bold text-[#FFD54F] on-dark-text font-heading">
              <Globe className="h-5 w-5" aria-hidden="true" />
              {t("lang.title")}
            </SheetTitle>
          </SheetHeader>

          <ul className="mt-2 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
            {LANGUAGES.map((option) => {
              const isActive = option.code === language
              return (
                <li key={option.code}>
                  <button
                    type="button"
                    lang={option.code}
                    dir={option.dir}
                    aria-pressed={isActive}
                    onClick={() => choose(option.code)}
                    className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-start text-base font-bold transition-all active:scale-[0.98] ${
                      isActive
                        ? "gradient-accent border-[#FFD700] text-[#1E0A3C]"
                        : "border-white/25 bg-white/10 text-white on-dark-text"
                    }`}
                  >
                    <span className="min-w-0 break-words">{option.nativeName}</span>
                    {isActive && <Check className="h-5 w-5 shrink-0" strokeWidth={3} aria-hidden="true" />}
                  </button>
                </li>
              )
            })}
          </ul>
        </SheetContent>
      </Sheet>
    </>
  )
}
