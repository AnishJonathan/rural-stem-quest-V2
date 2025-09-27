"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Pizza, CheckCircle, X, RotateCcw } from "lucide-react"

interface FractionsGameProps {
  onComplete: (score: number) => void
  onProgress: (progress: number) => void
}

interface PizzaSlice {
  id: number
  selected: boolean
  eaten: boolean
}

interface Question {
  id: number
  question: string
  pizzaSlices: number
  targetFraction: { numerator: number; denominator: number }
  correctSlices: number
  story: string
}

export function FractionsGame({ onComplete, onProgress }: FractionsGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedSlices, setSelectedSlices] = useState<number[]>([])
  const [feedback, setFeedback] = useState<string>("")
  const [showAnswer, setShowAnswer] = useState(false)

  const questions: Question[] = [
    {
      id: 1,
      question: "Raj wants to eat 1/4 of the pizza. How many slices should he take?",
      pizzaSlices: 8,
      targetFraction: { numerator: 1, denominator: 4 },
      correctSlices: 2,
      story: "Raj is at a village celebration with his friends. There's a delicious pizza cut into 8 equal slices!",
    },
    {
      id: 2,
      question: "Priya and her sister want to share 3/6 of the pizza equally. How many slices is that?",
      pizzaSlices: 6,
      targetFraction: { numerator: 3, denominator: 6 },
      correctSlices: 3,
      story: "Priya's family is having dinner. The pizza is cut into 6 equal pieces.",
    },
    {
      id: 3,
      question: "At the school party, 2/3 of the pizza was eaten. How many slices were eaten?",
      pizzaSlices: 9,
      targetFraction: { numerator: 2, denominator: 3 },
      correctSlices: 6,
      story: "The students are celebrating their science fair success with pizza!",
    },
  ]

  const currentQ = questions[currentQuestion]

  useEffect(() => {
    onProgress(((currentQuestion + 1) / questions.length) * 100)
  }, [currentQuestion, onProgress])

  const createPizzaSlices = (total: number): PizzaSlice[] => {
    return Array.from({ length: total }, (_, i) => ({
      id: i,
      selected: selectedSlices.includes(i),
      eaten: false,
    }))
  }

  const handleSliceClick = (sliceId: number) => {
    if (showAnswer) return

    setSelectedSlices((prev) => {
      if (prev.includes(sliceId)) {
        return prev.filter((id) => id !== sliceId)
      } else {
        return [...prev, sliceId]
      }
    })
  }

  const checkAnswer = () => {
    const isCorrect = selectedSlices.length === currentQ.correctSlices

    if (isCorrect) {
      setScore((prev) => prev + 30)
      setFeedback("Correct! Great job understanding fractions!")
    } else {
      setFeedback(
        `Not quite right. ${currentQ.targetFraction.numerator}/${currentQ.targetFraction.denominator} of ${currentQ.pizzaSlices} slices is ${currentQ.correctSlices} slices.`,
      )
    }

    setShowAnswer(true)

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        nextQuestion()
      } else {
        // Game complete
        const finalScore = Math.min(100, score + (isCorrect ? 30 : 10))
        onComplete(finalScore)
      }
    }, 3000)
  }

  const nextQuestion = () => {
    setCurrentQuestion((prev) => prev + 1)
    setSelectedSlices([])
    setFeedback("")
    setShowAnswer(false)
  }

  const resetQuestion = () => {
    setSelectedSlices([])
    setFeedback("")
    setShowAnswer(false)
  }

  const renderPizza = () => {
    const slices = createPizzaSlices(currentQ.pizzaSlices)
    const anglePerSlice = 360 / currentQ.pizzaSlices

    return (
      <div className="relative w-64 h-64 mx-auto">
        <svg width="256" height="256" className="transform -rotate-90">
          {/* Pizza base */}
          <circle cx="128" cy="128" r="120" fill="#D2691E" stroke="#8B4513" strokeWidth="4" />

          {/* Pizza slices */}
          {slices.map((slice, index) => {
            const startAngle = index * anglePerSlice
            const endAngle = (index + 1) * anglePerSlice
            const startRad = (startAngle * Math.PI) / 180
            const endRad = (endAngle * Math.PI) / 180

            const x1 = 128 + 120 * Math.cos(startRad)
            const y1 = 128 + 120 * Math.sin(startRad)
            const x2 = 128 + 120 * Math.cos(endRad)
            const y2 = 128 + 120 * Math.sin(endRad)

            const largeArcFlag = anglePerSlice > 180 ? 1 : 0

            const pathData = [`M 128 128`, `L ${x1} ${y1}`, `A 120 120 0 ${largeArcFlag} 1 ${x2} ${y2}`, `Z`].join(" ")

            return (
              <path
                key={slice.id}
                d={pathData}
                fill={slice.selected ? "#FF6B6B" : "#FFD93D"}
                stroke="#8B4513"
                strokeWidth="2"
                className="cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => handleSliceClick(slice.id)}
              />
            )
          })}

          {/* Pizza toppings */}
          <circle cx="108" cy="108" r="8" fill="#FF4500" />
          <circle cx="148" cy="108" r="6" fill="#228B22" />
          <circle cx="128" cy="148" r="7" fill="#FF4500" />
          <circle cx="108" cy="148" r="5" fill="#228B22" />
          <circle cx="148" cy="148" r="6" fill="#FF4500" />
        </svg>

        {/* Slice lines for visual clarity */}
        <svg width="256" height="256" className="absolute top-0 left-0 transform -rotate-90 pointer-events-none">
          {Array.from({ length: currentQ.pizzaSlices }).map((_, index) => {
            const angle = (index * 360) / currentQ.pizzaSlices
            const rad = (angle * Math.PI) / 180
            const x = 128 + 120 * Math.cos(rad)
            const y = 128 + 120 * Math.sin(rad)

            return <line key={index} x1="128" y1="128" x2={x} y2={y} stroke="#8B4513" strokeWidth="2" />
          })}
        </svg>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Game Header */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Pizza className="w-5 h-5 text-orange-500" />
                Pizza Party Math - Question {currentQuestion + 1}/{questions.length}
              </CardTitle>
              <CardDescription className="mt-1">{currentQ.story}</CardDescription>
            </div>
            <Badge variant="secondary">Score: {score}</Badge>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pizza Display */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Interactive Pizza</CardTitle>
              <CardDescription>Click on the pizza slices to select them</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                {renderPizza()}

                <div className="mt-6 space-y-3">
                  <p className="text-lg font-medium text-foreground">{currentQ.question}</p>

                  <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                    <span>Selected: {selectedSlices.length} slices</span>
                    <span>•</span>
                    <span>
                      Target: {currentQ.targetFraction.numerator}/{currentQ.targetFraction.denominator}
                    </span>
                  </div>

                  {!showAnswer && (
                    <Button onClick={checkAnswer} disabled={selectedSlices.length === 0} className="mt-4">
                      Check Answer
                    </Button>
                  )}

                  {feedback && (
                    <div
                      className={`mt-4 p-3 rounded-lg border flex items-center gap-2 ${
                        feedback.includes("Correct")
                          ? "bg-green-100 border-green-300 text-green-800"
                          : "bg-yellow-100 border-yellow-300 text-yellow-800"
                      }`}
                    >
                      {feedback.includes("Correct") ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <X className="w-5 h-5 text-yellow-600" />
                      )}
                      <span>{feedback}</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Controls & Info */}
        <div className="space-y-4">
          {/* Question Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Question Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Slices</span>
                <span className="font-medium">{currentQ.pizzaSlices}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Target Fraction</span>
                <span className="font-medium text-lg">
                  {currentQ.targetFraction.numerator}/{currentQ.targetFraction.denominator}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Selected</span>
                <span className="font-medium">{selectedSlices.length} slices</span>
              </div>
            </CardContent>
          </Card>

          {/* Fraction Help */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Fraction Helper</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                <strong>Numerator</strong> (top number): How many parts you want
              </p>
              <p>
                <strong>Denominator</strong> (bottom number): Total number of equal parts
              </p>
              <p>
                <strong>Example:</strong> 1/4 means 1 part out of 4 equal parts
              </p>
            </CardContent>
          </Card>

          {/* Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button onClick={resetQuestion} variant="outline" className="w-full gap-2 bg-transparent">
                <RotateCcw className="w-4 h-4" />
                Reset Selection
              </Button>
            </CardContent>
          </Card>

          {/* Fun Facts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Fun Facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>🍕 Pizza was invented in Italy</p>
              <p>🔢 Fractions help us share things equally</p>
              <p>👥 Fractions are used in cooking, sports, and art</p>
              <p>🎯 Practice makes fractions easier!</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
