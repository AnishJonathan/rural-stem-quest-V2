"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Users, TrendingUp, Award, Settings } from "lucide-react"
import Link from "next/link"
import { ClassOverview } from "@/components/teacher/class-overview"
import { StudentProgress } from "@/components/teacher/student-progress"
import { LessonAnalytics } from "@/components/teacher/lesson-analytics"
import { PerformanceCharts } from "@/components/teacher/performance-charts"
import { SyncStatus } from "@/components/sync-status"
import { syncManager } from "@/lib/sync-manager"
import { useTranslation } from "@/hooks/use-translation"
import { LanguageSelector } from "@/components/language-selector"

export default function TeacherDashboard() {
  const { t } = useTranslation()

  useEffect(() => {
    const cleanup = syncManager.startAutoSync()
    return cleanup
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">Rural STEM Quest</span>
            </Link>

            <div className="flex items-center gap-4">
              <LanguageSelector />
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                {t("nav.settings")}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">{t("teacher.dashboard")}</h1>
          <p className="text-muted-foreground">Monitor student progress and analyze learning outcomes</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t("teacher.students")}</p>
                  <p className="text-2xl font-bold">24</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Lessons</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <BookOpen className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg. Progress</p>
                  <p className="text-2xl font-bold">78%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Achievements</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
                <Award className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <SyncStatus className="mb-8" />

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">{t("teacher.classOverview")}</TabsTrigger>
            <TabsTrigger value="students">{t("teacher.students")}</TabsTrigger>
            <TabsTrigger value="lessons">Lessons</TabsTrigger>
            <TabsTrigger value="analytics">{t("teacher.analytics")}</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <ClassOverview />
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <StudentProgress />
          </TabsContent>

          <TabsContent value="lessons" className="space-y-6">
            <LessonAnalytics />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <PerformanceCharts />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
