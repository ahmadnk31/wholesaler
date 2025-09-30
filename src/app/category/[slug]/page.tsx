import { Metadata } from 'next'
import { Search, Filter, Star, Grid, List, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Electronics - Wholesaler',
  description: 'Browse our extensive collection of electronics and tech gadgets',
}

// Mock category data
const categoryInfo = {
  name: 'Electronics',
  description: 'Discover the latest in technology and electronics',
  productCount: 15420,
  subcategories: [
    { name: 'Smartphones', count: 2450 },
    { name: 'Laptops & Computers', count: 1890 },
    { name: 'Audio & Headphones', count: 1650 },
    { name: 'Cameras & Photography', count: 980 },
    { name: 'Gaming', count: 1340 },
    { name: 'Smart Home', count: 890 },
    { name: 'Wearables', count: 670 },
    { name: 'Accessories', count: 3250 }
  ]
}

const products = [
  {
    id: 1,
    title: 'iPhone 15 Pro Max 256GB',
    brand: 'Apple',
    price: 1199.99,
    originalPrice: 1299.99,
    discount: 8,
    rating: 4.8,
    reviews: 1847,
    image: '/api/placeholder/300/300',
    inStock: true,
    freeShipping: true,
    category: 'Smartphones'
  },
  {
    id: 2,
    title: 'MacBook Air M3 13-inch',
    brand: 'Apple',
    price: 1099.99,
    originalPrice: 1199.99,
    discount: 8,
    rating: 4.7,
    reviews: 923,
    image: '/api/placeholder/300/300',
    inStock: true,
    freeShipping: true,
    category: 'Laptops & Computers'
  },
  {
    id: 3,
    title: 'Sony WH-1000XM5 Headphones',
    brand: 'Sony',
    price: 299.99,
    originalPrice: 399.99,
    discount: 25,
    rating: 4.6,
    reviews: 2156,
    image: '/api/placeholder/300/300',
    inStock: true,
    freeShipping: true,
    category: 'Audio & Headphones'
  },
  {
    id: 4,
    title: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    price: 1099.99,
    originalPrice: 1199.99,
    discount: 8,
    rating: 4.5,
    reviews: 1432,
    image: '/api/placeholder/300/300',
    inStock: true,
    freeShipping: true,
    category: 'Smartphones'
  },
  {
    id: 5,
    title: 'Dell XPS 13 Laptop',
    brand: 'Dell',
    price: 899.99,
    originalPrice: 1099.99,
    discount: 18,
    rating: 4.4,
    reviews: 867,
    image: '/api/placeholder/300/300',
    inStock: false,
    freeShipping: true,
    category: 'Laptops & Computers'
  },
  {
    id: 6,
    title: 'Canon EOS R5 Mirrorless',
    brand: 'Canon',
    price: 3499.99,
    originalPrice: 3899.99,
    discount: 10,
    rating: 4.9,
    reviews: 534,
    image: '/api/placeholder/300/300',
    inStock: true,
    freeShipping: true,
    category: 'Cameras & Photography'
  },
  {
    id: 7,
    title: 'PlayStation 5 Console',
    brand: 'Sony',
    price: 499.99,
    originalPrice: null,
    discount: 0,
    rating: 4.7,
    reviews: 3421,
    image: '/api/placeholder/300/300',
    inStock: true,
    freeShipping: true,
    category: 'Gaming'
  },
  {
    id: 8,
    title: 'Apple Watch Series 9',
    brand: 'Apple',
    price: 399.99,
    originalPrice: 429.99,
    discount: 7,
    rating: 4.6,
    reviews: 1876,
    image: '/api/placeholder/300/300',
    inStock: true,
    freeShipping: true,
    category: 'Wearables'
  },
  {
    id: 9,
    title: 'iPad Pro 12.9-inch M4',
    brand: 'Apple',
    price: 1099.99,
    originalPrice: 1199.99,
    discount: 8,
    rating: 4.8,
    reviews: 1245,
    image: '/api/placeholder/300/300',
    inStock: true,
    freeShipping: true,
    category: 'Laptops & Computers'
  }
]

const brands = [
  { name: 'Apple', count: 234 },
  { name: 'Samsung', count: 189 },
  { name: 'Sony', count: 156 },
  { name: 'Dell', count: 134 },
  { name: 'HP', count: 123 },
  { name: 'Canon', count: 98 },
  { name: 'Nikon', count: 87 },
  { name: 'Microsoft', count: 76 }
]

