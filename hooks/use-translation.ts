"use client"

import { useState, useEffect } from "react"
import { i18n, type TranslationKey } from "@/lib/i18n"

export function useTranslation() {
  const [currentLanguage, setCurrentLanguage] = useState(i18n.getCurrentLanguage())

  useEffect(() => {
    const handleLanguageChange = (event: CustomEvent) => {
      setCurrentLanguage(event.detail.language)
    }

    window.addEventListener("languageChanged", handleLanguageChange as EventListener)

    return () => {
      window.removeEventListener("languageChanged", handleLanguageChange as EventListener)
    }
  }, [])

  const t = (key: TranslationKey): string => {
    return i18n.translate(key)
  }

  const changeLanguage = (languageCode: string) => {
    i18n.setLanguage(languageCode)
  }

  return {
    t,
    currentLanguage,
    changeLanguage,
    languages: i18n.getAllLanguages(),
    languageInfo: i18n.getLanguageInfo(currentLanguage),
  }
}
