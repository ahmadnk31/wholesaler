import { Metadata } from 'next'
import { ShoppingCart, Heart, Share2, Star, Truck, Shield, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Clothing Product Example - Wholesaler',
  description: 'Example of a clothing product with full variant selection',
}

// Mock clothing product with comprehensive variants
const clothingProduct = {
  id: 'clothing-example',
  title: 'Premium Cotton Casual T-Shirt',
  brand: 'StyleCraft',
  basePrice: 29.99,
  originalPrice: 39.99,
  discount: 25,
  rating: 4.7,
  reviewCount: 1567,
  inStock: true,
  category: 'Fashion > Men > Casual',
  images: {
    'navy-s': ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    'navy-m': ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    'navy-l': ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    'black-s': ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    'black-m': ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    'white-s': ['/api/placeholder/600/600', '/api/placeholder/600/600'],
    'red-m': ['/api/placeholder/600/600', '/api/placeholder/600/600']
  },
  variants: {
    colors: [
      { 
        name: 'Navy Blue', 
        value: 'navy', 
        hex: '#1E3A8A',
        available: true
      },
      { 
        name: 'Classic Black', 
        value: 'black', 
        hex: '#000000',
        available: true
      },
      { 
        name: 'Pure White', 
        value: 'white', 
        hex: '#FFFFFF',
        available: true
      },
      { 
        name: 'Crimson Red', 
        value: 'red', 
        hex: '#DC2626',
        available: true
      },
      { 
        name: 'Forest Green', 
        value: 'green', 
        hex: '#059669',
        available: false
      }
    ],
    sizes: [
      { 
        name: 'XS', 
        value: 'xs',
        measurements: 'Chest: 32-34"',
        priceAdjustment: 0,
        stockByColor: {
          navy: 5,
          black: 3,
          white: 0,
          red: 2
        }
      },
      { 
        name: 'S', 
        value: 's',
        measurements: 'Chest: 34-36"',
        priceAdjustment: 0,
        stockByColor: {
          navy: 15,
          black: 12,
          white: 8,
          red: 0
        }
      },
      { 
        name: 'M', 
        value: 'm',
        measurements: 'Chest: 38-40"',
        priceAdjustment: 0,
        stockByColor: {
          navy: 25,
          black: 20,
          white: 0,
          red: 18
        }
      },
      { 
        name: 'L', 
        value: 'l',
        measurements: 'Chest: 42-44"',
        priceAdjustment: 0,
        stockByColor: {
          navy: 22,
          black: 15,
          white: 0,
          red: 10
        }
      },
      { 
        name: 'XL', 
        value: 'xl',
        measurements: 'Chest: 46-48"',
        priceAdjustment: 2.99,
        stockByColor: {
          navy: 18,
          black: 12,
          white: 0,
          red: 8
        }
      },
      { 
        name: 'XXL', 
        value: 'xxl',
        measurements: 'Chest: 50-52"',
        priceAdjustment: 4.99,
        stockByColor: {
          navy: 10,
          black: 8,
          white: 0,
          red: 5
        }
      }
    ],
    fits: [
      {
        name: 'Regular Fit',
        value: 'regular',
        description: 'Classic comfortable fit',
        priceAdjustment: 0,
        available: true
      },
      {
        name: 'Slim Fit',
        value: 'slim',
        description: 'Tailored closer to body',
        priceAdjustment: 3.99,
        available: true
      }
    ]
  },
  features: [
    '100% Premium Cotton',
    'Pre-shrunk fabric',
    'Reinforced seams',
    'Tagless comfort',
    'Machine washable',
    'Colorfast dyes'
  ]
}

