import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { CartItem, MenuItem, Restaurant } from "@shared/schema";
import { X, Plus, Minus, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "wouter";

type CartItemWithDetails = CartItem & { menuItem: MenuItem; restaurant: Restaurant };

export default function CartSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const { data: cartItems, isLoading } = useQuery<CartItemWithDetails[]>({
    queryKey: ["/api/cart"],
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ id, quantity }: { id: string; quantity: number }) => {
      return await apiRequest("PATCH", `/api/cart/${id}`, { quantity });
    },
    onSuccess: () => {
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
        description: "Failed to update cart. Please try again.",
        variant: "destructive",
      });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/cart/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Item removed",
        description: "Item has been removed from your cart",
      });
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
        description: "Failed to remove item. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItemMutation.mutate(id);
    } else {
      updateQuantityMutation.mutate({ id, quantity: newQuantity });
    }
  };

  // Calculate totals
  const subtotal = cartItems?.reduce((total, item) => 
    total + (parseFloat(item.menuItem.price) * item.quantity), 0
  ) || 0;
  
  const deliveryFee = cartItems && cartItems.length > 0 
    ? parseFloat(cartItems[0]?.restaurant.deliveryFee || "29.00") 
    : 0;
  
  const taxes = subtotal * 0.05; // 5% tax
  const total = subtotal + deliveryFee + taxes;

  const cartItemCount = cartItems?.reduce((total, item) => total + item.quantity, 0) || 0;

  // Auto-close sidebar when cart is empty
  if (isOpen && cartItemCount === 0) {
    setTimeout(() => setIsOpen(false), 1000);
  }

  return (
    <>
      {/* Cart Toggle Button - Fixed position for easy access */}
      <Button
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full shadow-lg"
        onClick={() => setIsOpen(true)}
        data-testid="button-open-cart"
      >
        <ShoppingCart className="h-6 w-6" />
        {cartItemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs rounded-full w-6 h-6 flex items-center justify-center">
            {cartItemCount}
          </span>
        )}
      </Button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50"
          onClick={() => setIsOpen(false)}
          data-testid="overlay-cart"
        />
      )}

      {/* Cart Sidebar */}
      <div 
        className={`fixed right-0 top-0 h-full w-80 bg-card shadow-xl transform transition-transform duration-300 z-50 border-l border-border ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        data-testid="sidebar-cart"
      >
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-card-foreground" data-testid="text-cart-title">
              Your Cart
            </h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsOpen(false)}
              data-testid="button-close-cart"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="p-6">
            <div className="animate-pulse space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-muted rounded"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : cartItems && cartItems.length > 0 ? (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3 p-3 bg-secondary rounded-lg">
                    <img 
                      src={item.menuItem.imageUrl || "https://images.unsplash.com/photo-1546554137-f86b9593a222?w=60&h=60&fit=crop"} 
                      alt={item.menuItem.name}
                      className="w-12 h-12 rounded object-cover"
                      data-testid={`img-cart-item-${item.id}`}
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-secondary-foreground text-sm line-clamp-1" data-testid={`text-cart-item-name-${item.id}`}>
                        {item.menuItem.name}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-1" data-testid={`text-cart-restaurant-${item.id}`}>
                        {item.restaurant.name}
                      </p>
                      <p className="text-sm font-medium text-primary" data-testid={`text-cart-item-price-${item.id}`}>
                        ₹{item.menuItem.price}
                      </p>
                    </div>
                    <div className="flex flex-col items-center space-y-1">
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          disabled={updateQuantityMutation.isPending}
                          data-testid={`button-decrease-quantity-${item.id}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium w-6 text-center" data-testid={`text-cart-quantity-${item.id}`}>
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          disabled={updateQuantityMutation.isPending}
                          data-testid={`button-increase-quantity-${item.id}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 text-destructive hover:text-destructive"
                        onClick={() => removeItemMutation.mutate(item.id)}
                        disabled={removeItemMutation.isPending}
                        data-testid={`button-remove-cart-item-${item.id}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Footer */}
            <div className="p-6 border-t border-border">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span data-testid="text-cart-subtotal">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Delivery Fee:</span>
                  <span data-testid="text-cart-delivery-fee">
                    {deliveryFee === 0 ? "Free" : `₹${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Taxes:</span>
                  <span data-testid="text-cart-taxes">₹{taxes.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total:</span>
                  <span data-testid="text-cart-total">₹{total.toFixed(2)}</span>
                </div>
              </div>
              
              <Link href="/cart">
                <Button 
                  className="w-full" 
                  onClick={() => setIsOpen(false)}
                  data-testid="button-proceed-to-checkout"
                >
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
            <h4 className="text-lg font-semibold text-card-foreground mb-2" data-testid="text-empty-cart">
              Your cart is empty
            </h4>
            <p className="text-muted-foreground text-sm mb-4" data-testid="text-empty-cart-message">
              Add some delicious food to get started
            </p>
            <Button 
              onClick={() => setIsOpen(false)}
              data-testid="button-continue-browsing"
            >
              Continue Browsing
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
