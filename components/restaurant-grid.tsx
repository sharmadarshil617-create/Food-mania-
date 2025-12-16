"use client"

import { RestaurantCard } from "./restaurant-card"
import type { Restaurant } from "@/lib/data"
import { UtensilsCrossed } from "lucide-react"

interface RestaurantGridProps {
  restaurants: Restaurant[]
  selectedCity: string
  selectedCuisine: string
}

export function RestaurantGrid({ restaurants, selectedCity, selectedCuisine }: RestaurantGridProps) {
  if (restaurants.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
          <UtensilsCrossed className="h-10 w-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No restaurants found</h3>
        <p className="text-muted-foreground max-w-md">
          We couldn&apos;t find any restaurants matching your criteria. Try adjusting your filters or search query.
        </p>
      </div>
    )
  }

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              {selectedCity === "All Cities" ? "All Restaurants" : `Restaurants in ${selectedCity}`}
            </h2>
            <p className="text-muted-foreground mt-1">
              {restaurants.length} restaurants found
              {selectedCuisine !== "All Cuisines" && ` • ${selectedCuisine}`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </div>
    </section>
  )
}
