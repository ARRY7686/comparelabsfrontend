"use client"

import { useEffect, useRef, useState } from "react"
import { Search, ListFilter, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Search Your Test",
    description:
      "Enter the lab test you need or browse popular tests. We'll show you all available options in your area.",
  },
  {
    icon: ListFilter,
    step: "02",
    title: "Compare Results",
    description:
      "See prices, report TAT, and home collection options from multiple labs side-by-side. Filter by distance and services.",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "Choose the Best Deal",
    description:
      "Pick the lab that fits your needs — best price, fastest results, or closest location. It's that simple.",
  },
]

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 3500)

    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section id="how-it-works" ref={sectionRef} className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Finding affordable lab tests has never been easier. Three simple steps to save.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Steps List */}
          <div className="space-y-4">
            {steps.map((item, index) => (
              <button
                key={item.step}
                onClick={() => setActiveStep(index)}
                className={cn(
                  "w-full text-left p-5 rounded-xl border transition-all duration-300",
                  activeStep === index
                    ? "border-primary bg-primary/5 shadow-md"
                    : "border-border bg-card hover:border-primary/30",
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300",
                      activeStep === index ? "bg-primary" : "bg-secondary",
                    )}
                  >
                    <item.icon
                      className={cn(
                        "w-6 h-6 transition-colors duration-300",
                        activeStep === index ? "text-primary-foreground" : "text-foreground",
                      )}
                    />
                  </div>
                  <div>
                    <span
                      className={cn(
                        "text-xs font-bold transition-colors",
                        activeStep === index ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      STEP {item.step}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Animated Illustration */}
          <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
            <div className="absolute inset-0 rounded-2xl border border-border bg-card shadow-lg overflow-hidden">
              {steps.map((item, index) => (
                <div
                  key={item.step}
                  className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center p-8 transition-all duration-500",
                    activeStep === index ? "opacity-100 scale-100" : "opacity-0 scale-95",
                  )}
                >
                  <div
                    className={cn(
                      "w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mb-6",
                      "animate-pulse",
                    )}
                  >
                    <item.icon className="w-12 h-12 text-primary" />
                  </div>
                  <span className="text-7xl font-bold text-primary/10">{item.step}</span>
                  <h3 className="text-xl font-semibold text-foreground mt-2">{item.title}</h3>
                </div>
              ))}

              {/* Progress indicator */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      activeStep === index ? "w-8 bg-primary" : "w-2 bg-border hover:bg-primary/30",
                    )}
                    aria-label={`Go to step ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
