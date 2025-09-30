import { Metadata } from 'next'
import { CheckCircle, Package, Download, Star, RotateCcw, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Order Confirmation - Wholesaler',
  description: 'Your order has been successfully placed',
}

const orderDetails = {
  orderNumber: 'WS-2025-001247',
  orderDate: '2025-01-10',
  estimatedDelivery: '2025-01-17',
  total: 309.97,
  status: 'confirmed',
  items: [
    {
      id: 1,
      title: 'Professional Wireless Bluetooth Headphones',
      price: 199.99,
      quantity: 1,
      image: '/api/placeholder/80/80'
    },
    {
      id: 2,
      title: 'Wireless Gaming Mouse RGB',
      price: 79.99,
      quantity: 2,
      image: '/api/placeholder/80/80'
    }
  ],
  shippingAddress: {
    name: 'John Doe',
    address: '123 Main St, Apt 4B',
    city: 'New York, NY 10001',
    country: 'United States'
  }
}

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground mb-4">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
          <div className="inline-flex items-center space-x-2 bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 px-4 py-2 rounded-lg">
            <span className="font-semibold">Order #</span>
            <span className="font-mono">{orderDetails.orderNumber}</span>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-green-600 font-medium">Order Placed</span>
            </div>
            <div className="w-12 h-px bg-border"></div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-primary"></div>
              <span className="font-medium">Processing</span>
            </div>
            <div className="w-12 h-px bg-border"></div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full border border-border"></div>
              <span className="text-muted-foreground">Shipped</span>
            </div>
            <div className="w-12 h-px bg-border"></div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full border border-border"></div>
              <span className="text-muted-foreground">Delivered</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Order Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orderDetails.items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded border"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold line-clamp-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                        <p className="font-medium">${item.price.toFixed(2)} each</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Shipping Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Delivery Address</h4>
                    <div className="text-muted-foreground">
                      <p>{orderDetails.shippingAddress.name}</p>
                      <p>{orderDetails.shippingAddress.address}</p>
                      <p>{orderDetails.shippingAddress.city}</p>
                      <p>{orderDetails.shippingAddress.country}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-1">Order Date</h4>
                      <p className="text-muted-foreground">{orderDetails.orderDate}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Estimated Delivery</h4>
                      <p className="text-muted-foreground">{orderDetails.estimatedDelivery}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* What's Next */}
            <Card>
              <CardHeader>
                <CardTitle>What's Next?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Order Confirmation Email</h4>
                      <p className="text-sm text-muted-foreground">You'll receive a confirmation email with order details within a few minutes.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Processing</h4>
                      <p className="text-sm text-muted-foreground">We'll prepare your items for shipment within 24-48 hours.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Shipping Updates</h4>
                      <p className="text-sm text-muted-foreground">You'll receive tracking information once your order ships.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary & Actions */}
          <div className="space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>$279.98</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>$9.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>$20.00</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${orderDetails.total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" asChild>
                  <Link href="/account/orders">
                    <Package className="h-4 w-4 mr-2" />
                    Track Your Order
                  </Link>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/account/orders">
                    <Download className="h-4 w-4 mr-2" />
                    Download Invoice
                  </Link>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/">
                    Continue Shopping
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Customer Support */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <p className="text-muted-foreground">
                    If you have any questions about your order, our customer support team is here to help.
                  </p>
                  <div className="space-y-2">
                    <Button variant="link" className="h-auto p-0 text-sm" asChild>
                      <Link href="/support">Contact Support</Link>
                    </Button>
                    <Button variant="link" className="h-auto p-0 text-sm" asChild>
                      <Link href="/faq">View FAQ</Link>
                    </Button>
                    <Button variant="link" className="h-auto p-0 text-sm" asChild>
                      <Link href="/returns">Return Policy</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Sharing */}
            <Card>
              <CardHeader>
                <CardTitle>Share Your Purchase</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Love what you bought? Share it with friends!
                  </p>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      Share
                    </Button>
                    <Button variant="outline" size="sm">
                      <Star className="h-4 w-4 mr-1" />
                      Review
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
