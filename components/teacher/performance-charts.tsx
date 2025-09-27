"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, Users, Clock, Target } from "lucide-react"
import { useState } from "react"

export function PerformanceCharts() {
  const [timeRange, setTimeRange] = useState("week")

  // Sample data for charts
  const weeklyProgress = [
    { day: "Mon", completions: 12, avgScore: 78, timeSpent: 45 },
    { day: "Tue", completions: 15, avgScore: 82, timeSpent: 52 },
    { day: "Wed", completions: 18, avgScore: 85, timeSpent: 48 },
    { day: "Thu", completions: 14, avgScore: 79, timeSpent: 41 },
    { day: "Fri", completions: 20, avgScore: 88, timeSpent: 55 },
    { day: "Sat", completions: 8, avgScore: 75, timeSpent: 32 },
    { day: "Sun", completions: 6, avgScore: 73, timeSpent: 28 },
  ]

  const subjectPerformance = [
    { subject: "Physics", completed: 85, average: 82, students: 28 },
    { subject: "Biology", completed: 78, average: 76, students: 25 },
    { subject: "Mathematics", completed: 72, average: 74, students: 30 },
    { subject: "Geography", completed: 68, average: 71, students: 22 },
  ]

  const engagementData = [
    { name: "Highly Engaged", value: 45, color: "#15803d" },
    { name: "Moderately Engaged", value: 35, color: "#84cc16" },
    { name: "Low Engagement", value: 15, color: "#f59e0b" },
    { name: "Inactive", value: 5, color: "#ef4444" },
  ]

  const difficultyAnalysis = [
    { difficulty: "Easy", completed: 92, avgScore: 88, avgTime: 15 },
    { difficulty: "Medium", completed: 75, avgScore: 76, avgTime: 22 },
    { difficulty: "Hard", completed: 58, avgScore: 68, avgTime: 28 },
  ]

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Performance Analytics</h2>
          <p className="text-muted-foreground">Comprehensive insights into student learning patterns</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="quarter">This Quarter</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Completions</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">93</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Study Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">43m</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8%</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+3</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Improvement Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+15%</div>
            <p className="text-xs text-muted-foreground">Score improvement</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Learning Activity</CardTitle>
            <CardDescription>Daily lesson completions and average scores</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="completions" fill="#15803d" name="Completions" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Score Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Score Trends</CardTitle>
            <CardDescription>Average scores and time spent over the week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="avgScore" stroke="#15803d" strokeWidth={2} name="Avg Score" />
                <Line type="monotone" dataKey="timeSpent" stroke="#84cc16" strokeWidth={2} name="Time (min)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Subject Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Subject Performance</CardTitle>
            <CardDescription>Completion rates and average scores by subject</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectPerformance} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="subject" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="completed" fill="#15803d" name="Completion %" />
                <Bar dataKey="average" fill="#84cc16" name="Avg Score %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Engagement Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Student Engagement</CardTitle>
            <CardDescription>Distribution of student engagement levels</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={engagementData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry: any) => `${entry.name} ${(entry.percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {engagementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Difficulty Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Lesson Difficulty Analysis</CardTitle>
          <CardDescription>Performance metrics across different difficulty levels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {difficultyAnalysis.map((item) => (
              <div key={item.difficulty} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Badge
                    className={
                      item.difficulty === "Easy"
                        ? "bg-green-100 text-green-800"
                        : item.difficulty === "Medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                    }
                  >
                    {item.difficulty}
                  </Badge>
                  <div className="text-sm text-muted-foreground">Difficulty Level</div>
                </div>
                <div className="flex items-center gap-8 text-sm">
                  <div className="text-center">
                    <div className="font-semibold">{item.completed}%</div>
                    <div className="text-muted-foreground">Completion</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">{item.avgScore}%</div>
                    <div className="text-muted-foreground">Avg Score</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">{item.avgTime}m</div>
                    <div className="text-muted-foreground">Avg Time</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
