"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX, Loader2 } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"

interface AudioPlayerProps {
  textKey: string
  text?: string
  className?: string
}

export function AudioPlayer({ textKey, text, className }: AudioPlayerProps) {
  const { currentLanguage } = useTranslation()
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const generateAudioUrl = async (textToSpeak: string, language: string) => {
    try {
      setIsLoading(true)

      // In a real implementation, this would call a TTS service
      // For demo purposes, we'll use the Web Speech API if available
      if ("speechSynthesis" in window) {
        return new Promise<string>((resolve) => {
          const utterance = new SpeechSynthesisUtterance(textToSpeak)
          utterance.lang = language === "hi" ? "hi-IN" : "en-US"
          utterance.rate = 0.8
          utterance.pitch = 1

          utterance.onstart = () => {
            setIsPlaying(true)
          }

          utterance.onend = () => {
            setIsPlaying(false)
            setIsLoading(false)
          }

          speechSynthesis.speak(utterance)
          resolve("web-speech-api")
        })
      } else {
        // Fallback: return a placeholder URL
        return `/audio/${language}/${textKey}.mp3`
      }
    } catch (error) {
      console.error("Error generating audio:", error)
      setIsLoading(false)
      return null
    }
  }

  const playAudio = async () => {
    if (!text) return

    if ("speechSynthesis" in window) {
      // Use Web Speech API directly
      if (isPlaying) {
        speechSynthesis.cancel()
        setIsPlaying(false)
        return
      }

      setIsLoading(true)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang =
        currentLanguage === "hi"
          ? "hi-IN"
          : currentLanguage === "bn"
            ? "bn-IN"
            : currentLanguage === "te"
              ? "te-IN"
              : currentLanguage === "ta"
                ? "ta-IN"
                : currentLanguage === "mr"
                  ? "mr-IN"
                  : currentLanguage === "gu"
                    ? "gu-IN"
                    : currentLanguage === "kn"
                      ? "kn-IN"
                      : "en-US"
      utterance.rate = 0.8
      utterance.pitch = 1

      utterance.onstart = () => {
        setIsPlaying(true)
        setIsLoading(false)
      }

      utterance.onend = () => {
        setIsPlaying(false)
      }

      utterance.onerror = () => {
        setIsPlaying(false)
        setIsLoading(false)
      }

      speechSynthesis.speak(utterance)
    } else {
      // Fallback for browsers without speech synthesis
      console.log("Speech synthesis not supported")
    }
  }

  return (
    <Button variant="ghost" size="sm" onClick={playAudio} disabled={isLoading || !text} className={className}>
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isPlaying ? (
        <VolumeX className="h-4 w-4" />
      ) : (
        <Volume2 className="h-4 w-4" />
      )}
    </Button>
  )
}
