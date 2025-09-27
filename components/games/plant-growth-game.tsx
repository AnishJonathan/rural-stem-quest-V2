"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Droplets, Sun, Sprout, Leaf, CheckCircle } from "lucide-react"

interface PlantGrowthGameProps {
  onComplete: (score: number) => void
  onProgress: (progress: number) => void
}

interface PlantState {
  water: number
  sunlight: number
  nutrients: number
  growth: number
  health: number
  stage: "seed" | "sprout" | "sapling" | "mature"
}

export function PlantGrowthGame({ onComplete, onProgress }: PlantGrowthGameProps) {
  const [plant, setPlant] = useState<PlantState>({
    water: 50,
    sunlight: 50,
    nutrients: 50,
    growth: 0,
    health: 100,
    stage: "seed",
  })

  const [day, setDay] = useState(1)
  const [score, setScore] = useState(0)
  const [gameMessage, setGameMessage] = useState("Welcome to your garden! Take care of your plant to help it grow.")
  const [isGameComplete, setIsGameComplete] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setPlant((prev) => {
        const newPlant = { ...prev }

        // Decrease resources over time
        newPlant.water = Math.max(0, prev.water - 5)
        newPlant.sunlight = Math.max(0, prev.sunlight - 3)
        newPlant.nutrients = Math.max(0, prev.nutrients - 2)

        // Calculate health based on resources
        const resourceAverage = (newPlant.water + newPlant.sunlight + newPlant.nutrients) / 3
        newPlant.health = Math.min(100, Math.max(0, resourceAverage))

        // Growth depends on health
        if (newPlant.health > 60) {
          newPlant.growth = Math.min(100, prev.growth + 2)
        } else if (newPlant.health < 30) {
          newPlant.growth = Math.max(0, prev.growth - 1)
        }

        // Update growth stage
        if (newPlant.growth >= 75) newPlant.stage = "mature"
        else if (newPlant.growth >= 50) newPlant.stage = "sapling"
        else if (newPlant.growth >= 25) newPlant.stage = "sprout"
        else newPlant.stage = "seed"

        return newPlant
      })

      // Update progress
      onProgress((plant.growth / 100) * 100)

      // Check win condition
      if (plant.stage === "mature" && !isGameComplete) {
        setIsGameComplete(true)
        const finalScore = Math.min(100, score + plant.health)
        setTimeout(() => onComplete(finalScore), 1000)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [plant.growth, plant.stage, score, isGameComplete, onComplete, onProgress])

  const addWater = () => {
    setPlant((prev) => ({
      ...prev,
      water: Math.min(100, prev.water + 20),
    }))
    setScore((prev) => prev + 5)
    setGameMessage("You watered the plant! Plants need water to transport nutrients.")
  }

  const addSunlight = () => {
    setPlant((prev) => ({
      ...prev,
      sunlight: Math.min(100, prev.sunlight + 25),
    }))
    setScore((prev) => prev + 5)
    setGameMessage("The plant is getting sunlight! Sunlight helps plants make food through photosynthesis.")
  }

  const addNutrients = () => {
    setPlant((prev) => ({
      ...prev,
      nutrients: Math.min(100, prev.nutrients + 15),
    }))
    setScore((prev) => prev + 5)
    setGameMessage("You added nutrients to the soil! Plants need minerals to grow strong.")
  }

  const nextDay = () => {
    setDay((prev) => prev + 1)
    setGameMessage(`Day ${day + 1}: Keep taking care of your plant!`)
  }

  const getPlantEmoji = () => {
    switch (plant.stage) {
      case "seed":
        return "🌱"
      case "sprout":
        return "🌿"
      case "sapling":
        return "🌳"
      case "mature":
        return "🌲"
      default:
        return "🌱"
    }
  }

  const getHealthColor = () => {
    if (plant.health >= 70) return "text-green-600"
    if (plant.health >= 40) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Game Header */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sprout className="w-5 h-5 text-green-600" />
                Growing Green - Day {day}
              </CardTitle>
              <CardDescription className="mt-1">{gameMessage}</CardDescription>
            </div>
            <Badge variant="secondary">Score: {score}</Badge>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plant Display */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Your Plant</CardTitle>
              <CardDescription>Watch your plant grow as you take care of it</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="text-8xl mb-4">{getPlantEmoji()}</div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plant.stage.charAt(0).toUpperCase() + plant.stage.slice(1)} Plant
                </h3>
                <div className="flex items-center justify-center gap-4 text-sm">
                  <span className={`font-semibold ${getHealthColor()}`}>Health: {Math.round(plant.health)}%</span>
                  <span className="text-primary font-semibold">Growth: {Math.round(plant.growth)}%</span>
                </div>

                {/* Growth Progress */}
                <div className="mt-4 max-w-md mx-auto">
                  <Progress value={plant.growth} className="h-3" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Seed</span>
                    <span>Sprout</span>
                    <span>Sapling</span>
                    <span>Mature</span>
                  </div>
                </div>

                {isGameComplete && (
                  <div className="mt-6 p-4 bg-green-100 border border-green-300 rounded-lg">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-green-800 font-semibold">Congratulations! Your plant is fully grown!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          {/* Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Plant Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Water */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">Water</span>
                  </div>
                  <span className="text-sm font-medium">{Math.round(plant.water)}%</span>
                </div>
                <Progress value={plant.water} className="h-2" />
                <Button onClick={addWater} size="sm" className="w-full mt-2" disabled={plant.water >= 100}>
                  Add Water
                </Button>
              </div>

              {/* Sunlight */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm">Sunlight</span>
                  </div>
                  <span className="text-sm font-medium">{Math.round(plant.sunlight)}%</span>
                </div>
                <Progress value={plant.sunlight} className="h-2" />
                <Button onClick={addSunlight} size="sm" className="w-full mt-2" disabled={plant.sunlight >= 100}>
                  Add Sunlight
                </Button>
              </div>

              {/* Nutrients */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Leaf className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Nutrients</span>
                  </div>
                  <span className="text-sm font-medium">{Math.round(plant.nutrients)}%</span>
                </div>
                <Progress value={plant.nutrients} className="h-2" />
                <Button onClick={addNutrients} size="sm" className="w-full mt-2" disabled={plant.nutrients >= 100}>
                  Add Nutrients
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Game Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Time Control</CardTitle>
            </CardHeader>
            <CardContent>
              <Button onClick={nextDay} className="w-full">
                Next Day
              </Button>
            </CardContent>
          </Card>

          {/* Learning Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Did You Know?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>🌱 Plants need water, sunlight, and nutrients to grow healthy.</p>
              <p>☀️ Photosynthesis is how plants make food from sunlight.</p>
              <p>💧 Water helps transport nutrients throughout the plant.</p>
              <p>🌿 Healthy plants grow faster and stronger!</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
