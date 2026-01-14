"use client"

import { useState } from "react"
import { MapPin, Star, Clock, ChevronDown, ArrowUpDown, Check, Home, Building2, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface LabResult {
  id: string
  name: string
  address: string
  distance: string
  rating: number
  reviewCount: number
  price: number
  originalPrice: number
  reportTAT: string
  homeCollectionAvailable: boolean
  homeCollectionFee?: number
  phone: string
  isBestPrice?: boolean
  isFastest?: boolean
  isNearest?: boolean
}

const mockResults: LabResult[] = [
  {
    id: "1",
    name: "LabCorp",
    address: "123 Medical Center Dr, Chicago, IL",
    distance: "2.3 mi",
    rating: 4.5,
    reviewCount: 342,
    price: 29,
    originalPrice: 85,
    reportTAT: "24-48 hours",
    homeCollectionAvailable: true,
    homeCollectionFee: 15,
    phone: "(312) 555-0123",
    isBestPrice: true,
  },
  {
    id: "2",
    name: "Quest Diagnostics",
    address: "456 Healthcare Blvd, Chicago, IL",
    distance: "3.1 mi",
    rating: 4.3,
    reviewCount: 218,
    price: 45,
    originalPrice: 95,
    reportTAT: "24-48 hours",
    homeCollectionAvailable: true,
    homeCollectionFee: 20,
    phone: "(312) 555-0456",
  },
  {
    id: "3",
    name: "Any Lab Test Now",
    address: "789 Wellness Ave, Chicago, IL",
    distance: "4.7 mi",
    rating: 4.7,
    reviewCount: 156,
    price: 39,
    originalPrice: 75,
    reportTAT: "12-24 hours",
    homeCollectionAvailable: false,
    phone: "(312) 555-0789",
    isFastest: true,
  },
  {
    id: "4",
    name: "Midwest Diagnostics",
    address: "321 Health Plaza, Chicago, IL",
    distance: "1.2 mi",
    rating: 4.2,
    reviewCount: 89,
    price: 52,
    originalPrice: 90,
    reportTAT: "48-72 hours",
    homeCollectionAvailable: true,
    homeCollectionFee: 10,
    phone: "(312) 555-0321",
    isNearest: true,
  },
  {
    id: "5",
    name: "CityHealth Labs",
    address: "567 Downtown St, Chicago, IL",
    distance: "5.8 mi",
    rating: 4.6,
    reviewCount: 203,
    price: 35,
    originalPrice: 80,
    reportTAT: "24 hours",
    homeCollectionAvailable: true,
    homeCollectionFee: 25,
    phone: "(312) 555-0567",
  },
]

type SortOption = "price" | "distance" | "tat"

export function ResultsSection() {
  const [sortBy, setSortBy] = useState<SortOption>("price")
  const [showSortMenu, setShowSortMenu] = useState(false)
  const [homeCollectionOnly, setHomeCollectionOnly] = useState(false)

  const filteredResults = homeCollectionOnly ? mockResults.filter((lab) => lab.homeCollectionAvailable) : mockResults

  const sortedResults = [...filteredResults].sort((a, b) => {
    switch (sortBy) {
      case "price":
        return a.price - b.price
      case "distance":
        return Number.parseFloat(a.distance) - Number.parseFloat(b.distance)
      case "tat":
        // Sort by TAT (extract first number for comparison)
        const tatA = Number.parseInt(a.reportTAT.match(/\d+/)?.[0] || "999")
        const tatB = Number.parseInt(b.reportTAT.match(/\d+/)?.[0] || "999")
        return tatA - tatB
      default:
        return 0
    }
  })

  const sortLabels: Record<SortOption, string> = {
    price: "Lowest Price",
    distance: "Nearest",
    tat: "Fastest Results",
  }

  return (
    <section className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Results header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Complete Blood Count (CBC)</h2>
            <p className="text-sm text-muted-foreground">{sortedResults.length} labs found near Chicago, IL</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Home Collection Filter */}
            <button
              onClick={() => setHomeCollectionOnly(!homeCollectionOnly)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors",
                homeCollectionOnly
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border hover:border-primary/50",
              )}
            >
              <Home className="w-4 h-4" />
              Home Collection
            </button>

            {/* Sort dropdown */}
            <div className="relative">
              <Button
                variant="outline"
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="flex items-center gap-2"
              >
                <ArrowUpDown className="w-4 h-4" />
                Sort: {sortLabels[sortBy]}
                <ChevronDown className="w-4 h-4" />
              </Button>

              {showSortMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-border bg-card shadow-lg z-10 py-1">
                  {(Object.keys(sortLabels) as SortOption[]).map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortBy(option)
                        setShowSortMenu(false)
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-secondary transition-colors",
                        sortBy === option && "text-primary font-medium",
                      )}
                    >
                      {sortLabels[option]}
                      {sortBy === option && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Results grid */}
        <div className="space-y-4">
          {sortedResults.map((lab, index) => (
            <div
              key={lab.id}
              className={cn(
                "p-5 md:p-6 rounded-xl border bg-card transition-all duration-300 hover:shadow-md",
                lab.isBestPrice ? "border-accent ring-1 ring-accent/20" : "border-border hover:border-primary/30",
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                {/* Lab info */}
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-semibold text-foreground">{lab.name}</h3>
                        {/* Badges */}
                        {lab.isBestPrice && (
                          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-accent/10 text-accent">
                            Best Price
                          </span>
                        )}
                        {lab.isFastest && (
                          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary">
                            Fastest
                          </span>
                        )}
                        {lab.isNearest && (
                          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-success/10 text-success">
                            Nearest
                          </span>
                        )}
                      </div>

                      {/* Location & Rating */}
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground flex-wrap">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {lab.distance}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-warning text-warning" />
                          {lab.rating} ({lab.reviewCount})
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1 truncate">{lab.address}</p>
                    </div>
                  </div>

                  {/* Key Info Cards */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
                    {/* Report TAT */}
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-xs font-medium">Report TAT</span>
                      </div>
                      <p className="text-sm font-semibold text-foreground">{lab.reportTAT}</p>
                    </div>

                    {/* Home Collection */}
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Home className="w-4 h-4" />
                        <span className="text-xs font-medium">Home Collection</span>
                      </div>
                      {lab.homeCollectionAvailable ? (
                        <p className="text-sm font-semibold text-success">
                          Available {lab.homeCollectionFee && `(+$${lab.homeCollectionFee})`}
                        </p>
                      ) : (
                        <p className="text-sm font-semibold text-muted-foreground">Not Available</p>
                      )}
                    </div>

                    {/* Contact */}
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border col-span-2 md:col-span-1">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Phone className="w-4 h-4" />
                        <span className="text-xs font-medium">Contact</span>
                      </div>
                      <p className="text-sm font-semibold text-foreground">{lab.phone}</p>
                    </div>
                  </div>
                </div>

                {/* Price Section */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-2 pt-4 lg:pt-0 border-t lg:border-t-0 border-border lg:min-w-[140px]">
                  <div className="text-right">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl md:text-4xl font-bold text-foreground">${lab.price}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-muted-foreground line-through">${lab.originalPrice}</span>
                      <span className="text-sm font-medium text-accent">Save ${lab.originalPrice - lab.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
          <h3 className="text-lg font-semibold text-foreground mb-4">Price Comparison Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Lowest Price</p>
              <p className="text-2xl font-bold text-accent">$29</p>
              <p className="text-xs text-muted-foreground">at LabCorp</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Highest Price</p>
              <p className="text-2xl font-bold text-foreground">$52</p>
              <p className="text-xs text-muted-foreground">at Midwest Diagnostics</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Fastest Results</p>
              <p className="text-2xl font-bold text-primary">12-24h</p>
              <p className="text-xs text-muted-foreground">at Any Lab Test Now</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Nearest Lab</p>
              <p className="text-2xl font-bold text-success">1.2 mi</p>
              <p className="text-xs text-muted-foreground">Midwest Diagnostics</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
