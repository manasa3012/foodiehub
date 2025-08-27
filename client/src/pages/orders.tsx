import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import type { Order, Restaurant, OrderItem, MenuItem } from "@shared/schema";
import { Clock, MapPin, CreditCard, Package, CheckCircle, Truck } from "lucide-react";

type OrderWithDetails = Order & { 
  restaurant: Restaurant; 
  orderItems: (OrderItem & { menuItem: MenuItem })[];
};

export default function Orders() {
  const { data: orders, isLoading } = useQuery<OrderWithDetails[]>({
    queryKey: ["/api/orders"],
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "preparing":
        return <Package className="h-4 w-4" />;
      case "out_for_delivery":
        return <Truck className="h-4 w-4" />;
      case "delivered":
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary";
      case "preparing":
        return "default";
      case "out_for_delivery":
        return "default";
      case "delivered":
        return "secondary";
      default:
        return "secondary";
    }
  };

  const formatStatus = (status: string) => {
    return status.split("_").map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <Skeleton className="h-8 w-1/4" />
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Skeleton className="h-6 w-1/3" />
                  <Skeleton className="h-6 w-20" />
                </div>
                <Skeleton className="h-4 w-1/2" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <Package className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2" data-testid="text-no-orders">
          No orders yet
        </h1>
        <p className="text-muted-foreground" data-testid="text-no-orders-subtitle">
          When you place orders, they'll appear here
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-foreground mb-8" data-testid="text-orders-title">
        Your Orders
      </h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <Card key={order.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <img 
                      src={order.restaurant.imageUrl || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=50&h=50&fit=crop"} 
                      alt={order.restaurant.name}
                      className="w-8 h-8 rounded object-cover"
                      data-testid={`img-restaurant-${order.id}`}
                    />
                    <span data-testid={`text-restaurant-name-${order.id}`}>
                      {order.restaurant.name}
                    </span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1" data-testid={`text-order-date-${order.id}`}>
                    Ordered on {new Date(order.createdAt!).toLocaleDateString()} at {new Date(order.createdAt!).toLocaleTimeString()}
                  </p>
                </div>
                <Badge 
                  variant={getStatusColor(order.status) as any} 
                  className="flex items-center space-x-1"
                  data-testid={`badge-status-${order.id}`}
                >
                  {getStatusIcon(order.status)}
                  <span>{formatStatus(order.status)}</span>
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Order Items */}
              <div className="space-y-2">
                <h4 className="font-medium text-foreground" data-testid={`text-items-title-${order.id}`}>
                  Order Items
                </h4>
                {order.orderItems.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium" data-testid={`text-item-name-${order.id}-${index}`}>
                        {item.menuItem.name}
                      </span>
                      <span className="text-muted-foreground" data-testid={`text-item-quantity-${order.id}-${index}`}>
                        × {item.quantity}
                      </span>
                    </div>
                    <span data-testid={`text-item-total-${order.id}-${index}`}>
                      ₹{(parseFloat(item.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Order Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Delivery Address</p>
                    <p className="text-muted-foreground" data-testid={`text-delivery-address-${order.id}`}>
                      {order.deliveryAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <CreditCard className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Payment Method</p>
                    <p className="text-muted-foreground capitalize" data-testid={`text-payment-method-${order.id}`}>
                      {order.paymentMethod.replace("_", " ")}
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span data-testid={`text-subtotal-${order.id}`}>
                      ₹{(parseFloat(order.totalAmount) - parseFloat(order.deliveryFee) - parseFloat(order.taxes)).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery:</span>
                    <span data-testid={`text-delivery-fee-${order.id}`}>₹{order.deliveryFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes:</span>
                    <span data-testid={`text-taxes-${order.id}`}>₹{order.taxes}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span data-testid={`text-total-${order.id}`}>₹{order.totalAmount}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
