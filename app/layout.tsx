import type React from "react"
import type { Metadata } from "next"
import { Michroma, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const michroma = Michroma({ subsets: ["latin"], weight: "400", variable: "--font-michroma" })
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains" })

export const metadata: Metadata = {
  title: "Md Muzzammil Rashid - Software Developer Engineer",
  description:
    "Full-stack developer specializing in React, Node.js, and modern web technologies. Building scalable applications that serve thousands of users.",
  keywords: "software developer, full-stack developer, react, nodejs, javascript, typescript, web development",
  authors: [{ name: "Md Muzzammil Rashid" }],
  openGraph: {
    title: "Md Muzzammil Rashid - Software Developer Engineer",
    description: "Full-stack developer specializing in React, Node.js, and modern web technologies.",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${michroma.variable} ${plex.variable} ${jetbrains.variable}`}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
