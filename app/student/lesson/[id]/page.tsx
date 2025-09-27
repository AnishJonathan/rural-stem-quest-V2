"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Star, Zap, CheckCircle, X, Lightbulb, RotateCcw, ChevronRight, Volume2 } from "lucide-react"
import Link from "next/link"
import { CircuitGame } from "@/components/games/circuit-game"
import { PlantGrowthGame } from "@/components/games/plant-growth-game"
import { WaterCycleGame } from "@/components/games/water-cycle-game"
import { FractionsGame } from "@/components/games/fractions-game"

interface LessonData {
  id: string
  title: string
  subject: string
  description: string
  difficulty: "easy" | "medium" | "hard"
  estimatedTime: number
  points: number
  objectives: string[]
  gameComponent: string
}

const lessonData: Record<string, LessonData> = {
  "circuit-basics": {
    id: "circuit-basics",
    title: "Light Up the Village",
    subject: "Physics",
    description: "Learn how electricity flows through circuits by helping light up a rural village.",
    difficulty: "easy",
    estimatedTime: 15,
    points: 150,
    objectives: [
      "Understand basic circuit components",
      "Learn about series and parallel circuits",
      "Apply knowledge to solve real-world problems",
    ],
    gameComponent: "CircuitGame",
  },
  "plant-growth": {
    id: "plant-growth",
    title: "Growing Green",
    subject: "Biology",
    description: "Discover what plants need to grow healthy and strong in different environments.",
    difficulty: "easy",
    estimatedTime: 20,
    points: 120,
    objectives: [
      "Identify plant growth requirements",
      "Understand photosynthesis basics",
      "Learn about different plant types",
    ],
    gameComponent: "PlantGrowthGame",
  },
  "water-cycle": {
    id: "water-cycle",
    title: "Journey of a Raindrop",
    subject: "Geography",
    description: "Follow a raindrop through its amazing journey in the water cycle.",
    difficulty: "medium",
    estimatedTime: 25,
    points: 200,
    objectives: [
      "Understand the water cycle stages",
      "Learn about evaporation and condensation",
      "Explore weather patterns",
    ],
    gameComponent: "WaterCycleGame",
  },
  "fractions-fun": {
    id: "fractions-fun",
    title: "Pizza Party Math",
    subject: "Mathematics",
    description: "Master fractions by sharing pizzas at a fun village celebration.",
    difficulty: "medium",
    estimatedTime: 18,
    points: 180,
    objectives: [
      "Understand fraction concepts",
      "Practice adding and subtracting fractions",
      "Apply fractions to real-life situations",
    ],
    gameComponent: "FractionsGame",
  },
}

export default function LessonPage({ params }: { params: { id: string } }) {
  const [gameStarted, setGameStarted] = useState(false)
  const [gameCompleted, setGameCompleted] = useState(false)
  const [score, setScore] = useState(0)
  const [stars, setStars] = useState(0)
  const [progress, setProgress] = useState(0)

  const lesson = lessonData[params.id]

  if (!lesson) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Lesson Not Found</CardTitle>
            <CardDescription>The requested lesson could not be found.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/student">
              <Button>Back to Dashboard</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleGameComplete = (finalScore: number) => {
    setScore(finalScore)
    setGameCompleted(true)

    // Calculate stars based on score
    if (finalScore >= 90) setStars(3)
    else if (finalScore >= 70) setStars(2)
    else if (finalScore >= 50) setStars(1)
    else setStars(0)

    // Save progress to offline storage
    // offlineStorage.saveProgress({...})
  }

  const renderGameComponent = () => {
    const gameProps = {
      onComplete: handleGameComplete,
      onProgress: setProgress,
    }

    switch (lesson.gameComponent) {
      case "CircuitGame":
        return <CircuitGame {...gameProps} />
      case "PlantGrowthGame":
        return <PlantGrowthGame {...gameProps} />
      case "WaterCycleGame":
        return <WaterCycleGame {...gameProps} />
      case "FractionsGame":
        return <FractionsGame {...gameProps} />
      default:
        return <div>Game component not found</div>
    }
  }

  if (gameCompleted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Lesson Complete!</CardTitle>
            <CardDescription>Great job on completing "{lesson.title}"</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Stars */}
            <div className="flex justify-center gap-1">
              {[1, 2, 3].map((star) => (
                <Star
                  key={star}
                  className={`w-8 h-8 ${star <= stars ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"}`}
                />
              ))}
            </div>

            {/* Score */}
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">{score}%</div>
              <div className="flex items-center justify-center gap-2 text-accent">
                <Zap className="w-4 h-4" />
                <span className="font-semibold">+{lesson.points} points earned!</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button onClick={() => window.location.reload()} variant="outline" className="w-full">
                <RotateCcw className="w-4 h-4 mr-2" />
                Play Again
              </Button>
              <Link href="/student">
                <Button className="w-full">
                  Continue Learning
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Link href="/student">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="font-semibold text-foreground">{lesson.title}</h1>
                <p className="text-sm text-muted-foreground">{lesson.subject}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl mb-2">{lesson.title}</CardTitle>
                      <CardDescription className="text-base">{lesson.description}</CardDescription>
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
                <CardContent className="space-y-6">
                  {/* Learning Objectives */}
                  <div>
                    <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-accent" />
                      What You'll Learn
                    </h3>
                    <ul className="space-y-2">
                      {lesson.objectives.map((objective, index) => (
                        <li key={index} className="flex items-start gap-2 text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {objective}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Lesson Preview */}
                  <div className="bg-muted/30 rounded-lg p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Lightbulb className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">Ready to Start?</h4>
                    <p className="text-muted-foreground mb-4">
                      This interactive lesson will guide you through hands-on activities and challenges.
                    </p>
                    <Button onClick={() => setGameStarted(true)} size="lg" className="gap-2">
                      <ChevronRight className="w-5 h-5" />
                      Start Lesson
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Lesson Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Lesson Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium">{lesson.estimatedTime} min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Points</span>
                    <span className="font-medium flex items-center gap-1">
                      <Zap className="w-4 h-4 text-accent" />
                      {lesson.points}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Subject</span>
                    <span className="font-medium">{lesson.subject}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Audio Support */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Volume2 className="w-5 h-5 text-accent" />
                    Audio Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    Listen to instructions and explanations in your preferred language.
                  </p>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Enable Audio Guide
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Game Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/student">
                <Button variant="ghost" size="sm">
                  <X className="w-4 h-4" />
                </Button>
              </Link>
              <div>
                <h1 className="font-semibold text-foreground">{lesson.title}</h1>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{lesson.subject}</span>
                  <span>•</span>
                  <span>{Math.round(progress)}% complete</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Progress value={progress} className="w-32 h-2" />
              <div className="flex items-center gap-1 text-accent">
                <Zap className="w-4 h-4" />
                <span className="font-semibold">{lesson.points}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Game Content */}
      <div className="flex-1">{renderGameComponent()}</div>
    </div>
  )
}
