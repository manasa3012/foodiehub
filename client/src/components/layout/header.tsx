import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import SearchBar from "@/components/search-bar";
import { useAuth } from "@/hooks/useAuth";
import type { CartItem, MenuItem, Restaurant } from "@shared/schema";
import { Utensils, ShoppingCart, MapPin, User, Package, LogOut, Menu, X } from "lucide-react";

type CartItemWithDetails = CartItem & { menuItem: MenuItem; restaurant: Restaurant };

export default function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  const { data: cartItems } = useQuery<CartItemWithDetails[]>({
    queryKey: ["/api/cart"],
  });

  const handleSearch = (query: string) => {
    // Handle search functionality
    if (location !== "/") {
      window.location.href = `/?search=${encodeURIComponent(query)}`;
    }
  };

  const cartItemCount = cartItems?.reduce((total, item) => total + item.quantity, 0) || 0;

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    const first = firstName?.[0] || "";
    const last = lastName?.[0] || "";
    return (first + last).toUpperCase() || "U";
  };

  const getFullName = (firstName?: string | null, lastName?: string | null) => {
    return [firstName, lastName].filter(Boolean).join(" ") || "User";
  };

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-4 cursor-pointer" data-testid="link-logo">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Utensils className="h-6 w-6" />
              </div>
              <h1 className="text-xl font-bold text-foreground hidden sm:block">FoodieHub</h1>
            </div>
          </Link>
          
          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <SearchBar onSearch={handleSearch} data-testid="search-header" />
          </div>
          
          {/* Navigation Items */}
          <div className="flex items-center space-x-4">
            {/* Location - Hidden on small screens */}
            <Button 
              variant="ghost" 
              className="hidden lg:flex items-center space-x-1"
              data-testid="button-location"
            >
              <MapPin className="h-4 w-4" />
              <span>Mumbai</span>
            </Button>
            
            {/* Cart Icon */}
            <Link href="/cart">
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative" 
                data-testid="button-cart"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
                    data-testid="badge-cart-count"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>
            
            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full" data-testid="button-user-menu">
                  <Avatar className="h-8 w-8">
                    <AvatarImage 
                      src={user?.profileImageUrl || ""} 
                      alt={getFullName(user?.firstName, user?.lastName)}
                    />
                    <AvatarFallback>
                      {getInitials(user?.firstName, user?.lastName)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none" data-testid="text-user-name">
                      {getFullName(user?.firstName, user?.lastName)}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground" data-testid="text-user-email">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/profile">
                  <DropdownMenuItem data-testid="menuitem-profile">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                </Link>
                <Link href="/orders">
                  <DropdownMenuItem data-testid="menuitem-orders">
                    <Package className="mr-2 h-4 w-4" />
                    <span>Orders</span>
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => window.location.href = "/api/logout"}
                  data-testid="menuitem-logout"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <div className="space-y-4">
              <SearchBar onSearch={handleSearch} data-testid="search-mobile" />
              <Button 
                variant="ghost" 
                className="w-full justify-start"
                data-testid="button-location-mobile"
              >
                <MapPin className="h-4 w-4 mr-2" />
                Mumbai
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
