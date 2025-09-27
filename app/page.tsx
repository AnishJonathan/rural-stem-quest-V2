"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Gamepad2, Wifi, WifiOff, Star, Trophy, Target } from "lucide-react"
import Link from "next/link"
import { useTranslation } from "@/hooks/use-translation"
import { LanguageSelector } from "@/components/language-selector"

export default function HomePage() {
  const { t } = useTranslation()

  const [isOnline, setIsOnline] = useState(true)
  const [installPrompt, setInstallPrompt] = useState<any>(null)
  const [appOffline, setAppOffline] = useState(false)

  useEffect(() => {
    setIsOnline(navigator.onLine)

    try {
      const o = localStorage.getItem("offline-mode") === "true"
      setAppOffline(o)
    } catch {}

    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    const handleOfflineModeChanged = (e: any) => {
      try {
        const enabled = Boolean(e?.detail?.enabled)
        setAppOffline(enabled)
      } catch {}
    }
    window.addEventListener("offlineModeChanged" as any, handleOfflineModeChanged)

    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault()
      setInstallPrompt(e)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
      window.removeEventListener("offlineModeChanged" as any, handleOfflineModeChanged)
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    }
  }, [])

  const toggleOfflineMode = () => {
    const next = !appOffline
    try {
      localStorage.setItem("offline-mode", String(next))
    } catch {}
    setAppOffline(next)
    try {
      window.dispatchEvent(new CustomEvent("offlineModeChanged", { detail: { enabled: next } }))
    } catch {}
  }

  const handleInstallApp = () => {
    if (installPrompt) {
      installPrompt.prompt()
      installPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === "accepted") {
          console.log("User accepted the A2HS prompt")
        } else {
          console.log("User dismissed the A2HS prompt")
        }
        setInstallPrompt(null)
      })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Rural STEM Quest</h1>
                <p className="text-sm text-muted-foreground">Learn Science Through Games</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <LanguageSelector />

              <div className="flex flex-col items-end gap-1">
                <Badge variant={isOnline ? "default" : "secondary"} className="gap-1">
                  {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                  {isOnline ? t("sync.online") : t("sync.offline")}
                </Badge>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-xs"
                  onClick={toggleOfflineMode}
                  aria-pressed={appOffline}
                  aria-label="Toggle offline mode"
                >
                  Offline Mode: {appOffline ? "On" : "Off"}
                </Button>
              </div>

              {installPrompt && (
                <Button onClick={handleInstallApp} size="sm" variant="outline">
                  Install App
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">
              Master STEM Through Interactive Adventures
            </h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Explore science, technology, engineering, and math through engaging games designed for rural students.
              Learn offline, sync online.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/student">
              <Button size="lg" className="gap-2">
                <Gamepad2 className="w-5 h-5" />
                Start Learning
              </Button>
            </Link>
            <Link href="/teacher">
              <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                <Users className="w-5 h-5" />
                {t("teacher.dashboard")}
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Interactive {t("student.lessons")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">5</div>
                <div className="text-sm text-muted-foreground">Grade Levels</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Offline Ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Why Choose Rural STEM Quest?</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <WifiOff className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Offline First</CardTitle>
                <CardDescription>
                  Learn without internet. All lessons work offline and sync when connected.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Gamepad2 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Gamified Learning</CardTitle>
                <CardDescription>
                  Interactive missions, puzzles, and simulations make STEM subjects engaging.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Grade Specific</CardTitle>
                <CardDescription>
                  Content tailored for Grades 1-10 following NCERT curriculum standards.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Rewards System</CardTitle>
                <CardDescription>Earn points, badges, and stars to track progress and stay motivated.</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Teacher {t("teacher.analytics")}</CardTitle>
                <CardDescription>Comprehensive dashboard for teachers to track student progress.</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Multi-Language</CardTitle>
                <CardDescription>
                  Available in regional languages with voice support for better accessibility.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-card/50">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">Rural STEM Quest - Empowering rural education through technology</p>
        </div>
      </footer>
    </div>
  )
}
