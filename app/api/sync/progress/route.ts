import { type NextRequest, NextResponse } from "next/server"

export const dynamic = 'force-dynamic'

interface StudentProgress {
  id: string
  studentId: string
  lessonId: string
  grade: number
  subject: string
  score: number
  completed: boolean
  timeSpent: number
  timestamp: number
  synced: boolean
}

interface SyncRequest {
  progress: StudentProgress[]
}

// In a real app, this would connect to a database
const progressDatabase: StudentProgress[] = []

export async function POST(request: NextRequest) {
  try {
    const body: SyncRequest = await request.json()
    const { progress } = body

    console.log(`[API] Received ${progress.length} progress records for sync`)

    // Validate the progress data
    const validProgress = progress.filter((p) => {
      return (
        p.id &&
        p.studentId &&
        p.lessonId &&
        typeof p.score === "number" &&
        typeof p.timeSpent === "number" &&
        typeof p.timestamp === "number"
      )
    })

    if (validProgress.length !== progress.length) {
      console.warn(`[API] ${progress.length - validProgress.length} invalid progress records filtered out`)
    }

    // Simulate database operations
    for (const progressItem of validProgress) {
      const existingIndex = progressDatabase.findIndex(
        (p) => p.studentId === progressItem.studentId && p.lessonId === progressItem.lessonId,
      )

      if (existingIndex >= 0) {
        // Update existing record if newer
        if (progressItem.timestamp > progressDatabase[existingIndex].timestamp) {
          progressDatabase[existingIndex] = { ...progressItem, synced: true }
          console.log(`[API] Updated progress for student ${progressItem.studentId}, lesson ${progressItem.lessonId}`)
        }
      } else {
        // Add new record
        progressDatabase.push({ ...progressItem, synced: true })
        console.log(`[API] Added new progress for student ${progressItem.studentId}, lesson ${progressItem.lessonId}`)
      }
    }

    // Return success response
    return NextResponse.json({
      success: true,
      syncedCount: validProgress.length,
      message: `Successfully synced ${validProgress.length} progress records`,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error("[API] Error syncing progress:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to sync progress data",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const studentId = searchParams.get("studentId")
    const lessonId = searchParams.get("lessonId")
    const since = searchParams.get("since")

    let filteredProgress = progressDatabase

    // Filter by student ID if provided
    if (studentId) {
      filteredProgress = filteredProgress.filter((p) => p.studentId === studentId)
    }

    // Filter by lesson ID if provided
    if (lessonId) {
      filteredProgress = filteredProgress.filter((p) => p.lessonId === lessonId)
    }

    // Filter by timestamp if provided
    if (since) {
      const sinceTimestamp = Number.parseInt(since)
      filteredProgress = filteredProgress.filter((p) => p.timestamp > sinceTimestamp)
    }

    return NextResponse.json({
      success: true,
      progress: filteredProgress,
      count: filteredProgress.length,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error("[API] Error fetching progress:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch progress data",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
