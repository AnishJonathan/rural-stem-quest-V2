"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { BookOpen, TrendingUp, TrendingDown, AlertCircle, CheckCircle } from "lucide-react"

interface LessonData {
  id: string
  title: string
  subject: string
  grade: number
  totalStudents: number
  completedStudents: number
  averageScore: number
  averageTime: number
  difficulty: "easy" | "medium" | "hard"
  strugglingStudents: number
  topPerformers: number
  lastWeekCompletion: number
}

export function LessonAnalytics() {
  const lessons: LessonData[] = [
    {
      id: "circuit-basics",
      title: "Light Up the Village",
      subject: "Physics",
      grade: 7,
      totalStudents: 32,
      completedStudents: 28,
      averageScore: 85,
      averageTime: 18,
      difficulty: "easy",
      strugglingStudents: 2,
      topPerformers: 12,
      lastWeekCompletion: 24,
    },
    {
      id: "plant-growth",
      title: "Growing Green",
      subject: "Biology",
      grade: 6,
      totalStudents: 28,
      completedStudents: 22,
      averageScore: 78,
      averageTime: 22,
      difficulty: "easy",
      strugglingStudents: 4,
      topPerformers: 8,
      lastWeekCompletion: 18,
    },
    {
      id: "water-cycle",
      title: "Journey of a Raindrop",
      subject: "Geography",
      grade: 7,
      totalStudents: 32,
      completedStudents: 15,
      averageScore: 72,
      averageTime: 28,
      difficulty: "medium",
      strugglingStudents: 8,
      topPerformers: 5,
      lastWeekCompletion: 12,
    },
    {
      id: "fractions-fun",
      title: "Pizza Party Math",
      subject: "Mathematics",
      grade: 6,
      totalStudents: 28,
      completedStudents: 20,
      averageScore: 68,
      averageTime: 25,
      difficulty: "medium",
      strugglingStudents: 6,
      topPerformers: 6,
      lastWeekCompletion: 16,
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "hard":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPerformanceIndicator = (current: number, previous: number) => {
    const change = current - previous
    if (change > 0) {
      return (
        <div className="flex items-center gap-1 text-green-600">
          <TrendingUp className="w-3 h-3" />
          <span className="text-xs">+{change}</span>
        </div>
      )
    } else if (change < 0) {
      return (
        <div className="flex items-center gap-1 text-red-600">
          <TrendingDown className="w-3 h-3" />
          <span className="text-xs">{change}</span>
        </div>
      )
    }
    return <span className="text-xs text-muted-foreground">No change</span>
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lessons.length}</div>
            <p className="text-xs text-muted-foreground">Across all subjects</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg Completion</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(
                lessons.reduce((acc, lesson) => acc + (lesson.completedStudents / lesson.totalStudents) * 100, 0) /
                  lessons.length,
              )}
              %
            </div>
            <p className="text-xs text-muted-foreground">Class average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(lessons.reduce((acc, lesson) => acc + lesson.averageScore, 0) / lessons.length)}%
            </div>
            <p className="text-xs text-muted-foreground">All lessons</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(lessons.reduce((acc, lesson) => acc + lesson.averageTime, 0) / lessons.length)} min
            </div>
            <p className="text-xs text-muted-foreground">Per lesson</p>
          </CardContent>
        </Card>
      </div>

      {/* Lesson Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lesson Performance Analysis</CardTitle>
          <CardDescription>Detailed breakdown of each lesson's performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {lessons.map((lesson) => (
              <div key={lesson.id} className="border rounded-lg p-4 space-y-4">
                {/* Lesson Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{lesson.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {lesson.subject} • Grade {lesson.grade}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getDifficultyColor(lesson.difficulty)}>{lesson.difficulty}</Badge>
                    {getPerformanceIndicator(lesson.completedStudents, lesson.lastWeekCompletion)}
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Completion Rate</span>
                    <span className="text-sm text-muted-foreground">
                      {lesson.completedStudents}/{lesson.totalStudents} students
                    </span>
                  </div>
                  <Progress value={(lesson.completedStudents / lesson.totalStudents) * 100} className="h-2" />
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-primary">{lesson.averageScore}%</div>
                    <div className="text-xs text-muted-foreground">Avg Score</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-accent">{lesson.averageTime}m</div>
                    <div className="text-xs text-muted-foreground">Avg Time</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-green-600">{lesson.topPerformers}</div>
                    <div className="text-xs text-muted-foreground">Top Performers</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-yellow-600">{lesson.strugglingStudents}</div>
                    <div className="text-xs text-muted-foreground">Need Help</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-blue-600">
                      {Math.round((lesson.completedStudents / lesson.totalStudents) * 100)}%
                    </div>
                    <div className="text-xs text-muted-foreground">Completion</div>
                  </div>
                </div>

                {/* Status Indicators */}
                <div className="flex items-center gap-4 text-sm">
                  {lesson.strugglingStudents > 0 && (
                    <div className="flex items-center gap-1 text-yellow-600">
                      <AlertCircle className="w-4 h-4" />
                      <span>{lesson.strugglingStudents} students need attention</span>
                    </div>
                  )}
                  {lesson.averageScore >= 80 && (
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span>High performance lesson</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    Student List
                  </Button>
                  {lesson.strugglingStudents > 0 && (
                    <Button variant="outline" size="sm" className="text-yellow-600 bg-transparent">
                      Help Struggling Students
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
