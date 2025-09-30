import { Metadata } from 'next'
import { notFound } from 'next/navigation'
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

// Define the category structure
const categoryData: Record<string, any> = {
  fashion: {
    name: 'Fashion',
    description: 'Trending styles and timeless classics',
    subcategories: {
      mens: {
        name: "Men's Fashion",
        description: 'Stylish clothing and accessories for men',
        subcategories: {
          casual: {
            name: 'Casual Wear',
            description: 'Comfortable everyday clothing',
            products: 1250
          },
          formal: {
            name: 'Formal Wear',
            description: 'Professional and formal attire',
            products: 890
          },
          sportswear: {
            name: 'Sportswear',
            description: 'Athletic and workout clothing',
            products: 670
          },
            activewear: {
                name: 'Activewear',
                description: 'Active and athletic clothing',
                products: 890
            },
          shoes: {
            name: 'Shoes',
            description: 'Footwear for every occasion',
            products: 1450
          },
          accessories: {
            name: 'Accessories',
            description: 'Men\'s accessories and essentials',
            products: 560
          },
          underwear: {
            name: 'Underwear & Sleepwear',
            description: 'Comfortable underwear and sleepwear',
            products: 340
          }
        }
      },
      womens: {
        name: "Women's Fashion",
        description: 'Elegant and trendy clothing for women',
        subcategories: {
          casual: {
            name: 'Casual Wear',
            description: 'Everyday comfortable styles',
            products: 1890
          },
          formal: {
            name: 'Formal Wear',
            description: 'Professional and evening wear',
            products: 1230
          },
          dresses: {
            name: 'Dresses',
            description: 'Beautiful dresses for any occasion',
            products: 980
          },
          shoes: {
            name: 'Shoes',
            description: 'Stylish footwear collection',
            products: 1670
          },
          activewear: {
            name: 'Activewear',
            description: 'Active and athletic wear for women',
            products: 1120
          },
          swimwear: {
            name: 'Swimwear',
            description: 'Swimsuits and beachwear',
            products: 450
          },
          lingerie: {
            name: 'Lingerie & Intimates',
            description: 'Intimate apparel and lingerie',
            products: 780
          }
        }
      },
      accessories: {
        name: 'Accessories',
        description: 'Complete your look with accessories',
        subcategories: {
          bags: {
            name: 'Bags & Handbags',
            description: 'Stylish bags for every need',
            products: 560
          },
          jewelry: {
            name: 'Jewelry',
            description: 'Beautiful jewelry pieces',
            products: 780
          },
          watches: {
            name: 'Watches',
            description: 'Timepieces for every style',
            products: 340
          }
        }
      }
    }
  },
  electronics: {
    name: 'Electronics',
    description: 'Latest technology and gadgets',
    subcategories: {
      smartphones: {
        name: 'Smartphones',
        description: 'Latest mobile devices',
        subcategories: {
          android: {
            name: 'Android Phones',
            description: 'Android-powered smartphones',
            products: 890
          },
          iphone: {
            name: 'iPhone',
            description: 'Apple iPhone collection',
            products: 450
          }
        }
      },
      laptops: {
        name: 'Laptops & Computers',
        description: 'Computing devices for work and play',
        subcategories: {
          gaming: {
            name: 'Gaming Laptops',
            description: 'High-performance gaming machines',
            products: 340
          },
          business: {
            name: 'Business Laptops',
            description: 'Professional computing solutions',
            products: 560
          }
        }
      }
    }
  },
  home: {
    name: 'Home & Garden',
    description: 'Everything for your home and garden',
    subcategories: {
      furniture: {
        name: 'Furniture',
        description: 'Quality furniture for every room',
        subcategories: {
          living: {
            name: 'Living Room',
            description: 'Sofas, tables, and living room essentials',
            products: 670
          },
          bedroom: {
            name: 'Bedroom',
            description: 'Beds, dressers, and bedroom furniture',
            products: 890
          },
          dining: {
            name: 'Dining Room',
            description: 'Dining tables, chairs, and sets',
            products: 450
          }
        }
      }
    }
  }
}

// Mock products data based on category
const getProductsForCategory = (segments: string[]) => {
  const products = [
    {
      id: 1,
      title: `Premium ${segments[segments.length - 1]} Item 1`,
      brand: 'BrandName',
      price: 89.99,
      originalPrice: 119.99,
      discount: 25,
      rating: 4.5,
      reviews: 234,
      image: '/api/placeholder/300/300',
      inStock: true,
      freeShipping: true
    },
    {
      id: 2,
      title: `Quality ${segments[segments.length - 1]} Product 2`,
      brand: 'TopBrand',
      price: 149.99,
      originalPrice: 199.99,
      discount: 25,
      rating: 4.7,
      reviews: 156,
      image: '/api/placeholder/300/300',
      inStock: true,
      freeShipping: true
    },
    {
      id: 3,
      title: `Designer ${segments[segments.length - 1]} Collection 3`,
      brand: 'DesignerLabel',
      price: 299.99,
      originalPrice: 399.99,
      discount: 25,
      rating: 4.8,
      reviews: 89,
      image: '/api/placeholder/300/300',
      inStock: false,
      freeShipping: true
    },
    {
      id: 4,
      title: `Professional ${segments[segments.length - 1]} Line 4`,
      brand: 'ProBrand',
      price: 179.99,
      originalPrice: 229.99,
      discount: 22,
      rating: 4.6,
      reviews: 312,
      image: '/api/placeholder/300/300',
      inStock: true,
      freeShipping: true
    },
    {
      id: 5,
      title: `Luxury ${segments[segments.length - 1]} Series 5`,
      brand: 'LuxuryBrand',
      price: 499.99,
      originalPrice: 599.99,
      discount: 17,
      rating: 4.9,
      reviews: 67,
      image: '/api/placeholder/300/300',
      inStock: true,
      freeShipping: true
    },
    {
      id: 6,
      title: `Essential ${segments[segments.length - 1]} Basic 6`,
      brand: 'BasicBrand',
      price: 39.99,
      originalPrice: 59.99,
      discount: 33,
      rating: 4.2,
      reviews: 445,
      image: '/api/placeholder/300/300',
      inStock: true,
      freeShipping: false
    }
  ]
  
  return products
}

