"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BookOpen, Star, Trophy, Target, Zap, ChevronRight, Play, Lock, CheckCircle, Award } from "lucide-react"
import Link from "next/link"
import { SyncStatus } from "@/components/sync-status"
import { syncManager } from "@/lib/sync-manager"
import { useTranslation } from "@/hooks/use-translation"
import { LanguageSelector } from "@/components/language-selector"
import { AudioPlayer } from "@/components/audio-player"
import { ClassSection } from "@/components/student/class-section"
import { SimpleGames } from "@/components/student/simple-games"

interface StudentData {
  name: string
  grade: number
  totalPoints: number
  level: number
  badges: string[]
  streak: number
}

interface LessonProgress {
  id: string
  title: string
  subject: string
  difficulty: "easy" | "medium" | "hard"
  completed: boolean
  locked: boolean
  stars: number
  points: number
  estimatedTime: number
}

export default function StudentDashboard() {
  const { t } = useTranslation()

  const [student] = useState<StudentData>({
    name: "Priya",
    grade: 7,
    totalPoints: 1250,
    level: 8,
    badges: ["First Steps", "Science Explorer", "Math Wizard"],
    streak: 5,
  })

  const [lessons] = useState<LessonProgress[]>([
    {
      id: "circuit-basics",
      title: "Light Up the Village",
      subject: "Physics",
      difficulty: "easy",
      completed: true,
      locked: false,
      stars: 3,
      points: 150,
      estimatedTime: 15,
    },
    {
      id: "plant-growth",
      title: "Growing Green",
      subject: "Biology",
      difficulty: "easy",
      completed: true,
      locked: false,
      stars: 2,
      points: 120,
      estimatedTime: 20,
    },
    {
      id: "water-cycle",
      title: "Journey of a Raindrop",
      subject: "Geography",
      difficulty: "medium",
      completed: false,
      locked: false,
      stars: 0,
      points: 200,
      estimatedTime: 25,
    },
    {
      id: "fractions-fun",
      title: "Pizza Party Math",
      subject: "Mathematics",
      difficulty: "medium",
      completed: false,
      locked: false,
      stars: 0,
      points: 180,
      estimatedTime: 18,
    },
    {
      id: "solar-system",
      title: "Space Adventure",
      subject: "Astronomy",
      difficulty: "hard",
      completed: false,
      locked: true,
      stars: 0,
      points: 300,
      estimatedTime: 30,
    },
  ])

  useEffect(() => {
    const cleanup = syncManager.startAutoSync()
    return cleanup
  }, [])

  const completedLessons = lessons.filter((l) => l.completed).length
  const totalLessons = lessons.length
  const progressPercentage = (completedLessons / totalLessons) * 100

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
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-accent" />
                <span className="font-semibold text-foreground">{student.totalPoints}</span>
              </div>
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">{student.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-3xl font-bold text-foreground">
              {t("common.welcome")} back, {student.name}!
            </h1>
            <AudioPlayer textKey="welcome-message" text={`${t("common.welcome")} back, ${student.name}!`} />
          </div>
          <p className="text-muted-foreground">Ready for your next STEM adventure?</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  {t("student.progress")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>{t("student.lessons")} Completed</span>
                      <span>
                        {completedLessons}/{totalLessons}
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{student.level}</div>
                      <div className="text-xs text-muted-foreground">Level</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">{student.streak}</div>
                      <div className="text-xs text-muted-foreground">Day Streak</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-secondary">{student.badges.length}</div>
                      <div className="text-xs text-muted-foreground">{t("student.badges")}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{student.totalPoints}</div>
                      <div className="text-xs text-muted-foreground">Points</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Class Section */}
            <ClassSection />

            {/* Subject Quick Games Links */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">Quick Games by Subject</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/student/subjects/mathematics">
                  <Card className="cursor-pointer hover:shadow-md transition">
                    <CardHeader>
                      <CardTitle>Mathematics</CardTitle>
                      <CardDescription>Play quick math games to strengthen arithmetic skills.</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>

                <Link href="/student/subjects/english">
                  <Card className="cursor-pointer hover:shadow-md transition border-2 border-amber-400 bg-amber-50">
                    <CardHeader>
                      <CardTitle>English</CardTitle>
                      <CardDescription>Practice vocabulary and reading with fun challenges.</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>

                <Link href="/student/subjects/science">
                  <Card className="cursor-pointer hover:shadow-md transition border-2 border-sky-400 bg-sky-50">
                    <CardHeader>
                      <CardTitle>Science</CardTitle>
                      <CardDescription>Short quizzes and experiments to explore science topics.</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              </div>
            </div>

            {/* Lessons Grid */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">Available {t("student.lessons")}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lessons.map((lesson) => (
                  <Card
                    key={lesson.id}
                    className={`transition-all hover:shadow-md ${lesson.locked ? "opacity-60" : "hover:scale-[1.02]"}`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg flex items-center gap-2">
                            {lesson.completed ? (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            ) : lesson.locked ? (
                              <Lock className="w-5 h-5 text-muted-foreground" />
                            ) : (
                              <Play className="w-5 h-5 text-primary" />
                            )}
                            {lesson.title}
                          </CardTitle>
                          <CardDescription className="mt-1">{lesson.subject}</CardDescription>
                        </div>
                        <Badge
                          variant={
                            lesson.difficulty === "easy"
                              ? "secondary"
                              : lesson.difficulty === "medium"
                                ? "default"
                                : "destructive"
                          }
                        >
                          {lesson.difficulty}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {/* Stars */}
                        {lesson.completed && (
                          <div className="flex items-center gap-1">
                            {[1, 2, 3].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= lesson.stars ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                        )}

                        {/* Lesson Info */}
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{lesson.estimatedTime} min</span>
                          <span className="flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            {lesson.points} pts
                          </span>
                        </div>

                        {/* Action Button */}
                        <Link href={lesson.locked ? "#" : `/student/lesson/${lesson.id}`}>
                          <Button
                            className="w-full"
                            disabled={lesson.locked}
                            variant={lesson.completed ? "outline" : "default"}
                          >
                            {lesson.locked ? (
                              "Locked"
                            ) : lesson.completed ? (
                              "Play Again"
                            ) : (
                              <>
                                Start Lesson
                                <ChevronRight className="w-4 h-4 ml-1" />
                              </>
                            )}
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <SyncStatus />

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-accent" />
                  {t("student.achievements")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {student.badges.map((badge, index) => (
                    <div key={index} className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg">
                      <Award className="w-5 h-5 text-accent" />
                      <span className="text-sm font-medium">{badge}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Goal</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Lessons Today</span>
                      <span>1/2</span>
                    </div>
                    <Progress value={50} className="h-2" />
                  </div>
                  <p className="text-sm text-muted-foreground">Complete one more lesson to maintain your streak!</p>
                </div>
              </CardContent>
            </Card>

            {/* Subject Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Subject Mastery</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["Physics", "Biology", "Mathematics", "Geography"].map((subject) => (
                    <div key={subject}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{subject}</span>
                        <span>{subject === "Physics" ? "75%" : subject === "Biology" ? "60%" : "40%"}</span>
                      </div>
                      <Progress
                        value={subject === "Physics" ? 75 : subject === "Biology" ? 60 : 40}
                        className="h-1.5"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
