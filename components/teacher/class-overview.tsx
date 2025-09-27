"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { TrendingUp, TrendingDown, Users, AlertTriangle, Star, Clock } from "lucide-react"

interface ClassOverviewProps {
  totalStudents: number
  activeStudents: number
  strugglingStudents: number
  topPerformers: number
}

interface RecentActivity {
  id: string
  student: string
  action: string
  lesson: string
  time: string
  score?: number
}

export function ClassOverview({
  totalStudents = 30,
  activeStudents = 20,
  strugglingStudents = 5,
  topPerformers = 6,
}: Partial<ClassOverviewProps>) {
  const recentActivities: RecentActivity[] = [
    {
      id: "1",
      student: "Priya S.",
      action: "completed",
      lesson: "Light Up the Village",
      time: "2 hours ago",
      score: 95,
    },
    {
      id: "2",
      student: "Raj K.",
      action: "started",
      lesson: "Water Cycle Journey",
      time: "3 hours ago",
    },
    {
      id: "3",
      student: "Anita M.",
      action: "completed",
      lesson: "Pizza Party Math",
      time: "4 hours ago",
      score: 78,
    },
    {
      id: "4",
      student: "Vikram P.",
      action: "completed",
      lesson: "Growing Green",
      time: "5 hours ago",
      score: 88,
    },
  ]

  const subjectProgress = [
    { subject: "Physics", completed: 24, total: 30, percentage: 80 },
    { subject: "Biology", completed: 18, total: 25, percentage: 72 },
    { subject: "Mathematics", completed: 20, total: 28, percentage: 71 },
    { subject: "Geography", completed: 15, total: 22, percentage: 68 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Class Performance Summary */}
      <div className="lg:col-span-2 space-y-6">
        {/* Subject Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Subject Progress</CardTitle>
            <CardDescription>Class completion rates by subject</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {subjectProgress.map((subject) => (
              <div key={subject.subject}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{subject.subject}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      {subject.completed}/{subject.total}
                    </span>
                    <Badge variant={subject.percentage >= 75 ? "default" : "secondary"}>{subject.percentage}%</Badge>
                  </div>
                </div>
                <Progress value={subject.percentage} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest student interactions with lessons</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs">{activity.student.split(" ")[0][0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{activity.student}</span> {activity.action}{" "}
                      <span className="font-medium">"{activity.lesson}"</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                  {activity.score && (
                    <Badge variant={activity.score >= 80 ? "default" : "secondary"}>{activity.score}%</Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sidebar Stats */}
      <div className="space-y-6">
        {/* Student Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Student Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Active This Week</span>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{activeStudents}</span>
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
            </div>
            <Progress value={(activeStudents / totalStudents) * 100} className="h-2" />

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Need Attention</span>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-yellow-600">{strugglingStudents}</span>
                <AlertTriangle className="w-4 h-4 text-yellow-500" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Top Performers</span>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-green-600">{topPerformers}</span>
                <Star className="w-4 h-4 text-yellow-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Trends</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Lesson Completions</span>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-600">+15%</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Average Score</span>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-600">+8%</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Time Spent</span>
              <div className="flex items-center gap-1">
                <TrendingDown className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium text-red-600">-5%</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Engagement Rate</span>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-600">+12%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <button className="w-full text-left p-2 text-sm hover:bg-muted/50 rounded">
              Send encouragement to struggling students
            </button>
            <button className="w-full text-left p-2 text-sm hover:bg-muted/50 rounded">
              Create custom lesson assignment
            </button>
            <button className="w-full text-left p-2 text-sm hover:bg-muted/50 rounded">Download progress report</button>
            <button className="w-full text-left p-2 text-sm hover:bg-muted/50 rounded">Schedule parent meetings</button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
