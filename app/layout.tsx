import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

// self-hosted latin subsets so builds never fetch from Google Fonts
const michroma = localFont({ src: "./fonts/michroma-400.woff2", weight: "400", variable: "--font-michroma", display: "swap" })
const plex = localFont({ src: "./fonts/ibm-plex-sans-var.woff2", weight: "400 600", variable: "--font-plex", display: "swap" })
const jetbrains = localFont({ src: "./fonts/jetbrains-mono-var.woff2", weight: "400 500", variable: "--font-jetbrains", display: "swap" })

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
