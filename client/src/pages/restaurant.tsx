import { useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import MenuItemComponent from "@/components/menu-item";
import type { Restaurant, MenuItem } from "@shared/schema";
import { Star, Clock, Truck, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function RestaurantPage() {
  const [, params] = useRoute("/restaurant/:id");
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: restaurant, isLoading: restaurantLoading } = useQuery<Restaurant>({
    queryKey: ["/api/restaurants", params?.id],
    enabled: !!params?.id,
  });

  const { data: menuItems, isLoading: menuLoading } = useQuery<MenuItem[]>({
    queryKey: ["/api/restaurants", params?.id, "menu"],
    enabled: !!params?.id,
  });

  const addToCartMutation = useMutation({
    mutationFn: async (data: { menuItemId: string; quantity: number }) => {
      return await apiRequest("POST", "/api/cart", data);
    },
    onSuccess: () => {
      toast({
        title: "Added to cart",
        description: "Item has been added to your cart successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = (menuItemId: string, price: string) => {
    addToCartMutation.mutate({ menuItemId, quantity: 1 });
  };

  if (restaurantLoading) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <Skeleton className="h-48 w-full rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-1/2" />
          <div className="flex space-x-4">
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-6 w-16" />
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <p className="text-muted-foreground" data-testid="text-restaurant-not-found">Restaurant not found</p>
        <Link href="/">
          <Button className="mt-4" data-testid="button-back-home">Back to Home</Button>
        </Link>
      </div>
    );
  }

  const categories = Array.from(new Set(menuItems?.map(item => item.category) || []));
  const filteredItems = selectedCategory === "all" 
    ? menuItems 
    : menuItems?.filter(item => item.category === selectedCategory);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <div className="p-6 pb-0">
        <Link href="/">
          <Button variant="ghost" className="mb-4" data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Restaurants
          </Button>
        </Link>
      </div>

      {/* Restaurant Header */}
      <div className="relative">
        <img 
          src={restaurant.imageUrl || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop"} 
          alt={restaurant.name}
          className="w-full h-48 object-cover"
          data-testid="img-restaurant"
        />
        <div className="absolute bottom-4 left-4 text-white">
          <h1 className="text-2xl font-bold" data-testid="text-restaurant-name">{restaurant.name}</h1>
          <p className="text-sm opacity-90" data-testid="text-restaurant-cuisine">{restaurant.cuisine}</p>
        </div>
      </div>
      
      {/* Restaurant Info */}
      <Card className="mx-6 -mt-6 relative z-10 mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-current text-yellow-500" />
                <span data-testid="text-restaurant-rating">{restaurant.rating}</span>
              </Badge>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span data-testid="text-delivery-time">{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Truck className="h-4 w-4" />
                <span data-testid="text-delivery-fee">
                  {restaurant.deliveryFee === "0.00" ? "Free delivery" : `₹${restaurant.deliveryFee} delivery`}
                </span>
              </div>
            </div>
          </div>
          {restaurant.description && (
            <p className="text-muted-foreground mt-4" data-testid="text-restaurant-description">
              {restaurant.description}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Menu Categories */}
      <div className="px-6 mb-6">
        <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => setSelectedCategory("all")}
            className="whitespace-nowrap"
            data-testid="button-category-all"
          >
            All Items
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
              data-testid={`button-category-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="space-y-4">
          {menuLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <Skeleton className="w-20 h-20 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-6 w-1/3" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                    <Skeleton className="h-10 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            filteredItems?.map((item) => (
              <MenuItemComponent
                key={item.id}
                menuItem={item}
                onAddToCart={() => handleAddToCart(item.id, item.price)}
                isLoading={addToCartMutation.isPending}
              />
            ))
          )}
        </div>

        {!menuLoading && (!filteredItems || filteredItems.length === 0) && (
          <div className="text-center py-12">
            <p className="text-muted-foreground" data-testid="text-no-menu-items">
              No menu items available for this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
