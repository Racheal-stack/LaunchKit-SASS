"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$29",
    description: "Perfect for indie hackers",
    features: ["Up to 1,000 waitlist members", "Email notifications", "Basic analytics", "API access"],
  },
  {
    name: "Pro",
    price: "$79",
    description: "For growing startups",
    popular: true,
    features: [
      "Up to 10,000 waitlist members",
      "Advanced analytics",
      "Priority support",
      "Custom branding",
      "Webhook integrations",
      "A/B testing",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For established companies",
    features: [
      "Unlimited waitlist members",
      "White-label solution",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
      "Advanced security",
    ],
  },
]

export function PricingSection() {
  const handleGetStarted = (planName: string) => {
    const event = new CustomEvent("open-waitlist", { detail: { plan: planName } })
    window.dispatchEvent(event)
  }

  return (
    <section className="py-24 bg-slate-50 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Simple, Transparent Pricing</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. Always upgrade or downgrade whenever you want.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`relative p-8 flex flex-col transition-all duration-300 hover:shadow-lg animate-fade-in-up ${plan.popular ? "ring-2 ring-blue-500 md:scale-105" : ""}`}
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-600 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-slate-600">/month</span>}
                </div>
              </div>

              <Button
                onClick={() => handleGetStarted(plan.name)}
                className={`w-full mb-8 hover:scale-105 transition-transform ${
                  plan.popular
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                }`}
              >
                Get Started
              </Button>

              <div className="space-y-4 flex-1">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
