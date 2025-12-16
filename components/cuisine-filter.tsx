"use client"

import type React from "react"

import { cuisineTypes } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { UtensilsCrossed, Pizza, Soup, IceCream, Salad, Sandwich, Flame, Coffee, Beef, Wheat } from "lucide-react"

interface CuisineFilterProps {
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
}

const cuisineIcons: Record<string, React.ReactNode> = {
  "All Cuisines": <UtensilsCrossed className="h-5 w-5" />,
  "North Indian": <Flame className="h-5 w-5" />,
  "South Indian": <Coffee className="h-5 w-5" />,
  Chinese: <Soup className="h-5 w-5" />,
  Italian: <Pizza className="h-5 w-5" />,
  Continental: <Salad className="h-5 w-5" />,
  "Street Food": <Sandwich className="h-5 w-5" />,
  Desserts: <IceCream className="h-5 w-5" />,
  Biryani: <Wheat className="h-5 w-5" />,
  "Fast Food": <Beef className="h-5 w-5" />,
}

export function CuisineFilter({ selectedCuisine, onCuisineChange }: CuisineFilterProps) {
  return (
    <section className="py-6 border-b border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-lg font-semibold text-foreground">Cuisines</h2>
          <span className="text-sm text-muted-foreground">• Filter by type</span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {cuisineTypes.map((cuisine) => (
            <Button
              key={cuisine}
              variant="outline"
              size="sm"
              className={cn(
                "flex-shrink-0 gap-2 rounded-full transition-all duration-200",
                selectedCuisine === cuisine
                  ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20"
                  : "hover:bg-secondary hover:border-primary/50",
              )}
              onClick={() => onCuisineChange(cuisine)}
            >
              {cuisineIcons[cuisine]}
              {cuisine}
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
