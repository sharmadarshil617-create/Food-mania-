"use client"

import { useState } from "react"
import { Star, Clock, Award, ChevronDown, ChevronUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Restaurant } from "@/lib/data"

interface RestaurantCardProps {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <Card className="group overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image || "/placeholder.svg"}
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay Badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {restaurant.isPromoted && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground shadow-lg">
            <Award className="h-3 w-3 mr-1" />
            Promoted
          </Badge>
        )}

        {restaurant.discount && (
          <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground shadow-lg">
            {restaurant.discount}
          </Badge>
        )}

        {/* Rating */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 rounded-md bg-card/90 backdrop-blur-sm">
          <Star className="h-4 w-4 fill-primary text-primary" />
          <span className="font-semibold text-sm text-foreground">{restaurant.rating}</span>
        </div>

        {/* Delivery Time */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-md bg-card/90 backdrop-blur-sm">
          <Clock className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{restaurant.deliveryTime}</span>
        </div>
      </div>

      <CardContent className="p-4">
        {/* Restaurant Info */}
        <div className="mb-3">
          <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-muted-foreground line-clamp-1">{restaurant.cuisine.join(", ")}</span>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-muted-foreground">₹{restaurant.priceForTwo} for two</span>
            <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">{restaurant.city}</span>
          </div>
        </div>

        {/* Menu Toggle */}
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-between text-primary hover:text-primary hover:bg-primary/10"
          onClick={() => setShowMenu(!showMenu)}
        >
          <span>View Menu</span>
          {showMenu ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>

        {/* Menu Preview */}
        <div
          className={cn(
            "grid gap-2 overflow-hidden transition-all duration-300",
            showMenu ? "mt-3 max-h-[400px] opacity-100" : "max-h-0 opacity-0",
          )}
        >
          {restaurant.menu.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <div className="flex-shrink-0 mt-1">
                {item.isVeg ? (
                  <div className="w-4 h-4 border-2 border-green-600 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-green-600" />
                  </div>
                ) : (
                  <div className="w-4 h-4 border-2 border-red-600 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-red-600" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm text-foreground line-clamp-1">{item.name}</span>
                  {item.isBestseller && (
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0 bg-primary/10 text-primary">
                      Bestseller
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{item.description}</p>
              </div>
              <span className="font-semibold text-sm text-foreground flex-shrink-0">₹{item.price}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
