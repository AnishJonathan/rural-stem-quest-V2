"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useI18n } from "./i18n-provider"

export function LanguageSelector() {
  const { language, setLanguage, languages } = useI18n()

  return (
    <div className="w-[180px]">
      <Select value={language} onValueChange={setLanguage}>
        <SelectTrigger className="w-full rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-green-500">
          <SelectValue placeholder="Select language" />
        </SelectTrigger>
        <SelectContent>
          {languages.map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              <span className="mr-2">{lang.flag}</span>
              {lang.nativeName} <span className="text-gray-500 ml-1">({lang.name})</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
