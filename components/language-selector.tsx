"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Globe, Check, WifiOff } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"

export function LanguageSelector() {
  const { currentLanguage, changeLanguage, languages, languageInfo } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [offline, setOffline] = useState(false)

  return (
    <DropdownMenu
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open)
        if (open) {
          try {
            const o = localStorage.getItem("offline-mode") === "true"
            setOffline(o)
          } catch {}
        }
      }}
    >
      <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Globe className="h-4 w-4" />
          <span className="inline">{languageInfo?.flag} {languageInfo?.nativeName || "Language"}</span>
        </Button>
      </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => {
              changeLanguage(language.code)
              setIsOpen(false)
            }}
            className="flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span>{language.flag}</span>
              <span>{language.nativeName}</span>
            </div>
            {currentLanguage === language.code && <Check className="h-4 w-4 text-green-600" />}
          </DropdownMenuItem>
        ))}
        {/* Offline mode removed per request */}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
