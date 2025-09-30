import { Metadata } from 'next'
import { ShoppingCart, Heart, Share2, Star, Truck, Shield, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Product Details - Wholesaler',
  description: 'View detailed product information, reviews, and specifications',
}

// Mock product data
const product = {
  id: 1,
  title: 'Professional Wireless Bluetooth Headphones with Active Noise Cancellation',
  brand: 'AudioTech Pro',
  price: 199.99,
  originalPrice: 299.99,
  discount: 33,
  rating: 4.6,
  reviewCount: 2847,
  inStock: true,
  stockCount: 47,
  category: 'Electronics > Audio > Headphones',
  images: [
    '/api/placeholder/600/600',
    '/api/placeholder/600/600',
    '/api/placeholder/600/600',
    '/api/placeholder/600/600'
  ],
  variants: {
    colors: [
      { 
        name: 'Midnight Black', 
        value: 'black', 
        hex: '#000000',
        available: true,
        stock: 47
      },
      { 
        name: 'Silver', 
        value: 'silver', 
        hex: '#C0C0C0',
        available: true,
        stock: 23
      },
      { 
        name: 'Rose Gold', 
        value: 'rose-gold', 
        hex: '#E8B4A0',
        available: true,
        stock: 15
      },
      { 
        name: 'Navy Blue', 
        value: 'navy', 
        hex: '#1E3A8A',
        available: false,
        stock: 0
      }
    ],
    sizes: [
      { 
        name: 'Standard', 
        value: 'standard',
        priceAdjustment: 0,
        available: true,
        stock: 85
      }
    ],
    styles: [
      {
        name: 'Wireless Only',
        value: 'wireless',
        priceAdjustment: 0,
        description: 'Bluetooth connectivity only',
        available: true,
        stock: 50
      },
      {
        name: 'Wireless + Wired',
        value: 'hybrid',
        priceAdjustment: 29.99,
        description: 'Includes 3.5mm cable for wired use',
        available: true,
        stock: 35
      }
    ]
  },
  features: [
    'Active Noise Cancellation',
    '30-hour battery life',
    'Premium leather comfort',
    'Hi-Res Audio certified',
    'Quick charge: 5 min = 3 hours',
    'Multi-device connectivity'
  ],
  specifications: {
    'Driver Size': '40mm',
    'Frequency Response': '4Hz - 40kHz',
    'Impedance': '32 ohms',
    'Sensitivity': '100 dB/mW',
    'Battery Life': '30 hours (ANC on)',
    'Charging Time': '3 hours',
    'Weight': '290g',
    'Connectivity': 'Bluetooth 5.3, USB-C'
  }
}

const reviews = [
  {
    id: 1,
    user: 'John D.',
    avatar: '/api/placeholder/40/40',
    rating: 5,
    date: '2024-09-15',
    title: 'Excellent sound quality!',
    content: 'These headphones exceeded my expectations. The noise cancellation is incredible and the sound quality is crystal clear. Worth every penny!',
    helpful: 23,
    verified: true
  },
  {
    id: 2,
    user: 'Sarah M.',
    avatar: '/api/placeholder/40/40',
    rating: 4,
    date: '2024-09-10',
    title: 'Great for long flights',
    content: 'Used these on a 12-hour flight and they were comfortable the entire time. Battery life is as advertised. Only minor complaint is they could be a bit tighter.',
    helpful: 18,
    verified: true
  },
  {
    id: 3,
    user: 'Mike R.',
    avatar: '/api/placeholder/40/40',
    rating: 5,
    date: '2024-09-05',
    title: 'Perfect for work from home',
    content: 'The noise cancellation helps me focus during video calls. Sound quality for music is also fantastic. Highly recommend!',
    helpful: 15,
    verified: true
  }
]

const relatedProducts = [
  {
    id: 2,
    title: 'Wireless Earbuds Pro',
    price: 149.99,
    originalPrice: 199.99,
    rating: 4.4,
    image: '/api/placeholder/200/200'
  },
  {
    id: 3,
    title: 'Gaming Headset RGB',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.2,
    image: '/api/placeholder/200/200'
  },
  {
    id: 4,
    title: 'Studio Monitor Headphones',
    price: 249.99,
    originalPrice: 299.99,
    rating: 4.7,
    image: '/api/placeholder/200/200'
  },
  {
    id: 5,
    title: 'Bluetooth Speaker Portable',
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.3,
    image: '/api/placeholder/200/200'
  }
]

