export interface Lab {
  id: string
  name: string
  address: string
  city: string
  state: string
  zipCode: string
  phone: string
  distance: number
  rating: number
  reviewCount: number
  homeCollectionAvailable: boolean
  homeCollectionFee?: number
  hours: string
}

export interface LabTest {
  id: string
  name: string
  code: string
  description: string
  category: string
  fastingRequired: boolean
  popularityRank?: number
}

export interface LabTestPrice {
  id: string
  labId: string
  testId: string
  price: number
  originalPrice: number
  reportTAT: string
  available: boolean
  homeCollectionAvailable: boolean
}

export interface SearchResult {
  lab: Lab
  test: LabTest
  price: LabTestPrice
  savings: number
  isBestValue: boolean
  isFastest: boolean
  isNearest: boolean
}

export interface SearchFilters {
  query: string
  location: string
  category?: string
  maxDistance?: number
  minRating?: number
  homeCollectionOnly?: boolean
  sortBy: "price" | "distance" | "tat"
}
