"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Zap } from "lucide-react"

export function HeroSection({ onCtaClick }: { onCtaClick: () => void }) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6 py-20">
      <div className="max-w-4xl text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/20 animate-fade-in-up">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-white/80">The future of your workflow</span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold text-white text-pretty animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Launch Your Product Faster
          </h1>

          <p
            className="text-xl md:text-2xl text-slate-300 text-pretty max-w-3xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            LaunchKit gives you everything needed to validate your idea, grow your waitlist, and ship faster.
          </p>
        </div>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center pt-8 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <Button
            size="lg"
            onClick={onCtaClick}
            className="bg-white text-slate-900 hover:bg-slate-100 gap-2 h-12 hover:scale-105 transition-transform"
          >
            Join Waitlist <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => document.getElementById("faq-section")?.scrollIntoView({ behavior: "smooth" })}
            className="border-white/20 text-white hover:bg-white/10 h-12 bg-transparent hover:scale-105 transition-transform"
          >
            Learn More
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-8 pt-16 text-slate-400">
          <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="text-3xl font-bold text-white mb-2">5000+</div>
            <div className="text-sm">Waitlist Members</div>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <div className="text-3xl font-bold text-white mb-2">100%</div>
            <div className="text-sm">Uptime Guaranteed</div>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <div className="text-3xl font-bold text-white mb-2">24/7</div>
            <div className="text-sm">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  )
}
