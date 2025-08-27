import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import type { User } from "@shared/schema";
import { User as UserIcon, Mail, Phone, MapPin, LogOut, Star, Package, Clock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Profile() {
  const { toast } = useToast();
  const { user, isLoading } = useAuth();

  const handleLogout = () => {
    toast({
      title: "Logging out",
      description: "You are being logged out...",
    });
    setTimeout(() => {
      window.location.href = "/api/logout";
    }, 500);
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-20 w-20 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <UserIcon className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2" data-testid="text-no-user">
          User not found
        </h1>
        <p className="text-muted-foreground" data-testid="text-no-user-subtitle">
          Please try logging in again
        </p>
        <Button onClick={handleLogout} className="mt-4" data-testid="button-login-again">
          Login Again
        </Button>
      </div>
    );
  }

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    const first = firstName?.[0] || "";
    const last = lastName?.[0] || "";
    return (first + last).toUpperCase() || "U";
  };

  const getFullName = (firstName?: string | null, lastName?: string | null) => {
    return [firstName, lastName].filter(Boolean).join(" ") || "User";
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Profile Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-6">
          <Avatar className="h-20 w-20">
            <AvatarImage 
              src={user.profileImageUrl || ""} 
              alt={getFullName(user.firstName, user.lastName)}
              data-testid="img-profile-avatar"
            />
            <AvatarFallback className="text-2xl font-semibold" data-testid="text-profile-initials">
              {getInitials(user.firstName, user.lastName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold text-foreground" data-testid="text-profile-name">
              {getFullName(user.firstName, user.lastName)}
            </h1>
            <p className="text-muted-foreground" data-testid="text-profile-email">{user.email}</p>
            <Badge variant="secondary" className="mt-2" data-testid="badge-member-since">
              Member since {new Date(user.createdAt!).toLocaleDateString()}
            </Badge>
          </div>
        </div>
        <Button 
          variant="outline" 
          onClick={handleLogout}
          className="flex items-center space-x-2"
          data-testid="button-logout"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </Button>
      </div>

      {/* Profile Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <UserIcon className="h-5 w-5" />
              <span data-testid="text-personal-info-title">Personal Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">First Name</label>
                <p className="text-foreground" data-testid="text-first-name">
                  {user.firstName || "Not provided"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Last Name</label>
                <p className="text-foreground" data-testid="text-last-name">
                  {user.lastName || "Not provided"}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <div>
                <label className="text-sm font-medium text-muted-foreground">Email</label>
                <p className="text-foreground" data-testid="text-email">{user.email}</p>
              </div>
            </div>

            {user.phone && (
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Phone</label>
                  <p className="text-foreground" data-testid="text-phone">{user.phone}</p>
                </div>
              </div>
            )}

            {user.address && (
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Address</label>
                  <p className="text-foreground" data-testid="text-address">{user.address}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Account Stats */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Package className="h-5 w-5" />
                <span data-testid="text-orders-title">Orders</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-total-orders">-</div>
                <p className="text-muted-foreground text-sm">Total Orders</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="h-5 w-5" />
                <span data-testid="text-favorites-title">Favorites</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-favorite-restaurants">-</div>
                <p className="text-muted-foreground text-sm">Favorite Restaurants</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span data-testid="text-recent-activity-title">Recent Activity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm text-center" data-testid="text-no-recent-activity">
                No recent activity
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle data-testid="text-quick-actions-title">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button variant="outline" data-testid="button-view-orders">
                <Package className="h-4 w-4 mr-2" />
                View Orders
              </Button>
              <Button variant="outline" data-testid="button-browse-restaurants">
                <Star className="h-4 w-4 mr-2" />
                Browse Restaurants
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
