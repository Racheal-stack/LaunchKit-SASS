"use client"

import { useEffect, useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { PricingSection } from "@/components/pricing-section"
import { FaqSection } from "@/components/faq-section"
import { WaitlistForm } from "@/components/waitlist-form"

export default function Home() {
  const [showWaitlist, setShowWaitlist] = useState(false)

  useEffect(() => {
    const handleOpenWaitlist = () => {
      setShowWaitlist(true)
    }

    window.addEventListener("open-waitlist", handleOpenWaitlist)
    return () => window.removeEventListener("open-waitlist", handleOpenWaitlist)
  }, [])

  return (
    <main className="bg-white">
      <HeroSection onCtaClick={() => setShowWaitlist(true)} />
      <PricingSection />
      <FaqSection />
      <WaitlistForm isOpen={showWaitlist} onClose={() => setShowWaitlist(false)} />
    </main>
  )
}
