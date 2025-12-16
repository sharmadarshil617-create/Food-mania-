"use client"

import { useState, useMemo, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CuisineFilter } from "@/components/cuisine-filter"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { Chatbot } from "@/components/chatbot"
import { Footer } from "@/components/footer"
import { restaurants } from "@/lib/data"

export default function Home() {
  const [selectedCity, setSelectedCity] = useState("All Cities")
  const [selectedCuisine, setSelectedCuisine] = useState("All Cuisines")
  const [searchQuery, setSearchQuery] = useState("")
  const restaurantsRef = useRef<HTMLDivElement>(null)

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesCity = selectedCity === "All Cities" || restaurant.city === selectedCity
      const matchesCuisine = selectedCuisine === "All Cuisines" || restaurant.cuisine.includes(selectedCuisine)
      const matchesSearch =
        searchQuery === "" ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))

      return matchesCity && matchesCuisine && matchesSearch
    })
  }, [selectedCity, selectedCuisine, searchQuery])

  const handleExplore = () => {
    restaurantsRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <HeroSection onExplore={handleExplore} />

      <div ref={restaurantsRef}>
        <CuisineFilter selectedCuisine={selectedCuisine} onCuisineChange={setSelectedCuisine} />
      </div>

      <RestaurantGrid restaurants={filteredRestaurants} selectedCity={selectedCity} selectedCuisine={selectedCuisine} />

      <Footer />

      <Chatbot />
    </main>
  )
}
