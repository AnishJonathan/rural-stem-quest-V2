"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Gamepad2, Sigma, BookText, FlaskRound } from "lucide-react"

const games = [
  {
    key: "math",
    title: "Quick Math",
    desc: "Add and subtract numbers against the clock.",
    href: "/student/lesson/quick-math",
    icon: Sigma,
  },
  {
    key: "english",
    title: "Word Match",
    desc: "Match words with meanings to score points.",
    href: "/student/lesson/word-match",
    icon: BookText,
  },
  {
    key: "science",
    title: "Science Quiz",
    desc: "Answer simple science questions to win badges.",
    href: "/student/lesson/science-quiz",
    icon: FlaskRound,
  },
]

export function SimpleGames({ subject }: { subject?: "math" | "english" | "science" } = {}) {
  const filtered = subject ? games.filter((g) => g.key === subject) : games

  return (
    <section aria-labelledby="simple-games-title" className="mt-6 md:mt-8">
      <div className="mb-4 md:mb-6">
        <h2 id="simple-games-title" className="text-pretty text-2xl font-semibold">
          Simple Games
        </h2>
        <p className="text-sm opacity-80">Practice with quick and fun games in Mathematics, English, and Science.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {filtered.map((g) => {
          const Icon = g.icon
          return (
            <Card
                key={g.key}
                className={`transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md ${
                  g.key === "english" ? "border-2 border-amber-400 bg-amber-50" : g.key === "science" ? "border-2 border-sky-400 bg-sky-50" : ""
                }`}
              >
              <CardHeader>
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${
                    g.key === "english" ? "bg-amber-200" : g.key === "science" ? "bg-sky-200" : "bg-primary/10"
                  }`}
                >
                  <Icon className={`w-6 h-6 ${g.key === "english" ? "text-amber-700" : g.key === "science" ? "text-sky-700" : "text-primary"}`} />
                </div>
                <CardTitle className="text-lg">{g.title}</CardTitle>
                <CardDescription>{g.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={g.href}>
                  <Button className="w-full gap-2">
                    <Gamepad2 className="w-4 h-4" />
                    Play
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
