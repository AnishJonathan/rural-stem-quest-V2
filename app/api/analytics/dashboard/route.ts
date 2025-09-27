import { type NextRequest, NextResponse } from "next/server"

export const dynamic = 'force-dynamic'

interface DashboardData {
  totalStudents: number
  activeStudents: number
  lessonsCompleted: number
  averageScore: number
  weeklyProgress: Array<{
    day: string
    completions: number
    avgScore: number
    timeSpent: number
  }>
  subjectPerformance: Array<{
    subject: string
    completed: number
    average: number
    students: number
  }>
  strugglingStudents: Array<{
    id: string
    name: string
    grade: number
    averageScore: number
    lessonsCompleted: number
  }>
  topPerformers: Array<{
    id: string
    name: string
    grade: number
    averageScore: number
    lessonsCompleted: number
  }>
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const teacherId = searchParams.get("teacherId") || "default"
    const timeRange = searchParams.get("timeRange") || "week"

    // Simulate fetching dashboard data from database
    const dashboardData: DashboardData = {
      totalStudents: 32,
      activeStudents: 28,
      lessonsCompleted: 156,
      averageScore: 78,
      weeklyProgress: [
        { day: "Mon", completions: 12, avgScore: 78, timeSpent: 45 },
        { day: "Tue", completions: 15, avgScore: 82, timeSpent: 52 },
        { day: "Wed", completions: 18, avgScore: 85, timeSpent: 48 },
        { day: "Thu", completions: 14, avgScore: 79, timeSpent: 41 },
        { day: "Fri", completions: 20, avgScore: 88, timeSpent: 55 },
        { day: "Sat", completions: 8, avgScore: 75, timeSpent: 32 },
        { day: "Sun", completions: 6, avgScore: 73, timeSpent: 28 },
      ],
      subjectPerformance: [
        { subject: "Physics", completed: 85, average: 82, students: 28 },
        { subject: "Biology", completed: 78, average: 76, students: 25 },
        { subject: "Mathematics", completed: 72, average: 74, students: 30 },
        { subject: "Geography", completed: 68, average: 71, students: 22 },
      ],
      strugglingStudents: [
        { id: "3", name: "Anita Mehta", grade: 8, averageScore: 65, lessonsCompleted: 15 },
        { id: "5", name: "Sunita Yadav", grade: 6, averageScore: 55, lessonsCompleted: 8 },
      ],
      topPerformers: [
        { id: "1", name: "Priya Sharma", grade: 7, averageScore: 92, lessonsCompleted: 18 },
        { id: "6", name: "Arjun Singh", grade: 8, averageScore: 88, lessonsCompleted: 22 },
        { id: "4", name: "Vikram Patel", grade: 7, averageScore: 85, lessonsCompleted: 16 },
      ],
    }

    console.log(`[API] Returning dashboard data for teacher ${teacherId}`)

    return NextResponse.json({
      success: true,
      data: dashboardData,
      timestamp: Date.now(),
      timeRange,
    })
  } catch (error) {
    console.error("[API] Error fetching dashboard data:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch dashboard data",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
