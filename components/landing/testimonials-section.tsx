"use client"

import { useEffect, useRef, useState } from "react"
import { Quote, Star } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    name: "Amanda K.",
    location: "Los Angeles, CA",
    amount: "$285",
    quote:
      "I needed a full metabolic panel and CompareLabs found me a price 70% lower than what my doctor's office quoted. Incredible savings!",
    rating: 5,
  },
  {
    name: "David T.",
    location: "Houston, TX",
    amount: "$420",
    quote:
      "The price difference between labs is crazy. Same exact test, same quality results, but hundreds of dollars cheaper. Why didn't I know about this sooner?",
    rating: 5,
  },
  {
    name: "Maria S.",
    location: "Phoenix, AZ",
    amount: "$175",
    quote:
      "Super easy to use. Found a lab 10 minutes away with the best price for my thyroid panel. Booked online and was in and out in 15 minutes.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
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
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 md:py-32 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Thousands Are Saving</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how people just like you are cutting their lab test costs.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Main testimonial card */}
          <div className="relative overflow-hidden min-h-[320px]">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={cn(
                  "transition-all duration-500",
                  activeIndex === index
                    ? "opacity-100 translate-x-0"
                    : index < activeIndex
                      ? "opacity-0 -translate-x-full absolute inset-0"
                      : "opacity-0 translate-x-full absolute inset-0",
                )}
              >
                <div className="p-8 md:p-12 rounded-2xl border border-border bg-card shadow-lg">
                  <Quote className="w-10 h-10 text-primary/20 mb-6" />

                  <p className="text-xl md:text-2xl text-foreground font-medium mb-8 text-pretty leading-relaxed">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-1 justify-end mb-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                        ))}
                      </div>
                      <p className="text-2xl font-bold text-accent">{testimonial.amount} saved</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-300",
                  activeIndex === index ? "bg-primary scale-125" : "bg-border hover:bg-primary/30",
                )}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
