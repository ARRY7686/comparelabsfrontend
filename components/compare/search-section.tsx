"use client"

import type React from "react"

import { useState } from "react"
import { Search, MapPin, ChevronDown, Home, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const popularTests = [
  "Complete Blood Count (CBC)",
  "Comprehensive Metabolic Panel",
  "Lipid Panel",
  "Thyroid Panel (TSH, T3, T4)",
  "Hemoglobin A1c",
  "Vitamin D, 25-Hydroxy",
  "STD Panel",
  "Drug Screen (10 Panel)",
]

export function SearchSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [location, setLocation] = useState("")
  const [showPopular, setShowPopular] = useState(false)

  return (
    <section className="py-8 md:py-12 bg-secondary/30 border-b border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Compare Lab Test Prices</h1>
          <p className="text-muted-foreground">
            Find the best prices, report times, and home collection options near you
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for a lab test..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowPopular(true)}
                className="pl-12 h-12 text-base"
              />

              {/* Popular tests dropdown */}
              {showPopular && !searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-xl border border-border bg-card shadow-lg z-10">
                  <p className="text-xs font-medium text-muted-foreground px-3 py-2">Popular Tests</p>
                  {popularTests.map((test) => (
                    <button
                      key={test}
                      onClick={() => {
                        setSearchQuery(test)
                        setShowPopular(false)
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-foreground hover:bg-secondary rounded-lg transition-colors"
                    >
                      {test}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative w-full md:w-48">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="ZIP or City"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-12 h-12 text-base"
              />
            </div>

            <Button size="lg" className="h-12 px-8">
              Compare
            </Button>
          </div>

          {/* Quick filters */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-sm text-muted-foreground">Quick filters:</span>
            {["Blood Tests", "Panels", "STD Tests", "Hormones", "Vitamins"].map((filter) => (
              <button
                key={filter}
                className="px-3 py-1.5 text-sm rounded-full border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-colors"
              >
                {filter}
              </button>
            ))}
            <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              More <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-6 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                <BadgePercent className="w-4 h-4 text-accent" />
              </div>
              <span>Price Comparison</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-4 h-4 text-primary" />
              </div>
              <span>Report TAT</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
                <Home className="w-4 h-4 text-success" />
              </div>
              <span>Home Collection</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-full bg-warning/10 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-warning" />
              </div>
              <span>Nearest Labs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BadgePercent(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <path d="m15 9-6 6" />
      <path d="M9 9h.01" />
      <path d="M15 15h.01" />
    </svg>
  )
}
