import { en } from "./locales/en"
import { th } from "./locales/th"
import { zh } from "./locales/zh"
import { vi } from "./locales/vi"
import { fil } from "./locales/fil"
import { id } from "./locales/id"
import { ar } from "./locales/ar"
import { hi } from "./locales/hi"
import { ru } from "./locales/ru"

export type { TranslationKey } from "./locales/en"

export type LanguageCode = "th" | "en" | "zh" | "vi" | "fil" | "id" | "ar" | "hi" | "ru"

export interface LanguageOption {
  code: LanguageCode
  /** Name written in the language itself, shown in the picker. */
  nativeName: string
  dir: "ltr" | "rtl"
  /** BCP 47 tag used for date and time formatting. */
  locale: string
}

export const LANGUAGES: LanguageOption[] = [
  { code: "th", nativeName: "ไทย", dir: "ltr", locale: "th-TH" },
  { code: "en", nativeName: "English", dir: "ltr", locale: "en-US" },
  { code: "zh", nativeName: "中文", dir: "ltr", locale: "zh-CN" },
  { code: "vi", nativeName: "Tiếng Việt", dir: "ltr", locale: "vi-VN" },
  { code: "fil", nativeName: "Filipino", dir: "ltr", locale: "fil-PH" },
  { code: "id", nativeName: "Bahasa Indonesia", dir: "ltr", locale: "id-ID" },
  { code: "ar", nativeName: "العربية", dir: "rtl", locale: "ar" },
  { code: "hi", nativeName: "हिन्दी", dir: "ltr", locale: "hi-IN" },
  { code: "ru", nativeName: "Русский", dir: "ltr", locale: "ru-RU" },
]

export const DEFAULT_LANGUAGE: LanguageCode = "th"
export const LANGUAGE_STORAGE_KEY = "pi-association-language"

const DICTIONARIES: Record<LanguageCode, Record<string, string | undefined>> = {
  th,
  en,
  zh,
  vi,
  fil,
  id,
  ar,
  hi,
  ru,
}

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === "string" && LANGUAGES.some((language) => language.code === value)
}

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((language) => language.code === code) ?? LANGUAGES[1]
}

/** Looks up a key in the selected language, then English, then returns the key itself. */
export function translate(
  language: LanguageCode,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const raw = DICTIONARIES[language]?.[key] ?? DICTIONARIES.en[key] ?? key
  if (!vars) return raw
  return raw.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match))
}

/** Picks the first supported language from the device's preferred list, else English. */
export function detectDeviceLanguage(): LanguageCode {
  if (typeof navigator === "undefined") return DEFAULT_LANGUAGE
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const tag of preferred) {
    const base = tag.toLowerCase().split("-")[0]
    const mapped = base === "tl" ? "fil" : base === "in" ? "id" : base
    if (isLanguageCode(mapped)) return mapped
  }
  return DEFAULT_LANGUAGE
}
