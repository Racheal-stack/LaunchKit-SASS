"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is LaunchKit?",
    answer:
      "LaunchKit is a complete solution for building beautiful landing pages, managing email waitlists, and validating product ideas before you launch.",
  },
  {
    question: "Can I customize the design?",
    answer:
      "Yes! Our Pro and Enterprise plans include custom branding options. You can customize colors, fonts, and add your own logo.",
  },
  {
    question: "Do you offer API access?",
    answer:
      "Absolutely. All plans include API access so you can integrate LaunchKit with your own applications and workflows.",
  },
  {
    question: "How do I export my data?",
    answer:
      "You can export all your waitlist data in CSV format at any time. We also provide JSON export through our API.",
  },
  {
    question: "What support do you offer?",
    answer:
      "Starter plan includes email support. Pro includes priority email and chat support. Enterprise customers get a dedicated support manager.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time with no penalties. We process cancellations at the end of your billing cycle.",
  },
]

export function FaqSection() {
  return (
    <section id="faq-section" className="py-24 bg-white px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-xl text-slate-600">Everything you need to know about LaunchKit</p>
        </div>

        <Accordion type="single" collapsible className="w-full animate-fade-in-scale">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="transition-colors duration-200 hover:bg-slate-50 px-4 rounded-lg"
            >
              <AccordionTrigger className="text-left font-semibold hover:text-blue-600 transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
