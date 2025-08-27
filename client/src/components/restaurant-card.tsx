import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Restaurant } from "@shared/schema";
import { Star, Clock, Truck } from "lucide-react";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <Card className="restaurant-card bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all duration-200">
        <img 
          src={restaurant.imageUrl || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=300&fit=crop"} 
          alt={restaurant.name}
          className="w-full h-48 object-cover"
          data-testid={`img-restaurant-${restaurant.id}`}
        />
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg text-card-foreground line-clamp-1" data-testid={`text-restaurant-name-${restaurant.id}`}>
              {restaurant.name}
            </h3>
            <Badge variant="secondary" className="flex items-center space-x-1 bg-green-100 text-green-800">
              <Star className="h-3 w-3 fill-current" />
              <span className="text-sm font-medium" data-testid={`text-restaurant-rating-${restaurant.id}`}>
                {restaurant.rating}
              </span>
            </Badge>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3 line-clamp-1" data-testid={`text-restaurant-cuisine-${restaurant.id}`}>
            {restaurant.cuisine}
          </p>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span data-testid={`text-delivery-time-${restaurant.id}`}>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Truck className="h-4 w-4" />
              <span data-testid={`text-delivery-fee-${restaurant.id}`}>
                {restaurant.deliveryFee === "0.00" ? "Free delivery" : `₹${restaurant.deliveryFee} delivery`}
              </span>
            </div>
          </div>

          {restaurant.description && (
            <p className="text-xs text-muted-foreground line-clamp-2" data-testid={`text-restaurant-description-${restaurant.id}`}>
              {restaurant.description}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
