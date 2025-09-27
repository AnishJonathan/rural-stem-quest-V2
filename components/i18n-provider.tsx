"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { i18n, I18nManager, SUPPORTED_LANGUAGES, Language, TranslationKey } from "@/lib/i18n"

interface I18nContextType {
  language: string
  setLanguage: (lang: string) => void
  t: (key: TranslationKey) => string
  languages: Language[]
}

const I18nContext = createContext<I18nContextType | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState(i18n.getCurrentLanguage())

  const setLanguage = (lang: string) => {
    i18n.setLanguage(lang)
    setLanguageState(lang)
  }

  useEffect(() => {
    const handler = (e: any) => {
      setLanguageState(e.detail.language)
    }
    window.addEventListener("languageChanged", handler)
    return () => window.removeEventListener("languageChanged", handler)
  }, [])

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage,
        t: (key) => i18n.translate(key),
        languages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider")
  return ctx
}
