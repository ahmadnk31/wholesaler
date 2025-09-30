import { Metadata } from 'next'
import { ShoppingCart, Trash2, Plus, Minus, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Shopping Cart - Wholesaler',
  description: 'Review your items and proceed to checkout',
}

// Mock cart data
const cartItems = [
  {
    id: 1,
    title: 'Professional Wireless Bluetooth Headphones',
    brand: 'AudioTech Pro',
    price: 199.99,
    originalPrice: 299.99,
    quantity: 1,
    image: '/api/placeholder/150/150',
    inStock: true,
    color: 'Black',
    size: 'Standard'
  },
  {
    id: 2,
    title: 'Wireless Gaming Mouse RGB',
    brand: 'GameTech',
    price: 79.99,
    originalPrice: 99.99,
    quantity: 2,
    image: '/api/placeholder/150/150',
    inStock: true,
    color: 'White',
    size: null
  },
  {
    id: 3,
    title: 'USB-C Charging Cable 6ft',
    brand: 'TechCables',
    price: 19.99,
    originalPrice: 29.99,
    quantity: 3,
    image: '/api/placeholder/150/150',
    inStock: false,
    color: 'Black',
    size: '6ft'
  }
]

const recommendedItems = [
  {
    id: 4,
    title: 'Laptop Stand Adjustable',
    price: 39.99,
    originalPrice: 59.99,
    image: '/api/placeholder/150/150',
    rating: 4.5
  },
  {
    id: 5,
    title: 'Wireless Phone Charger',
    price: 29.99,
    originalPrice: 39.99,
    image: '/api/placeholder/150/150',
    rating: 4.3
  },
  {
    id: 6,
    title: 'Bluetooth Speaker Portable',
    price: 89.99,
    originalPrice: 119.99,
    image: '/api/placeholder/150/150',
    rating: 4.6
  }
]

export default function CartPage() {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 50 ? 0 : 9.99
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
          <p className="text-muted-foreground">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg line-clamp-2">
                            <Link href={`/product/${item.id}`} className="hover:text-primary">
                              {item.title}
                            </Link>
                          </h3>
                          <p className="text-muted-foreground">{item.brand}</p>
                          {!item.inStock && (
                            <Badge variant="destructive" className="mt-1">Out of Stock</Badge>
                          )}
                        </div>
                        <Button variant="ghost" size="sm">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Product Options */}
                      <div className="flex flex-wrap gap-4 text-sm">
                        {item.color && (
                          <div>
                            <span className="text-muted-foreground">Color: </span>
                            <span className="font-medium">{item.color}</span>
                          </div>
                        )}
                        {item.size && (
                          <div>
                            <span className="text-muted-foreground">Size: </span>
                            <span className="font-medium">{item.size}</span>
                          </div>
                        )}
                      </div>

                      {/* Price and Quantity */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xl font-bold text-red-500">${item.price}</span>
                          {item.originalPrice && (
                            <span className="text-muted-foreground line-through">
                              ${item.originalPrice}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          {/* Quantity Controls */}
                          <div className="flex items-center border rounded-lg">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Input 
                              value={item.quantity} 
                              className="w-16 h-8 text-center border-0" 
                              readOnly 
                            />
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>

                          {/* Remove Button */}
                          <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="text-right">
                        <span className="text-lg font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Recommended Items */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Recommended for You</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {recommendedItems.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h4 className="font-medium text-sm line-clamp-2 mb-2">{item.title}</h4>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-bold text-sm">${item.price}</span>
                        <span className="text-xs text-muted-foreground line-through">
                          ${item.originalPrice}
                        </span>
                      </div>
                      <Button size="sm" className="w-full">
                        <Plus className="h-3 w-3 mr-1" />
                        Add
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                <Separator />
                
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                {shipping > 0 && (
                  <div className="text-sm text-center p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    Add ${(50 - subtotal).toFixed(2)} more for FREE shipping
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Promo Code */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Promo Code</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input placeholder="Enter promo code" />
                  <Button variant="outline">Apply</Button>
                </div>
              </CardContent>
            </Card>

            {/* Checkout Buttons */}
            <div className="space-y-3">
              <Button size="lg" className="w-full">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Proceed to Checkout
              </Button>
              <Button variant="outline" size="lg" className="w-full" asChild>
                <Link href="/">Continue Shopping</Link>
              </Button>
            </div>

            {/* Security Notice */}
            <div className="text-center text-sm text-muted-foreground">
              <p>🔒 Secure checkout with 256-bit SSL encryption</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