const ratingBreakdown = [
  { stars: 5, count: 1847, percentage: 65 },
  { stars: 4, count: 623, percentage: 22 },
  { stars: 3, count: 228, percentage: 8 },
  { stars: 2, count: 114, percentage: 4 },
  { stars: 1, count: 35, percentage: 1 }
]

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-foreground">Electronics</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-foreground">Audio</Link>
            <span>/</span>
            <span className="text-foreground">Headphones</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden border">
              <img 
                src={product.images[0]} 
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <div key={index} className="aspect-square rounded-lg overflow-hidden border cursor-pointer hover:opacity-80">
                  <img 
                    src={image} 
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2">{product.brand}</Badge>
              <h1 className="text-2xl lg:text-3xl font-bold mb-2">{product.title}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                    />
                  ))}
                  <span className="ml-2 text-sm font-medium">{product.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.reviewCount.toLocaleString()} reviews)
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-red-500">${product.price}</span>
                <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
                <Badge variant="destructive">{product.discount}% OFF</Badge>
              </div>
              <p className="text-sm text-green-600">Save ${(product.originalPrice - product.price).toFixed(2)}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="font-medium">Availability:</span>
                {product.inStock ? (
                  <span className="text-green-600">In Stock ({product.stockCount} remaining)</span>
                ) : (
                  <span className="text-red-600">Out of Stock</span>
                )}
              </div>

              {/* Color Selection */}
              {product.variants.colors && product.variants.colors.length > 1 && (
                <div className="space-y-3">
                  <label className="font-medium">Color: <span className="text-muted-foreground">Midnight Black</span></label>
                  <div className="flex flex-wrap gap-3">
                    {product.variants.colors.map((color) => (
                      <div key={color.value} className="relative">
                        <button
                          className={`w-12 h-12 rounded-full border-2 transition-all ${
                            color.available 
                              ? 'border-primary shadow-md hover:scale-105' 
                              : 'border-gray-300 opacity-50 cursor-not-allowed'
                          }`}
                          style={{ backgroundColor: color.hex }}
                          disabled={!color.available}
                          title={`${color.name} ${!color.available ? '(Out of Stock)' : `(${color.stock} available)`}`}
                        >
                          {!color.available && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-8 h-0.5 bg-red-500 rotate-45"></div>
                            </div>
                          )}
                        </button>
                        <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-muted-foreground">
                          {color.stock}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.variants.sizes && product.variants.sizes.length > 1 && (
                <div className="space-y-3">
                  <label className="font-medium">Size:</label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.sizes.map((size) => (
                      <button
                        key={size.value}
                        className={`px-4 py-2 border rounded-lg transition-all ${
                          size.available
                            ? 'border-primary bg-primary text-primary-foreground hover:bg-primary/90'
                            : 'border-gray-300 text-gray-400 cursor-not-allowed'
                        }`}
                        disabled={!size.available}
                      >
                        {size.name}
                        {size.priceAdjustment > 0 && (
                          <span className="ml-1 text-xs">+${size.priceAdjustment}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Style/Configuration Selection */}
              {product.variants.styles && product.variants.styles.length > 1 && (
                <div className="space-y-3">
                  <label className="font-medium">Configuration:</label>
                  <div className="space-y-2">
                    {product.variants.styles.map((style) => (
                      <div key={style.value} className="flex items-center space-x-3">
                        <input
                          type="radio"
                          id={style.value}
                          name="style"
                          className="w-4 h-4 text-primary"
                          defaultChecked={style.value === 'wireless'}
                          disabled={!style.available}
                        />
                        <label htmlFor={style.value} className="flex-1 cursor-pointer">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="font-medium">{style.name}</span>
                              <p className="text-sm text-muted-foreground">{style.description}</p>
                            </div>
                            <div className="text-right">
                              {style.priceAdjustment > 0 && (
                                <span className="text-sm font-medium text-green-600">
                                  +${style.priceAdjustment}
                                </span>
                              )}
                              <p className="text-xs text-muted-foreground">
                                {style.stock} available
                              </p>
                            </div>
                          </div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="font-medium">Quantity:</label>
                <Select defaultValue="1">
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[...Array(10)].map((_, i) => (
                      <SelectItem key={i + 1} value={(i + 1).toString()}>
                        {i + 1}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <Button size="lg" className="w-full">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="lg">
                  <Heart className="h-5 w-5 mr-2" />
                  Save for Later
                </Button>
                <Button variant="outline" size="lg">
                  <Share2 className="h-5 w-5 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium">Free Shipping</p>
                  <p className="text-sm text-muted-foreground">Arrives by Oct 5</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">2-Year Warranty</p>
                  <p className="text-sm text-muted-foreground">Manufacturer warranty included</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="font-medium">30-Day Returns</p>
                  <p className="text-sm text-muted-foreground">Free returns within 30 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-12">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Product Description</h3>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Experience premium audio quality with our Professional Wireless Bluetooth Headphones. 
                    Featuring advanced Active Noise Cancellation technology, these headphones deliver 
                    crystal-clear sound while blocking out distractions.
                  </p>
                  <h4 className="font-semibold">Key Features:</h4>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="specifications" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Technical Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b">
                      <span className="font-medium">{key}:</span>
                      <span className="text-muted-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Review Summary */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Customer Reviews</h3>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold mb-2">{product.rating}</div>
                    <div className="flex items-center justify-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Based on {product.reviewCount.toLocaleString()} reviews
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    {ratingBreakdown.map((rating) => (
                      <div key={rating.stars} className="flex items-center gap-3">
                        <span className="text-sm w-6">{rating.stars}★</span>
                        <Progress value={rating.percentage} className="flex-1" />
                        <span className="text-sm text-muted-foreground w-12">{rating.count}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              {/* Reviews List */}
              <div className="lg:col-span-2 space-y-6">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">{review.user}</span>
                            {review.verified && (
                              <Badge variant="secondary" className="text-xs">Verified Purchase</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-4 w-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                                />
                              ))}
                            </div>
                            <span className="text-sm text-muted-foreground">{review.date}</span>
                          </div>
                          <h4 className="font-medium mb-2">{review.title}</h4>
                          <p className="text-muted-foreground mb-3">{review.content}</p>
                          <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm">
                              Helpful ({review.helpful})
                            </Button>
                            <Button variant="ghost" size="sm">
                              Report
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button variant="outline" className="w-full">
                  Load More Reviews
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="shipping" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Shipping Information</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Standard Shipping</h4>
                    <p className="text-muted-foreground">Free shipping on orders over $50. Estimated delivery: 5-7 business days.</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Express Shipping</h4>
                    <p className="text-muted-foreground">$9.99 for expedited delivery. Estimated delivery: 2-3 business days.</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Overnight Shipping</h4>
                    <p className="text-muted-foreground">$24.99 for next business day delivery (orders placed before 2 PM).</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="aspect-square">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-2 line-clamp-2">{product.title}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="ml-1 text-sm">{product.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-red-500">${product.price}</span>
                      <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
