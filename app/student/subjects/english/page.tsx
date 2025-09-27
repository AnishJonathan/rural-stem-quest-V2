"use client"

import { SimpleGames } from "@/components/student/simple-games"

export default function EnglishPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <h1 className="text-2xl font-bold mb-4">English - Quick Games</h1>
      <SimpleGames subject="english" />
    </div>
  )
}