type PageProps = {
  params: Promise<{
    segments: string[]
  }>
}

// Function to get category info from segments
const getCategoryInfo = (segments: string[]) => {
  let current = categoryData
  let breadcrumbs = []
  
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i]
    
    if (!current[segment]) {
      return null
    }
    
    breadcrumbs.push({
      name: current[segment].name,
      slug: segment,
      href: `/category/${segments.slice(0, i + 1).join('/')}`
    })
    
    // Move to next level if subcategories exist and we have more segments
    if (i < segments.length - 1) {
      if (current[segment].subcategories) {
        current = current[segment].subcategories
      } else {
        // We have more segments but no more subcategories
        return null
      }
    }
  }
  
  // Get the final category info
  const finalSegment = segments[segments.length - 1]
  const categoryInfo = current[finalSegment]
  
  if (!categoryInfo) {
    return null
  }
  
  return {
    category: categoryInfo,
    breadcrumbs,
    subcategories: categoryInfo?.subcategories ? Object.entries(categoryInfo.subcategories) : []
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { segments } = await params
  const categoryInfo = getCategoryInfo(segments)
  
  if (!categoryInfo) {
    return {
      title: 'Category Not Found - Wholesaler'
    }
  }

  return {
    title: `${categoryInfo.category.name} - Wholesaler`,
    description: categoryInfo.category.description,
  }
}

const brands = [
  { name: 'BrandName', count: 45 },
  { name: 'TopBrand', count: 32 },
  { name: 'DesignerLabel', count: 28 },
  { name: 'ProBrand', count: 19 },
  { name: 'LuxuryBrand', count: 15 },
  { name: 'BasicBrand', count: 67 }
]

// Filter component that can be used in both sidebar and sheet
function FilterContent({ category }: { category: any }) {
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
          <Input placeholder={`Search ${category.name.toLowerCase()}...`} className="pl-10" />
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <label className="text-sm font-medium">Price Range</label>
        <Slider defaultValue={[0, 500]} max={1000} step={25} className="mb-2" />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>$0</span>
          <span>$1000+</span>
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

      {/* Special Offers */}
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

export default async function DynamicCategoryPage({ params }: PageProps) {
  const { segments } = await params
  const categoryInfo = getCategoryInfo(segments)
  
  if (!categoryInfo || !categoryInfo.category) {
    console.log('Category not found, redirecting to 404')
    notFound()
  }

  const { category, breadcrumbs, subcategories } = categoryInfo
  const products = getProductsForCategory(segments)
  const hasSubcategories = subcategories.length > 0

  return (
    <div className="min-h-screen bg-background">
      {/* Category Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{category.name}</h1>
            <p className="text-lg opacity-90 mb-4">{category.description}</p>
            <Badge variant="secondary" className="text-sm">
              {category.products ? `${category.products.toLocaleString()} products` : 'Browse categories'}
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
          {breadcrumbs.map((crumb, index) => (
            <div key={crumb.slug} className="flex items-center space-x-2">
              <span>/</span>
              {index === breadcrumbs.length - 1 ? (
                <span className="text-foreground">{crumb.name}</span>
              ) : (
                <Link href={crumb.href} className="hover:text-foreground">
                  {crumb.name}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div className="container mx-auto px-4 pb-8">
        {/* Subcategories Section (if they exist) */}
        {hasSubcategories && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {subcategories.map(([slug, subcat]: [string, any]) => (
                <Link 
                  key={slug} 
                  href={`/category/${segments.join('/')}/${slug}`}
                  className="group"
                >
                  <Card className="text-center hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-full flex items-center justify-center">
                        <span className="text-2xl">📦</span>
                      </div>
                      <h3 className="font-semibold text-sm group-hover:text-primary mb-1">
                        {subcat.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {subcat.products ? `${subcat.products} items` : 'Browse'}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Filters - Hidden on mobile */}
          <div className="hidden lg:block lg:w-1/4">
            <Card className="sticky top-4 py-0">
              <CardContent className="p-6">
                <FilterContent category={category} />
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
                      <FilterContent category={category} />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-semibold">{category.name}</h2>
                  <p className="text-muted-foreground">
                    Showing {products.length} products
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
                <Button variant="outline">15</Button>
                <Button variant="outline">Next</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
