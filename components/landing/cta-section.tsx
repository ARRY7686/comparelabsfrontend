"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { useEffect, useRef } from "react"

const benefits = ["No account required", "100% free to compare", "Real-time pricing", "Instant booking"]

export function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const elements = containerRef.current?.querySelectorAll("[data-animate]")
          elements?.forEach((el, i) => {
            const element = el as HTMLElement
            setTimeout(() => {
              element.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out"
              element.style.opacity = "1"
              element.style.transform = "translateY(0)"
            }, i * 100)
          })
        }
      },
      { threshold: 0.3 },
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-20 md:py-32">
      <div ref={containerRef} className="max-w-4xl mx-auto px-4">
        <div className="relative p-8 md:p-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative text-center">
            <h2
              data-animate
              style={{ opacity: 0, transform: "translateY(20px)" }}
              className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
            >
              Ready to Save on Lab Tests?
            </h2>

            <p
              data-animate
              style={{ opacity: 0, transform: "translateY(20px)" }}
              className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto"
            >
              Compare prices from labs near you and find the best deal. It takes less than a minute.
            </p>

            <div
              data-animate
              style={{ opacity: 0, transform: "translateY(20px)" }}
              className="flex flex-wrap items-center justify-center gap-4 mb-8"
            >
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  <span className="text-sm text-primary-foreground/90">{benefit}</span>
                </div>
              ))}
            </div>

            <div data-animate style={{ opacity: 0, transform: "translateY(20px)" }}>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="group text-lg px-8 h-12 bg-white text-primary hover:bg-white/90"
              >
                <Link href="/compare">
                  Start Comparing Now
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