export default function ClothingProductExample() {
  // State would typically be managed here for selected variants
  const selectedColor = 'navy'
  const selectedSize = 'm'
  const selectedFit = 'regular'
  
  // Calculate current price based on selected variants
  const getCurrentPrice = () => {
    let price = clothingProduct.basePrice
    const size = clothingProduct.variants.sizes.find(s => s.value === selectedSize)
    const fit = clothingProduct.variants.fits.find(f => f.value === selectedFit)
    
    if (size) price += size.priceAdjustment
    if (fit) price += fit.priceAdjustment
    
    return price
  }

  // Get stock for current selection
  const getCurrentStock = () => {
    const size = clothingProduct.variants.sizes.find(s => s.value === selectedSize)
    return size?.stockByColor[selectedColor] || 0
  }

  // Check if current selection is available
  const isCurrentSelectionAvailable = () => {
    return getCurrentStock() > 0
  }

  // Get images for current selection
  const getCurrentImages = () => {
    const key = `${selectedColor}-${selectedSize}`
    return clothingProduct.images[key] || clothingProduct.images['navy-m']
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-foreground">Fashion</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-foreground">Men</Link>
            <span>/</span>
            <span className="text-foreground">Casual</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden border">
              <img 
                src={getCurrentImages()[0]} 
                alt={clothingProduct.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {getCurrentImages().map((image, index) => (
                <div key={index} className="aspect-square rounded-lg overflow-hidden border cursor-pointer hover:opacity-80">
                  <img 
                    src={image} 
                    alt={`${clothingProduct.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2">{clothingProduct.brand}</Badge>
              <h1 className="text-2xl lg:text-3xl font-bold mb-2">{clothingProduct.title}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < Math.floor(clothingProduct.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                    />
                  ))}
                  <span className="ml-2 text-sm font-medium">{clothingProduct.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({clothingProduct.reviewCount.toLocaleString()} reviews)
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-red-500">${getCurrentPrice().toFixed(2)}</span>
                <span className="text-xl text-muted-foreground line-through">${clothingProduct.originalPrice}</span>
                <Badge variant="destructive">{clothingProduct.discount}% OFF</Badge>
              </div>
              <p className="text-sm text-green-600">Save ${(clothingProduct.originalPrice - getCurrentPrice()).toFixed(2)}</p>
            </div>

            <div className="space-y-6">
              {/* Color Selection */}
              <div className="space-y-3">
                <label className="font-medium">
                  Color: <span className="text-muted-foreground">
                    {clothingProduct.variants.colors.find(c => c.value === selectedColor)?.name}
                  </span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {clothingProduct.variants.colors.map((color) => (
                    <div key={color.value} className="relative">
                      <button
                        className={`w-12 h-12 rounded-full border-2 transition-all ${
                          selectedColor === color.value
                            ? 'border-primary ring-2 ring-primary/30 shadow-lg' 
                            : color.available 
                              ? 'border-gray-300 hover:border-gray-400' 
                              : 'border-gray-200 opacity-50 cursor-not-allowed'
                        }`}
                        style={{ 
                          backgroundColor: color.hex,
                          border: color.hex === '#FFFFFF' ? '2px solid #e5e7eb' : undefined
                        }}
                        disabled={!color.available}
                        title={color.name}
                      >
                        {!color.available && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-8 h-0.5 bg-red-500 rotate-45"></div>
                          </div>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-3">
                <label className="font-medium">Size:</label>
                <div className="grid grid-cols-3 gap-2">
                  {clothingProduct.variants.sizes.map((size) => {
                    const stock = size.stockByColor[selectedColor] || 0
                    const isAvailable = stock > 0
                    const isSelected = selectedSize === size.value
                    
                    return (
                      <button
                        key={size.value}
                        className={`p-3 border rounded-lg transition-all text-center ${
                          isSelected
                            ? 'border-primary bg-primary text-primary-foreground'
                            : isAvailable
                              ? 'border-gray-300 hover:border-gray-400'
                              : 'border-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                        disabled={!isAvailable}
                        title={`${size.name} - ${size.measurements}${!isAvailable ? ' (Out of Stock)' : ` (${stock} available)`}`}
                      >
                        <div className="font-medium">{size.name}</div>
                        {size.priceAdjustment > 0 && (
                          <div className="text-xs">+${size.priceAdjustment}</div>
                        )}
                        <div className="text-xs opacity-75">{stock} left</div>
                      </button>
                    )
                  })}
                </div>
                
                {/* Size Guide */}
                <Button variant="link" className="p-0 h-auto text-sm">
                  Size Guide & Measurements
                </Button>
              </div>

              {/* Fit Selection */}
              <div className="space-y-3">
                <label className="font-medium">Fit:</label>
                <div className="space-y-2">
                  {clothingProduct.variants.fits.map((fit) => (
                    <div key={fit.value} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        id={fit.value}
                        name="fit"
                        className="w-4 h-4 text-primary"
                        defaultChecked={fit.value === selectedFit}
                        disabled={!fit.available}
                      />
                      <label htmlFor={fit.value} className="flex-1 cursor-pointer">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="font-medium">{fit.name}</span>
                            <p className="text-sm text-muted-foreground">{fit.description}</p>
                          </div>
                          {fit.priceAdjustment > 0 && (
                            <span className="text-sm font-medium text-green-600">
                              +${fit.priceAdjustment}
                            </span>
                          )}
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability and Quantity */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Availability:</span>
                  {isCurrentSelectionAvailable() ? (
                    <span className="text-green-600">
                      In Stock ({getCurrentStock()} remaining)
                    </span>
                  ) : (
                    <span className="text-red-600">Out of Stock for this combination</span>
                  )}
                </div>

                {isCurrentSelectionAvailable() && (
                  <div className="space-y-2">
                    <label className="font-medium">Quantity:</label>
                    <Select defaultValue="1">
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[...Array(Math.min(10, getCurrentStock()))].map((_, i) => (
                          <SelectItem key={i + 1} value={(i + 1).toString()}>
                            {i + 1}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <Button 
                size="lg" 
                className="w-full" 
                disabled={!isCurrentSelectionAvailable()}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {isCurrentSelectionAvailable() ? 'Add to Cart' : 'Out of Stock'}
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

            {/* Additional Info */}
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
                  <p className="font-medium">Quality Guarantee</p>
                  <p className="text-sm text-muted-foreground">Premium materials and craftsmanship</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="font-medium">Easy Returns</p>
                  <p className="text-sm text-muted-foreground">Free returns within 30 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Product Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {clothingProduct.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  {feature}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
