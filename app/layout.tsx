import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { I18nProvider } from "@/components/i18n-provider"

export const metadata: Metadata = {
  title: "Rural STEM Quest - Learn Science Through Games",
  description: "Interactive STEM learning platform for rural students with offline-first gamified lessons",
  generator: "Rural STEM Quest",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Rural STEM Quest",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <I18nProvider>
          <Suspense fallback={null}>{children}</Suspense>
        </I18nProvider>

        <footer className="w-full py-4 text-center text-sm text-muted-foreground border-t bg-card/30">
          Government of Odisha
        </footer>

        <Analytics />
      </body>
    </html>
  )
}
