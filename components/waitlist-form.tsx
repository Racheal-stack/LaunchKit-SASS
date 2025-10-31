"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, Mail } from "lucide-react"

interface WaitlistFormProps {
  isOpen: boolean
  onClose: () => void
}

export function WaitlistForm({ isOpen, onClose }: WaitlistFormProps) {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus("idle")

    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        setStatus("error")
        setMessage(data.error || "Failed to join waitlist")
        return
      }

      setStatus("success")
      setMessage("Check your email for a confirmation link!")
      setEmail("")
      setTimeout(() => {
        onClose()
        setStatus("idle")
        setMessage("")
      }, 2000)
    } catch (error) {
      setStatus("error")
      setMessage("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <Mail className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-900">Join the Waitlist</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading || status === "success"}
              required
              className="h-11"
            />

            <Button
              type="submit"
              disabled={loading || status === "success"}
              className="w-full h-11 bg-blue-600 hover:bg-blue-700"
            >
              {loading ? "Joining..." : status === "success" ? "✓ Joined!" : "Join Waitlist"}
            </Button>

            {status === "success" && (
              <div className="flex items-center gap-2 text-green-600 text-sm p-3 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{message}</span>
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2 text-red-600 text-sm p-3 bg-red-50 rounded-lg">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{message}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-full text-slate-600 hover:text-slate-900 font-medium py-2"
              disabled={loading}
            >
              Close
            </button>
          </form>
        </div>
      </Card>
    </div>
  )
}
