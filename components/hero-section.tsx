"use client"

import { Search, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  onExplore: () => void
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-pulse-soft">
            <Sparkles className="h-4 w-4" />
            <span>Discover 50+ restaurants near you</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
            Find Your Next
            <span className="text-primary block">Favorite Meal</span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto text-pretty">
            Explore the best restaurants in your city. From local favorites to trending spots, discover amazing food
            with Smart Food Finder.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="gap-2 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
              onClick={onExplore}
            >
              <Search className="h-5 w-5" />
              Explore Restaurants
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              View Popular Cuisines
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-8 max-w-md mx-auto">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-foreground">50+</div>
              <div className="text-sm text-muted-foreground">Restaurants</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-foreground">5</div>
              <div className="text-sm text-muted-foreground">Cities</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-foreground">10+</div>
              <div className="text-sm text-muted-foreground">Cuisines</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
