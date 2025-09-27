"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cloud, Droplets, Sun, Waves, ArrowUp, ArrowDown, CheckCircle } from "lucide-react"

interface WaterCycleGameProps {
  onComplete: (score: number) => void
  onProgress: (progress: number) => void
}

interface WaterDroplet {
  id: string
  stage: "ocean" | "evaporation" | "cloud" | "precipitation" | "collection"
  position: { x: number; y: number }
  moving: boolean
}

export function WaterCycleGame({ onComplete, onProgress }: WaterCycleGameProps) {
  const [droplet, setDroplet] = useState<WaterDroplet>({
    id: "main-droplet",
    stage: "ocean",
    position: { x: 50, y: 80 },
    moving: false,
  })

  const [currentStep, setCurrentStep] = useState(0)
  const [score, setScore] = useState(0)
  const [gameMessage, setGameMessage] = useState("Click on the sun to start evaporation!")
  const [completedSteps, setCompletedSteps] = useState<string[]>([])

  const steps = [
    {
      id: "evaporation",
      title: "Evaporation",
      description: "The sun heats water, turning it into water vapor that rises into the sky",
      action: "Click the sun to evaporate water",
      icon: Sun,
      color: "text-yellow-500",
    },
    {
      id: "condensation",
      title: "Condensation",
      description: "Water vapor cools and forms tiny droplets in clouds",
      action: "Click the cloud to condense water vapor",
      icon: Cloud,
      color: "text-gray-500",
    },
    {
      id: "precipitation",
      title: "Precipitation",
      description: "Water droplets in clouds become heavy and fall as rain",
      action: "Click the cloud to make it rain",
      icon: Droplets,
      color: "text-blue-500",
    },
    {
      id: "collection",
      title: "Collection",
      description: "Rain water flows back to rivers, lakes, and oceans",
      action: "Click the ocean to collect water",
      icon: Waves,
      color: "text-blue-600",
    },
  ]

  const currentStepData = steps[currentStep]

  useEffect(() => {
    onProgress((currentStep / steps.length) * 100)
  }, [currentStep, onProgress])

  const handleStepAction = () => {
    if (droplet.moving) return

    setDroplet((prev) => ({ ...prev, moving: true }))
    setScore((prev) => prev + 25)

    setTimeout(() => {
      setDroplet((prev) => {
        let newStage = prev.stage
        let newPosition = prev.position

        switch (currentStep) {
          case 0: // Evaporation
            newStage = "evaporation"
            newPosition = { x: 50, y: 40 }
            setGameMessage("Great! The water is evaporating and rising as water vapor!")
            break
          case 1: // Condensation
            newStage = "cloud"
            newPosition = { x: 50, y: 20 }
            setGameMessage("Perfect! Water vapor has condensed into cloud droplets!")
            break
          case 2: // Precipitation
            newStage = "precipitation"
            newPosition = { x: 50, y: 60 }
            setGameMessage("Excellent! The rain is falling from the clouds!")
            break
          case 3: // Collection
            newStage = "collection"
            newPosition = { x: 50, y: 80 }
            setGameMessage("Amazing! The water cycle is complete!")
            break
        }

        return { ...prev, stage: newStage, position: newPosition, moving: false }
      })

      setCompletedSteps((prev) => [...prev, currentStepData.id])

      setTimeout(() => {
        if (currentStep < steps.length - 1) {
          setCurrentStep((prev) => prev + 1)
        } else {
          // Game complete
          const finalScore = Math.min(100, score + 25)
          setTimeout(() => onComplete(finalScore), 1000)
        }
      }, 1500)
    }, 1000)
  }

  const resetGame = () => {
    setDroplet({
      id: "main-droplet",
      stage: "ocean",
      position: { x: 50, y: 80 },
      moving: false,
    })
    setCurrentStep(0)
    setScore(0)
    setCompletedSteps([])
    setGameMessage("Click on the sun to start evaporation!")
  }

  const getDropletEmoji = () => {
    switch (droplet.stage) {
      case "ocean":
        return "💧"
      case "evaporation":
        return "💨"
      case "cloud":
        return "☁️"
      case "precipitation":
        return "🌧️"
      case "collection":
        return "💧"
      default:
        return "💧"
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Game Header */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-500" />
                Journey of a Raindrop
              </CardTitle>
              <CardDescription className="mt-1">{gameMessage}</CardDescription>
            </div>
            <Badge variant="secondary">Score: {score}</Badge>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Water Cycle Visualization */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Water Cycle Scene</CardTitle>
              <CardDescription>Follow the water droplet through its journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative bg-gradient-to-b from-blue-200 via-blue-100 to-green-200 rounded-lg h-80 overflow-hidden">
                {/* Sky */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-blue-300 to-blue-200"></div>

                {/* Sun */}
                <button
                  onClick={currentStep === 0 ? handleStepAction : undefined}
                  className={`absolute top-4 right-4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
                    currentStep === 0 ? "animate-pulse cursor-pointer" : "cursor-default"
                  }`}
                  disabled={droplet.moving || currentStep !== 0}
                >
                  <Sun className="w-6 h-6 text-yellow-800" />
                </button>

                {/* Cloud */}
                <button
                  onClick={currentStep === 1 || currentStep === 2 ? handleStepAction : undefined}
                  className={`absolute top-8 left-1/2 transform -translate-x-1/2 w-16 h-10 bg-gray-300 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
                    currentStep === 1 || currentStep === 2 ? "animate-pulse cursor-pointer" : "cursor-default"
                  }`}
                  disabled={droplet.moving || (currentStep !== 1 && currentStep !== 2)}
                >
                  <Cloud className="w-8 h-8 text-gray-600" />
                </button>

                {/* Mountains */}
                <div className="absolute bottom-16 left-4 w-0 h-0 border-l-8 border-r-8 border-b-16 border-l-transparent border-r-transparent border-b-green-600"></div>
                <div className="absolute bottom-16 left-8 w-0 h-0 border-l-6 border-r-6 border-b-12 border-l-transparent border-r-transparent border-b-green-700"></div>

                {/* Ocean */}
                <button
                  onClick={currentStep === 3 ? handleStepAction : undefined}
                  className={`absolute bottom-0 left-0 right-0 h-16 bg-blue-400 flex items-center justify-center transition-all hover:bg-blue-500 ${
                    currentStep === 3 ? "animate-pulse cursor-pointer" : "cursor-default"
                  }`}
                  disabled={droplet.moving || currentStep !== 3}
                >
                  <Waves className="w-8 h-8 text-blue-800" />
                </button>

                {/* Water Droplet */}
                <div
                  className={`absolute text-2xl transition-all duration-1000 transform -translate-x-1/2 -translate-y-1/2 ${
                    droplet.moving ? "scale-125" : "scale-100"
                  }`}
                  style={{
                    left: `${droplet.position.x}%`,
                    top: `${droplet.position.y}%`,
                  }}
                >
                  {getDropletEmoji()}
                </div>

                {/* Arrows showing movement */}
                {droplet.moving && (
                  <>
                    {currentStep === 0 && (
                      <ArrowUp className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-yellow-600 animate-bounce" />
                    )}
                    {currentStep === 2 && (
                      <ArrowDown className="absolute left-1/2 top-1/3 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-blue-600 animate-bounce" />
                    )}
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Controls & Info */}
        <div className="space-y-4">
          {/* Current Step */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <currentStepData.icon className={`w-5 h-5 ${currentStepData.color}`} />
                {currentStepData.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">{currentStepData.description}</p>
              <Button
                onClick={handleStepAction}
                disabled={droplet.moving}
                className="w-full"
                variant={droplet.moving ? "secondary" : "default"}
              >
                {droplet.moving ? "Moving..." : currentStepData.action}
              </Button>
            </CardContent>
          </Card>

          {/* Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        completedSteps.includes(step.id)
                          ? "bg-green-500 text-white"
                          : index === currentStep
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {completedSteps.includes(step.id) ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <step.icon className="w-4 h-4" />
                      )}
                    </div>
                    <span
                      className={`text-sm ${
                        completedSteps.includes(step.id) ? "text-green-600 font-medium" : "text-muted-foreground"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Learning Facts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Water Cycle Facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>🌊 97% of Earth's water is in oceans</p>
              <p>☀️ The sun provides energy for the water cycle</p>
              <p>☁️ Clouds can hold millions of water droplets</p>
              <p>🌧️ Rain helps plants grow and fills rivers</p>
              <p>♻️ The water cycle has been happening for billions of years!</p>
            </CardContent>
          </Card>

          {/* Reset */}
          <Button onClick={resetGame} variant="outline" className="w-full bg-transparent">
            Start Over
          </Button>
        </div>
      </div>
    </div>
  )
}
