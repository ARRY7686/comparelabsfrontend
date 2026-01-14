"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Search, MapPin, BadgePercent, Clock, Home } from "lucide-react"
import { useEffect, useRef } from "react"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = containerRef.current?.querySelectorAll("[data-animate]")
    elements?.forEach((el, i) => {
      const element = el as HTMLElement
      element.style.opacity = "0"
      element.style.transform = "translateY(30px)"
      setTimeout(
        () => {
          element.style.transition = "opacity 0.7s ease-out, transform 0.7s ease-out"
          element.style.opacity = "1"
          element.style.transform = "translateY(0)"
        },
        150 + i * 120,
      )
    })
  }, [])

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-40 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-60 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div ref={containerRef} className="relative max-w-6xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <div
            data-animate
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6"
          >
            <BadgePercent className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-foreground">Save up to 80% on lab tests</span>
          </div>

          <h1 data-animate className="text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-6 text-balance">
            Compare Lab Test Prices.{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Save Money.</span>
          </h1>

          <p data-animate className="text-lg md:text-xl text-muted-foreground mb-10 text-pretty max-w-2xl mx-auto">
            Compare prices, report turnaround times, and home collection options across labs near you. Find the best
            deal without the hassle.
          </p>

          <div data-animate className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button asChild size="lg" className="group h-12 px-6 text-base">
              <Link href="/compare">
                <Search className="mr-2 w-4 h-4" />
                Compare Prices Now
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-6 text-base bg-transparent">
              <Link href="#how-it-works">Learn How It Works</Link>
            </Button>
          </div>

          <div data-animate className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="flex flex-col items-center p-5 rounded-xl bg-card border border-border shadow-sm">
              <Search className="w-6 h-6 text-primary mb-2" />
              <span className="text-2xl font-bold text-foreground">5,000+</span>
              <span className="text-sm text-muted-foreground">Lab Tests</span>
            </div>
            <div className="flex flex-col items-center p-5 rounded-xl bg-card border border-border shadow-sm">
              <MapPin className="w-6 h-6 text-primary mb-2" />
              <span className="text-2xl font-bold text-foreground">2,500+</span>
              <span className="text-sm text-muted-foreground">Labs Compared</span>
            </div>
            <div className="flex flex-col items-center p-5 rounded-xl bg-card border border-border shadow-sm">
              <BadgePercent className="w-6 h-6 text-primary mb-2" />
              <span className="text-2xl font-bold text-foreground">$340</span>
              <span className="text-sm text-muted-foreground">Avg. Savings</span>
            </div>
          </div>
        </div>

        <div
          data-animate
          className="mt-16 relative max-w-4xl mx-auto rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
        >
          <div className="p-4 border-b border-border bg-secondary/50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-warning/60" />
              <div className="w-3 h-3 rounded-full bg-success/60" />
            </div>
          </div>
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 h-12 rounded-lg bg-secondary border border-border flex items-center px-4">
                <Search className="w-4 h-4 text-muted-foreground mr-3" />
                <span className="text-muted-foreground">Complete Blood Count (CBC)</span>
              </div>
              <div className="h-12 rounded-lg bg-secondary border border-border flex items-center px-4">
                <MapPin className="w-4 h-4 text-muted-foreground mr-2" />
                <span className="text-muted-foreground">Chicago, IL</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { lab: "LabCorp", price: "$29", tat: "24-48h", home: true, badge: "Best Price" },
                { lab: "Quest Diagnostics", price: "$45", tat: "24-48h", home: true, badge: null },
                { lab: "Any Lab Test Now", price: "$39", tat: "12-24h", home: false, badge: "Fastest" },
              ].map((item) => (
                <div
                  key={item.lab}
                  className="p-4 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium text-foreground">{item.lab}</span>
                    {item.badge && (
                      <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent font-medium">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-2xl font-bold text-foreground">{item.price}</span>
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.tat}
                    </span>
                    <span className="flex items-center gap-1">
                      <Home className="w-3 h-3" />
                      {item.home ? "Home" : "Lab only"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
