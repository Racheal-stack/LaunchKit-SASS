import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "LaunchKit - Launch Your Product Faster",
  description: "Beautiful landing pages, email waitlists, and product validation made simple.",
  openGraph: {
    title: "LaunchKit - Launch Your Product Faster",
    description: "Beautiful landing pages, email waitlists, and product validation made simple.",
    type: "website",
    url: "https://launchkit.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "LaunchKit - Launch Your Product Faster",
    description: "Beautiful landing pages, email waitlists, and product validation made simple.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
