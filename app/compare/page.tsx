import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SearchSection } from "@/components/compare/search-section"
import { ResultsSection } from "@/components/compare/results-section"

function CompareContent() {
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <SearchSection />
        <ResultsSection />
      </div>
      <Footer />
    </>
  )
}

export default function ComparePage() {
  return (
    <main className="min-h-screen bg-background">
      <Suspense fallback={null}>
        <CompareContent />
      </Suspense>
    </main>
  )
}
