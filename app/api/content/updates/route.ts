import { type NextRequest, NextResponse } from "next/server"

export const dynamic = 'force-dynamic'

interface LessonContent {
  id: string
  title: string
  subject: string
  grade: number
  version: number
  content: any
  lastUpdated: number
}

// Sample lesson content updates
const lessonUpdates: LessonContent[] = [
  {
    id: "circuit-basics",
    title: "Light Up the Village",
    subject: "Physics",
    grade: 7,
    version: 2,
    content: {
      description: "Learn how electricity flows through circuits by helping light up a rural village.",
      objectives: [
        "Understand basic circuit components",
        "Learn about series and parallel circuits",
        "Apply knowledge to solve real-world problems",
      ],
      gameData: {
        levels: 3,
        components: ["battery", "bulb", "wire"],
        hints: ["Connect positive to negative", "Series circuits share current", "Parallel circuits share voltage"],
      },
    },
    lastUpdated: Date.now() - 86400000, // 1 day ago
  },
  {
    id: "plant-growth",
    title: "Growing Green",
    subject: "Biology",
    grade: 6,
    version: 1,
    content: {
      description: "Discover what plants need to grow healthy and strong in different environments.",
      objectives: [
        "Identify plant growth requirements",
        "Understand photosynthesis basics",
        "Learn about different plant types",
      ],
      gameData: {
        resources: ["water", "sunlight", "nutrients"],
        stages: ["seed", "sprout", "sapling", "mature"],
        facts: [
          "Plants need water, sunlight, and nutrients to grow healthy",
          "Photosynthesis is how plants make food from sunlight",
          "Water helps transport nutrients throughout the plant",
        ],
      },
    },
    lastUpdated: Date.now() - 172800000, // 2 days ago
  },
]

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const since = searchParams.get("since")
    const grade = searchParams.get("grade")
    const subject = searchParams.get("subject")

    let filteredUpdates = lessonUpdates

    // Filter by timestamp if provided
    if (since) {
      const sinceTimestamp = Number.parseInt(since)
      filteredUpdates = filteredUpdates.filter((lesson) => lesson.lastUpdated > sinceTimestamp)
    }

    // Filter by grade if provided
    if (grade) {
      const gradeNum = Number.parseInt(grade)
      filteredUpdates = filteredUpdates.filter((lesson) => lesson.grade === gradeNum)
    }

    // Filter by subject if provided
    if (subject) {
      filteredUpdates = filteredUpdates.filter((lesson) => lesson.subject.toLowerCase() === subject.toLowerCase())
    }

    console.log(`[API] Returning ${filteredUpdates.length} content updates`)

    return NextResponse.json({
      success: true,
      lessons: filteredUpdates,
      count: filteredUpdates.length,
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error("[API] Error fetching content updates:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch content updates",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
