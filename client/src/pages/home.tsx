import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import RestaurantCard from "@/components/restaurant-card";
import SearchBar from "@/components/search-bar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Restaurant } from "@shared/schema";
import { Flame, Clock, Star, Tag, Leaf } from "lucide-react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("");

  const { data: restaurants, isLoading } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants", search, selectedCuisine],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (selectedCuisine) params.append("cuisine", selectedCuisine);
      
      const response = await fetch(`/api/restaurants?${params}`);
      if (!response.ok) throw new Error("Failed to fetch restaurants");
      return response.json();
    },
  });

  const categories = [
    { name: "Popular", icon: Flame, active: true },
    { name: "Fast Delivery", icon: Clock, active: false },
    { name: "Top Rated", icon: Star, active: false },
    { name: "Offers", icon: Tag, active: false },
    { name: "Vegetarian", icon: Leaf, active: false },
  ];

  const popularCategories = [
    { name: "Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200&h=200&fit=crop" },
    { name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop" },
    { name: "Sushi", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&h=200&fit=crop" },
    { name: "Indian", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=200&fit=crop" },
    { name: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38174c4a6779?w=200&h=200&fit=crop" },
    { name: "Pasta", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=200&h=200&fit=crop" },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <section className="mb-12">
        <div 
          className="relative bg-gradient-to-r from-primary to-accent rounded-2xl overflow-hidden h-64 md:h-80"
          style={{
            backgroundImage: "linear-gradient(rgba(255, 107, 53, 0.8), rgba(241, 196, 64, 0.8)), url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=400&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div className="relative z-10 h-full flex items-center">
            <div className="px-8 md:px-12">
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-4" data-testid="text-hero-title">
                Hungry? We've got you covered!
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-6" data-testid="text-hero-subtitle">
                Order from your favorite restaurants and get it delivered in minutes
              </p>
              <SearchBar onSearch={setSearch} data-testid="search-restaurants" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Filters */}
      <section className="mb-8">
        <div className="flex items-center space-x-4 overflow-x-auto pb-2">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Button
                key={category.name}
                variant={category.active ? "default" : "secondary"}
                className="flex items-center space-x-2 whitespace-nowrap"
                data-testid={`filter-${category.name.toLowerCase().replace(' ', '-')}`}
              >
                <IconComponent className="h-4 w-4" />
                <span>{category.name}</span>
              </Button>
            );
          })}
        </div>
      </section>

      {/* Restaurant Listings */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground" data-testid="text-restaurants-title">
            Restaurants Near You
          </h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <select 
              className="border border-input rounded-md px-3 py-1 text-sm focus:ring-1 focus:ring-ring"
              data-testid="select-sort"
            >
              <option value="relevance">Relevance</option>
              <option value="delivery-time">Delivery Time</option>
              <option value="rating">Rating</option>
              <option value="cost">Cost: Low to High</option>
            </select>
          </div>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
                <Skeleton className="w-full h-48" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants?.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}

        {!isLoading && restaurants && restaurants.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg" data-testid="text-no-restaurants">
              No restaurants found. Try adjusting your search criteria.
            </p>
          </div>
        )}
      </section>

      {/* Popular Categories */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-categories-title">
          Popular Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popularCategories.map((category) => (
            <button
              key={category.name}
              className="text-center cursor-pointer hover:scale-105 transition-transform group"
              onClick={() => setSelectedCuisine(category.name)}
              data-testid={`category-${category.name.toLowerCase()}`}
            >
              <img 
                src={category.image} 
                alt={`${category.name} category`}
                className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full object-cover shadow-md group-hover:shadow-lg transition-shadow"
              />
              <p className="mt-2 text-sm font-medium text-foreground">{category.name}</p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
