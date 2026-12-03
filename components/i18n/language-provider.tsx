"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  getLanguageOption,
  isLanguageCode,
  translate,
  type LanguageCode,
} from "@/lib/i18n"

interface I18nContextValue {
  language: LanguageCode
  setLanguage: (language: LanguageCode) => void
  t: (key: string, vars?: Record<string, string | number>) => string
  dir: "ltr" | "rtl"
  locale: string
}

const I18nContext = createContext<I18nContextValue | null>(null)

/** Holds the selected language, applies it to <html lang dir>, and remembers it on this device. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(DEFAULT_LANGUAGE)
  const [ready, setReady] = useState(false)

  // Restore the saved choice, otherwise start in Thai.
  useEffect(() => {
    let saved: string | null = null
    try {
      saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    } catch {
      saved = null
    }
    setLanguageState(isLanguageCode(saved) ? saved : DEFAULT_LANGUAGE)
    setReady(true)
  }, [])

  const option = getLanguageOption(language)

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = option.dir
  }, [language, option.dir])

  const setLanguage = useCallback((next: LanguageCode) => {
    setLanguageState(next)
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next)
    } catch {
      // Storage can be blocked; the choice still applies for this session.
    }
  }, [])

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => translate(language, key, vars),
    [language],
  )

  const value = useMemo<I18nContextValue>(
    () => ({ language, setLanguage, t, dir: option.dir, locale: option.locale }),
    [language, setLanguage, t, option.dir, option.locale],
  )

  // Hidden until the saved/device language is known, so users never see a flash of the wrong language.
  return (
    <I18nContext.Provider value={value}>
      <div style={{ visibility: ready ? "visible" : "hidden" }}>{children}</div>
    </I18nContext.Provider>
  )
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) throw new Error("useI18n must be used inside <LanguageProvider>")
  return context
}
