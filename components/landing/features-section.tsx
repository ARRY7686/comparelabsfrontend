"use client"

import { useEffect, useRef, useState } from "react"
import { Search, MapPin, DollarSign, Calendar, Shield, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: Search,
    title: "Comprehensive Search",
    description: "Search from over 5,000 lab tests including blood work, panels, STD tests, drug screens, and more.",
  },
  {
    icon: MapPin,
    title: "Location-Based Results",
    description: "Find labs near you with real-time pricing. Filter by distance, ratings, and availability.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "See actual cash prices upfront. No hidden fees, no insurance hassles, no surprises.",
  },
  {
    icon: Calendar,
    title: "Easy Booking",
    description: "Book appointments directly through our platform. Get confirmations and reminders instantly.",
  },
  {
    icon: Shield,
    title: "Trusted Labs",
    description: "All partner labs are CLIA-certified and meet strict quality standards for accurate results.",
  },
  {
    icon: Zap,
    title: "Fast Results",
    description: "Most results available within 24-72 hours. Access your reports securely online.",
  },
]

export function FeaturesSection() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            setVisibleItems((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" },
    )

    const items = sectionRef.current?.querySelectorAll("[data-index]")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="py-20 md:py-32 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Save on Lab Tests
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful tools to help you find, compare, and book lab tests at the best prices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              data-index={index}
              className={cn(
                "group p-6 rounded-xl border border-border bg-card transition-all duration-500",
                "hover:shadow-lg hover:border-primary/30 hover:-translate-y-1",
                visibleItems.has(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
              )}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
