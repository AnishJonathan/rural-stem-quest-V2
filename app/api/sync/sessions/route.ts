import { type NextRequest, NextResponse } from "next/server"

export const dynamic = 'force-dynamic'

interface GameSession {
  id: string
  studentId: string
  lessonId: string
  startTime: number
  endTime?: number
  interactions: any[]
  finalScore?: number
  synced: boolean
}

interface SyncRequest {
  sessions: GameSession[]
}

// In a real app, this would connect to a database
const sessionsDatabase: GameSession[] = []

export async function POST(request: NextRequest) {
  try {
    const body: SyncRequest = await request.json()
    const { sessions } = body

    console.log(`[API] Received ${sessions.length} game sessions for sync`)

    // Validate the session data
    const validSessions = sessions.filter((s) => {
      return s.id && s.studentId && s.lessonId && typeof s.startTime === "number"
    })

    if (validSessions.length !== sessions.length) {
      console.warn(`[API] ${sessions.length - validSessions.length} invalid session records filtered out`)
    }

    // Simulate database operations
    for (const session of validSessions) {
      const existingIndex = sessionsDatabase.findIndex((s) => s.id === session.id)

      if (existingIndex >= 0) {
        // Update existing session
        sessionsDatabase[existingIndex] = { ...session, synced: true }
        console.log(`[API] Updated session ${session.id}`)
      } else {
        // Add new session
        sessionsDatabase.push({ ...session, synced: true })
        console.log(`[API] Added new session ${session.id}`)
      }
    }

    return NextResponse.json({
      success: true,
      syncedCount: validSessions.length,
      message: `Successfully synced ${validSessions.length} game sessions`,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error("[API] Error syncing sessions:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to sync session data",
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

    let filteredSessions = sessionsDatabase

    if (studentId) {
      filteredSessions = filteredSessions.filter((s) => s.studentId === studentId)
    }

    if (lessonId) {
      filteredSessions = filteredSessions.filter((s) => s.lessonId === lessonId)
    }

    return NextResponse.json({
      success: true,
      sessions: filteredSessions,
      count: filteredSessions.length,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error("[API] Error fetching sessions:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch session data",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
