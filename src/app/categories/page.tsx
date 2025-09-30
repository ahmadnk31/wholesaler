import { Metadata } from 'next'
import { Search, Filter, Grid, List, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'All Categories - Wholesaler',
  description: 'Browse all product categories and find exactly what you need',
}

const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    image: '/api/placeholder/300/200',
    subcategories: ['Smartphones', 'Laptops', 'Headphones', 'Cameras', 'Gaming'],
    productCount: 15420,
    description: 'Latest technology and gadgets'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    image: '/api/placeholder/300/200',
    subcategories: ['Men\'s Clothing', 'Women\'s Clothing', 'Shoes', 'Accessories', 'Jewelry'],
    productCount: 28950,
    description: 'Trending styles and timeless classics'
  },
  {
    id: 'home-garden',
    name: 'Home & Garden',
    image: '/api/placeholder/300/200',
    subcategories: ['Furniture', 'Decor', 'Kitchen', 'Garden', 'Tools'],
    productCount: 18760,
    description: 'Everything for your home and garden'
  },
  {
    id: 'sports-outdoors',
    name: 'Sports & Outdoors',
    image: '/api/placeholder/300/200',
    subcategories: ['Fitness', 'Outdoor Recreation', 'Sports Equipment', 'Activewear'],
    productCount: 12340,
    description: 'Gear for active lifestyles'
  },
  {
    id: 'beauty',
    name: 'Beauty & Personal Care',
    image: '/api/placeholder/300/200',
    subcategories: ['Skincare', 'Makeup', 'Hair Care', 'Fragrances', 'Personal Care'],
    productCount: 9870,
    description: 'Beauty essentials and luxury products'
  },
  {
    id: 'books-media',
    name: 'Books & Media',
    image: '/api/placeholder/300/200',
    subcategories: ['Books', 'Movies', 'Music', 'Video Games', 'Digital Content'],
    productCount: 45620,
    description: 'Entertainment and educational content'
  },
  {
    id: 'automotive',
    name: 'Automotive',
    image: '/api/placeholder/300/200',
    subcategories: ['Car Parts', 'Accessories', 'Tools', 'Maintenance', 'Electronics'],
    productCount: 8950,
    description: 'Everything for your vehicle'
  },
  {
    id: 'toys-games',
    name: 'Toys & Games',
    image: '/api/placeholder/300/200',
    subcategories: ['Action Figures', 'Board Games', 'Educational', 'Outdoor Toys'],
    productCount: 13450,
    description: 'Fun for all ages'
  },
  {
    id: 'health-wellness',
    name: 'Health & Wellness',
    image: '/api/placeholder/300/200',
    subcategories: ['Supplements', 'Fitness Equipment', 'Medical Supplies', 'Wellness'],
    productCount: 7890,
    description: 'Products for a healthy lifestyle'
  },
  {
    id: 'office-supplies',
    name: 'Office Supplies',
    image: '/api/placeholder/300/200',
    subcategories: ['Stationery', 'Electronics', 'Furniture', 'Organization'],
    productCount: 5670,
    description: 'Professional workspace essentials'
  },
  {
    id: 'pet-supplies',
    name: 'Pet Supplies',
    image: '/api/placeholder/300/200',
    subcategories: ['Dog Supplies', 'Cat Supplies', 'Fish & Aquatic', 'Small Animals'],
    productCount: 6780,
    description: 'Everything for your furry friends'
  },
  {
    id: 'grocery',
    name: 'Grocery & Gourmet',
    image: '/api/placeholder/300/200',
    subcategories: ['Fresh Food', 'Pantry', 'Beverages', 'Gourmet', 'Organic'],
    productCount: 23450,
    description: 'Fresh groceries and gourmet foods'
  }
]

const brands = [
  'Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'Microsoft', 'Amazon', 'Google'
]

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">All Categories</h1>
            <p className="text-lg opacity-90">Discover millions of products across all categories</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <SlidersHorizontal className="h-5 w-5" />
                  <h3 className="font-semibold">Filters</h3>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-2 block">Search Categories</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search..." className="pl-10" />
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">Price Range</label>
                  <Slider defaultValue={[0, 1000]} max={5000} step={50} className="mb-2" />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>$0</span>
                    <span>$5000+</span>
                  </div>
                </div>

                {/* Brands */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">Popular Brands</label>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {brands.map((brand) => (
                      <div key={brand} className="flex items-center space-x-2">
                        <Checkbox id={brand} />
                        <label htmlFor={brand} className="text-sm cursor-pointer">
                          {brand}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">Customer Rating</label>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => (
                      <div key={rating} className="flex items-center space-x-2">
                        <Checkbox id={`rating-${rating}`} />
                        <label htmlFor={`rating-${rating}`} className="text-sm cursor-pointer">
                          {rating}+ Stars
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full">Apply Filters</Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-xl font-semibold">Browse Categories</h2>
                <p className="text-muted-foreground">
                  {categories.reduce((total, cat) => total + cat.productCount, 0).toLocaleString()} products across {categories.length} categories
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <Select defaultValue="relevance">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="name-asc">Name A-Z</SelectItem>
                    <SelectItem value="name-desc">Name Z-A</SelectItem>
                    <SelectItem value="products-desc">Most Products</SelectItem>
                    <SelectItem value="products-asc">Least Products</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="flex border rounded-lg">
                  <Button variant="ghost" size="sm">
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <Link key={category.id} href={`/category/${category.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer">
                    <div className="relative">
                      <img 
                        src={category.image} 
                        alt={category.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                        <p className="text-sm opacity-90">{category.description}</p>
                      </div>
                    </div>
                    
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="secondary">
                          {category.productCount.toLocaleString()} products
                        </Badge>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {category.subcategories.slice(0, 3).map((sub) => (
                          <Badge key={sub} variant="outline" className="text-xs">
                            {sub}
                          </Badge>
                        ))}
                        {category.subcategories.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{category.subcategories.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