// Filter component that can be used in both sidebar and sheet
function FilterContent({ categoryInfo }: { categoryInfo: any }) {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <SlidersHorizontal className="h-5 w-5" />
        <h3 className="font-semibold">Filters</h3>
      </div>

      {/* Search */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Search Products</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search electronics..." className="pl-10" />
        </div>
      </div>

      {/* Subcategories */}
      <div className="space-y-4">
        <label className="text-sm font-medium">Categories</label>
        <div className="space-y-3 max-h-40 overflow-y-auto">
          {categoryInfo.subcategories.map((sub: any) => (
            <div key={sub.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Checkbox id={`${sub.name}-filter`} />
                <label htmlFor={`${sub.name}-filter`} className="text-sm cursor-pointer">
                  {sub.name}
                </label>
              </div>
              <span className="text-xs text-muted-foreground">({sub.count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <label className="text-sm font-medium">Price Range</label>
        <Slider defaultValue={[0, 2000]} max={5000} step={50} className="mb-2" />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>$0</span>
          <span>$5000+</span>
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-4">
        <label className="text-sm font-medium">Brands</label>
        <div className="space-y-3 max-h-40 overflow-y-auto">
          {brands.map((brand) => (
            <div key={brand.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Checkbox id={`${brand.name}-filter`} />
                <label htmlFor={`${brand.name}-filter`} className="text-sm cursor-pointer">
                  {brand.name}
                </label>
              </div>
              <span className="text-xs text-muted-foreground">({brand.count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-4">
        <label className="text-sm font-medium">Customer Rating</label>
        <div className="space-y-3">
          {[4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center space-x-3">
              <Checkbox id={`rating-${rating}-filter`} />
              <label htmlFor={`rating-${rating}-filter`} className="text-sm cursor-pointer flex items-center">
                <div className="flex mr-2">
                  {[...Array(rating)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                & Up
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Filters */}
      <div className="space-y-4">
        <label className="text-sm font-medium">Special Offers</label>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <Checkbox id="free-shipping-filter" />
            <label htmlFor="free-shipping-filter" className="text-sm cursor-pointer">
              Free Shipping
            </label>
          </div>
          <div className="flex items-center space-x-3">
            <Checkbox id="on-sale-filter" />
            <label htmlFor="on-sale-filter" className="text-sm cursor-pointer">
              On Sale
            </label>
          </div>
          <div className="flex items-center space-x-3">
            <Checkbox id="in-stock-filter" />
            <label htmlFor="in-stock-filter" className="text-sm cursor-pointer">
              In Stock
            </label>
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-6 border-t">
        <Button className="w-full">Apply Filters</Button>
        <Button variant="outline" className="w-full">Clear All</Button>
      </div>
    </div>
  )
}

export default function CategoryPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Category Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{categoryInfo.name}</h1>
            <p className="text-lg opacity-90 mb-4">{categoryInfo.description}</p>
            <Badge variant="secondary" className="text-sm">
              {categoryInfo.productCount.toLocaleString()} products
            </Badge>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-foreground">Categories</Link>
          <span>/</span>
          <span className="text-foreground">{categoryInfo.name}</span>
        </nav>
      </div>

      <div className="container mx-auto px-4 pb-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Filters - Hidden on mobile */}
          <div className="hidden lg:block lg:w-1/4">
            <Card className="sticky top-4 py-0">
              <CardContent className="p-6">
                <FilterContent categoryInfo={categoryInfo} />
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1 lg:w-3/4">
            {/* Mobile Filter Button and Toolbar */}
            <div className="flex flex-col gap-4 mb-6">
              {/* Mobile Filter Sheet - Only visible on mobile */}
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <Filter className="h-4 w-4 mr-2" />
                      Filters & Sort
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 sm:w-96">
                    <SheetHeader>
                      <SheetTitle>Filter Products</SheetTitle>
                      <SheetDescription>
                        Refine your search to find exactly what you're looking for.
                      </SheetDescription>
                    </SheetHeader>
                    <div className="px-6 py-4 overflow-y-auto max-h-[calc(100vh-120px)]">
                      <FilterContent categoryInfo={categoryInfo} />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-semibold">{categoryInfo.name}</h2>
                  <p className="text-muted-foreground">
                    Showing {products.length} of {categoryInfo.productCount.toLocaleString()} products
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <Select defaultValue="relevance">
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance">Best Match</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Customer Rating</SelectItem>
                      <SelectItem value="newest">Newest Arrivals</SelectItem>
                      <SelectItem value="bestseller">Best Sellers</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <div className="hidden sm:flex border rounded-lg">
                    <Button variant="ghost" size="sm">
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden py-0 hover:shadow-lg transition-shadow group">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.discount > 0 && (
                      <Badge variant="destructive" className="absolute top-2 left-2">
                        {product.discount}% OFF
                      </Badge>
                    )}
                    {product.freeShipping && (
                      <Badge variant="secondary" className="absolute top-2 right-2">
                        Free Shipping
                      </Badge>
                    )}
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Badge variant="destructive">Out of Stock</Badge>
                      </div>
                    )}
                  </div>
                  
                  <CardContent className="p-4">
                    <Badge variant="outline" className="mb-2 text-xs">
                      {product.category}
                    </Badge>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary">
                      <Link href={`/product/${product.id}`}>
                        {product.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="ml-1 text-sm font-medium">{product.rating}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({product.reviews.toLocaleString()})
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xl font-bold text-red-500">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </CardContent>
                  
                  <CardFooter className="p-4 pt-0">
                    <Button 
                      className="w-full" 
                      disabled={!product.inStock}
                      asChild={product.inStock}
                    >
                      {product.inStock ? (
                        <Link href={`/product/${product.id}`}>
                          View Details
                        </Link>
                      ) : (
                        'Out of Stock'
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center">
              <div className="flex items-center gap-2">
                <Button variant="outline" disabled>Previous</Button>
                <Button variant="default">1</Button>
                <Button variant="outline">2</Button>
                <Button variant="outline">3</Button>
                <span className="px-2">...</span>
                <Button variant="outline">25</Button>
                <Button variant="outline">Next</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
