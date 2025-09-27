"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Star, Clock, TrendingUp, TrendingDown, MessageCircle } from "lucide-react"

interface Student {
  id: string
  name: string
  grade: number
  totalLessons: number
  completedLessons: number
  averageScore: number
  timeSpent: number
  lastActive: string
  badges: number
  streak: number
  status: "excellent" | "good" | "needs-attention" | "inactive"
  subjects: {
    physics: number
    biology: number
    mathematics: number
    geography: number
  }
}

export function StudentProgress() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const [filterStatus, setFilterStatus] = useState("all")

  const students: Student[] = [
    {
      id: "1",
      name: "Priya Sharma",
      grade: 7,
      totalLessons: 20,
      completedLessons: 18,
      averageScore: 92,
      timeSpent: 450,
      lastActive: "2 hours ago",
      badges: 8,
      streak: 12,
      status: "excellent",
      subjects: { physics: 95, biology: 88, mathematics: 92, geography: 90 },
    },
    {
      id: "2",
      name: "Raj Kumar",
      grade: 6,
      totalLessons: 15,
      completedLessons: 12,
      averageScore: 78,
      timeSpent: 320,
      lastActive: "1 day ago",
      badges: 5,
      streak: 7,
      status: "good",
      subjects: { physics: 82, biology: 75, mathematics: 80, geography: 76 },
    },
    {
      id: "3",
      name: "Anita Mehta",
      grade: 8,
      totalLessons: 25,
      completedLessons: 15,
      averageScore: 65,
      timeSpent: 280,
      lastActive: "3 hours ago",
      badges: 3,
      streak: 3,
      status: "needs-attention",
      subjects: { physics: 60, biology: 70, mathematics: 58, geography: 72 },
    },
    {
      id: "4",
      name: "Vikram Patel",
      grade: 7,
      totalLessons: 20,
      completedLessons: 16,
      averageScore: 85,
      timeSpent: 380,
      lastActive: "5 hours ago",
      badges: 6,
      streak: 9,
      status: "good",
      subjects: { physics: 88, biology: 82, mathematics: 85, geography: 85 },
    },
    {
      id: "5",
      name: "Sunita Yadav",
      grade: 6,
      totalLessons: 15,
      completedLessons: 8,
      averageScore: 55,
      timeSpent: 180,
      lastActive: "1 week ago",
      badges: 2,
      streak: 0,
      status: "inactive",
      subjects: { physics: 50, biology: 60, mathematics: 52, geography: 58 },
    },
    {
      id: "6",
      name: "Arjun Singh",
      grade: 8,
      totalLessons: 25,
      completedLessons: 22,
      averageScore: 88,
      timeSpent: 520,
      lastActive: "1 hour ago",
      badges: 9,
      streak: 15,
      status: "excellent",
      subjects: { physics: 90, biology: 85, mathematics: 88, geography: 89 },
    },
  ]

  const getStatusColor = (status: Student["status"]) => {
    switch (status) {
      case "excellent":
        return "bg-green-100 text-green-800 border-green-200"
      case "good":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "needs-attention":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "inactive":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: Student["status"]) => {
    switch (status) {
      case "excellent":
        return <TrendingUp className="w-3 h-3" />
      case "good":
        return <Star className="w-3 h-3" />
      case "needs-attention":
        return <Clock className="w-3 h-3" />
      case "inactive":
        return <TrendingDown className="w-3 h-3" />
    }
  }

  const filteredStudents = students
    .filter((student) => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = filterStatus === "all" || student.status === filterStatus
      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "score":
          return b.averageScore - a.averageScore
        case "progress":
          return b.completedLessons / b.totalLessons - a.completedLessons / a.totalLessons
        case "activity":
          return new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime()
        default:
          return 0
      }
    })

  return (
    <div className="space-y-6">
      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Student Progress Tracking</CardTitle>
          <CardDescription>Monitor individual student performance and engagement</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="score">Average Score</SelectItem>
                <SelectItem value="progress">Progress</SelectItem>
                <SelectItem value="activity">Last Activity</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Students</SelectItem>
                <SelectItem value="excellent">Excellent</SelectItem>
                <SelectItem value="good">Good</SelectItem>
                <SelectItem value="needs-attention">Needs Attention</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Student List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {student.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{student.name}</CardTitle>
                    <CardDescription>
                      Grade {student.grade} • {student.lastActive}
                    </CardDescription>
                  </div>
                </div>
                <Badge className={`${getStatusColor(student.status)} flex items-center gap-1`}>
                  {getStatusIcon(student.status)}
                  {student.status.replace("-", " ")}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress Overview */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Lesson Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {student.completedLessons}/{student.totalLessons}
                  </span>
                </div>
                <Progress value={(student.completedLessons / student.totalLessons) * 100} className="h-2" />
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-primary">{student.averageScore}%</div>
                  <div className="text-xs text-muted-foreground">Avg Score</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-accent">{student.streak}</div>
                  <div className="text-xs text-muted-foreground">Day Streak</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-secondary">{student.badges}</div>
                  <div className="text-xs text-muted-foreground">Badges</div>
                </div>
              </div>

              {/* Subject Performance */}
              <div>
                <h4 className="text-sm font-medium mb-2">Subject Performance</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span>Physics</span>
                    <Badge variant="outline">{student.subjects.physics}%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Biology</span>
                    <Badge variant="outline">{student.subjects.biology}%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Math</span>
                    <Badge variant="outline">{student.subjects.mathematics}%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Geography</span>
                    <Badge variant="outline">{student.subjects.geography}%</Badge>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">No students found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
