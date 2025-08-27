import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Utensils, Clock, Star, Truck, MapPin, Users } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm sticky top-0 z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Utensils className="h-6 w-6" />
              </div>
              <h1 className="text-xl font-bold text-foreground">FoodieHub</h1>
            </div>
            
            <Button onClick={handleLogin} data-testid="button-login">
              Login
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-accent py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
            Hungry? We've got you covered!
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Order from your favorite restaurants and get it delivered in minutes
          </p>
          <Button 
            onClick={handleLogin} 
            size="lg" 
            className="bg-white text-primary hover:bg-gray-100 font-semibold px-8 py-3"
            data-testid="button-order-now"
          >
            Order Now
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-features-title">
              Why Choose FoodieHub?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-features-subtitle">
              We make food delivery simple, fast, and reliable
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2" data-testid="text-feature-fast">Fast Delivery</h3>
                <p className="text-muted-foreground" data-testid="text-feature-fast-desc">
                  Get your food delivered in 30 minutes or less
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2" data-testid="text-feature-quality">Top Quality</h3>
                <p className="text-muted-foreground" data-testid="text-feature-quality-desc">
                  Only the best restaurants with high ratings
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2" data-testid="text-feature-tracking">Order Tracking</h3>
                <p className="text-muted-foreground" data-testid="text-feature-tracking-desc">
                  Track your order in real-time from kitchen to doorstep
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-restaurants">500+</div>
              <div className="text-muted-foreground" data-testid="text-stat-restaurants-label">Restaurants</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-customers">50K+</div>
              <div className="text-muted-foreground" data-testid="text-stat-customers-label">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-orders">100K+</div>
              <div className="text-muted-foreground" data-testid="text-stat-orders-label">Orders Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-cities">25+</div>
              <div className="text-muted-foreground" data-testid="text-stat-cities-label">Cities</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-cta-title">
            Ready to order?
          </h2>
          <p className="text-muted-foreground text-lg mb-8" data-testid="text-cta-subtitle">
            Join thousands of satisfied customers and experience the best food delivery service
          </p>
          <Button 
            onClick={handleLogin} 
            size="lg" 
            className="px-8 py-3"
            data-testid="button-get-started"
          >
            Get Started
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                  <Utensils className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground">FoodieHub</h3>
              </div>
              <p className="text-muted-foreground">Your favorite food, delivered fast and fresh to your doorstep.</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About Us</a></li>
                <li><a href="#" className="hover:text-foreground">Careers</a></li>
                <li><a href="#" className="hover:text-foreground">Press</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground">Safety</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Users className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>FoodieHub - Your favorite food delivery app</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
