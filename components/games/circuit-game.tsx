"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, Battery, Zap, CheckCircle, RotateCcw } from "lucide-react"

interface CircuitGameProps {
  onComplete: (score: number) => void
  onProgress: (progress: number) => void
}

interface CircuitComponent {
  id: string
  type: "battery" | "bulb" | "wire"
  position: { x: number; y: number }
  connected: boolean
  powered: boolean
}

export function CircuitGame({ onComplete, onProgress }: CircuitGameProps) {
  const [currentLevel, setCurrentLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [components, setComponents] = useState<CircuitComponent[]>([])
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string>("")
  const [showHint, setShowHint] = useState(false)

  const levels = [
    {
      id: 1,
      title: "Light One Bulb",
      description: "Connect the battery to the bulb to light up the house",
      target: "Connect 1 bulb to the battery",
      components: [
        { id: "battery1", type: "battery" as const, position: { x: 100, y: 200 }, connected: false, powered: true },
        { id: "bulb1", type: "bulb" as const, position: { x: 300, y: 200 }, connected: false, powered: false },
      ],
      hint: "Drag wires to connect the positive terminal of the battery to the bulb, then back to the negative terminal.",
    },
    {
      id: 2,
      title: "Series Circuit",
      description: "Light up two bulbs in series",
      target: "Connect 2 bulbs in series",
      components: [
        { id: "battery1", type: "battery" as const, position: { x: 100, y: 200 }, connected: false, powered: true },
        { id: "bulb1", type: "bulb" as const, position: { x: 250, y: 150 }, connected: false, powered: false },
        { id: "bulb2", type: "bulb" as const, position: { x: 250, y: 250 }, connected: false, powered: false },
      ],
      hint: "In a series circuit, electricity flows through one bulb, then the other, then back to the battery.",
    },
    {
      id: 3,
      title: "Parallel Circuit",
      description: "Create a parallel circuit to light bulbs independently",
      target: "Connect 2 bulbs in parallel",
      components: [
        { id: "battery1", type: "battery" as const, position: { x: 100, y: 200 }, connected: false, powered: true },
        { id: "bulb1", type: "bulb" as const, position: { x: 300, y: 150 }, connected: false, powered: false },
        { id: "bulb2", type: "bulb" as const, position: { x: 300, y: 250 }, connected: false, powered: false },
      ],
      hint: "In parallel circuits, each bulb gets its own path to the battery.",
    },
  ]

  const currentLevelData = levels[currentLevel - 1]

  useEffect(() => {
    if (currentLevelData) {
      setComponents(currentLevelData.components)
      onProgress((currentLevel - 1) * 33.33)
    }
  }, [currentLevel, onProgress])

  const handleComponentClick = (componentId: string) => {
    setSelectedComponent(componentId)
  }

  const handleWireConnection = () => {
    // Simulate wire connection logic
    const updatedComponents = components.map((comp) => {
      if (comp.type === "bulb") {
        return { ...comp, connected: true, powered: true }
      }
      return comp
    })

    setComponents(updatedComponents)
    setScore(score + 20)
    setFeedback("Great! The circuit is complete!")

    // Check if level is complete
    const allBulbsPowered = updatedComponents.filter((c) => c.type === "bulb").every((c) => c.powered)

    if (allBulbsPowered) {
      setTimeout(() => {
        if (currentLevel < levels.length) {
          setCurrentLevel(currentLevel + 1)
          setFeedback("")
        } else {
          // Game complete
          const finalScore = Math.min(100, score + 40)
          onComplete(finalScore)
        }
      }, 2000)
    }
  }

  const resetLevel = () => {
    setComponents(currentLevelData.components)
    setSelectedComponent(null)
    setFeedback("")
    setShowHint(false)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Level Header */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" />
                Level {currentLevel}: {currentLevelData.title}
              </CardTitle>
              <CardDescription className="mt-1">{currentLevelData.description}</CardDescription>
            </div>
            <Badge variant="secondary">Score: {score}</Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Game Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Circuit Canvas */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Circuit Builder</CardTitle>
              <CardDescription>Click components and drag wires to build your circuit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative bg-muted/20 rounded-lg p-4 h-80 border-2 border-dashed border-muted-foreground/20">
                {/* Circuit Components */}
                {components.map((component) => (
                  <div
                    key={component.id}
                    className={`absolute cursor-pointer transition-all hover:scale-110 ${
                      selectedComponent === component.id ? "ring-2 ring-primary" : ""
                    }`}
                    style={{
                      left: component.position.x,
                      top: component.position.y,
                      transform: "translate(-50%, -50%)",
                    }}
                    onClick={() => handleComponentClick(component.id)}
                  >
                    {component.type === "battery" && (
                      <div className="w-12 h-8 bg-red-500 rounded flex items-center justify-center">
                        <Battery className="w-6 h-6 text-white" />
                      </div>
                    )}
                    {component.type === "bulb" && (
                      <div
                        className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${
                          component.powered
                            ? "bg-yellow-400 border-yellow-500 shadow-lg shadow-yellow-400/50"
                            : "bg-gray-300 border-gray-400"
                        }`}
                      >
                        <Lightbulb className={`w-5 h-5 ${component.powered ? "text-white" : "text-gray-600"}`} />
                      </div>
                    )}
                  </div>
                ))}

                {/* Connection Button */}
                <div className="absolute bottom-4 right-4">
                  <Button onClick={handleWireConnection} disabled={!selectedComponent}>
                    Connect Wire
                  </Button>
                </div>
              </div>

              {/* Feedback */}
              {feedback && (
                <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-green-800">{feedback}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Controls & Info */}
        <div className="space-y-4">
          {/* Objective */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Objective</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{currentLevelData.target}</p>
            </CardContent>
          </Card>

          {/* Hint */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {!showHint ? (
                <Button variant="outline" onClick={() => setShowHint(true)} className="w-full">
                  Show Hint
                </Button>
              ) : (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">{currentLevelData.hint}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" onClick={resetLevel} className="w-full gap-2 bg-transparent">
                <RotateCcw className="w-4 h-4" />
                Reset Level
              </Button>
            </CardContent>
          </Card>

          {/* Components Legend */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Components</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-6 bg-red-500 rounded flex items-center justify-center">
                  <Battery className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm">Battery (Power Source)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gray-300 border-2 border-gray-400 rounded-full flex items-center justify-center">
                  <Lightbulb className="w-3 h-3 text-gray-600" />
                </div>
                <span className="text-sm">Light Bulb</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
