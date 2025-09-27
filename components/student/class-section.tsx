"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const subjects = [
  {
    key: "math",
    title: "Mathematics",
    desc: "Practice numbers, algebra, and geometry with interactive challenges.",
    href: "/student/lessons?subject=math",
    cardClass: "bg-primary text-primary-foreground",
  },
  {
    key: "science",
    title: "Science",
    desc: "Explore physics, chemistry, and biology through simple experiments.",
    href: "/student/lessons?subject=science",
    cardClass: "bg-accent text-accent-foreground",
  },
  {
    key: "english",
    title: "English",
    desc: "Improve reading, writing, and comprehension with bite-sized tasks.",
    href: "/student/lessons?subject=english",
    cardClass: "bg-secondary text-secondary-foreground",
  },
]

export function ClassSection() {
  return (
    <section aria-labelledby="class-section-title" className="mt-6 md:mt-8">
      <div className="mb-4 md:mb-6">
        <h2 id="class-section-title" className="text-pretty text-2xl font-semibold">
          Class 5
        </h2>
        <p className="text-sm opacity-80">Choose a subject to start learning with interactive activities.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {subjects.map((s) => (
          <article
            key={s.key}
            className={cn(
              "rounded-lg p-4 md:p-5 shadow-sm outline outline-1 outline-black/5",
              "transition-[transform,box-shadow] duration-200 will-change-transform",
              "hover:-translate-y-0.5 hover:shadow-md focus-within:shadow-md",
              s.cardClass,
            )}
          >
            <header className="mb-2">
              <h3 className="text-lg font-semibold text-balance">{s.title}</h3>
            </header>
            <p className="mb-4 text-sm leading-relaxed">{s.desc}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs opacity-90">Grades 6–12</span>
              <Button asChild size="sm" variant="secondary" className="font-medium">
                <Link href={s.href} aria-label={`Start ${s.title}`}>
                  Start
                </Link>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
