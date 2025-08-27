import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { MenuItem } from "@shared/schema";
import { Leaf, Plus } from "lucide-react";

interface MenuItemProps {
  menuItem: MenuItem;
  onAddToCart: () => void;
  isLoading?: boolean;
}

export default function MenuItemComponent({ menuItem, onAddToCart, isLoading }: MenuItemProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center space-x-4">
          <img 
            src={menuItem.imageUrl || "https://images.unsplash.com/photo-1546554137-f86b9593a222?w=150&h=150&fit=crop"} 
            alt={menuItem.name}
            className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
            data-testid={`img-menu-item-${menuItem.id}`}
          />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h4 className="font-semibold text-lg text-card-foreground line-clamp-1" data-testid={`text-menu-item-name-${menuItem.id}`}>
                  {menuItem.name}
                </h4>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-lg font-bold text-primary" data-testid={`text-menu-item-price-${menuItem.id}`}>
                    ₹{menuItem.price}
                  </span>
                  {menuItem.isVegetarian && (
                    <Badge variant="secondary" className="flex items-center space-x-1 bg-green-100 text-green-800">
                      <Leaf className="h-3 w-3" />
                      <span className="text-xs">Veg</span>
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            
            {menuItem.description && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2" data-testid={`text-menu-item-description-${menuItem.id}`}>
                {menuItem.description}
              </p>
            )}
            
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-xs" data-testid={`badge-category-${menuItem.id}`}>
                {menuItem.category}
              </Badge>
              
              <Button
                onClick={onAddToCart}
                disabled={!menuItem.isAvailable || isLoading}
                className="flex items-center space-x-1"
                size="sm"
                data-testid={`button-add-to-cart-${menuItem.id}`}
              >
                <Plus className="h-4 w-4" />
                <span>{isLoading ? "Adding..." : "Add"}</span>
              </Button>
            </div>
            
            {!menuItem.isAvailable && (
              <p className="text-sm text-destructive mt-2" data-testid={`text-unavailable-${menuItem.id}`}>
                Currently unavailable
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
