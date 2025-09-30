import { Metadata } from 'next'
import { Clock, Star, Tag, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Today\'s Deals - Wholesaler',
  description: 'Limited time offers and lightning deals on thousands of products',
}

const lightningDeals = [
  {
    id: 1,
    title: 'Wireless Bluetooth Headphones',
    originalPrice: 199.99,
    discountPrice: 89.99,
    discount: 55,
    rating: 4.5,
    reviews: 2847,
    image: '/api/placeholder/300/300',
    timeLeft: '4h 23m',
    claimed: 67,
    stock: 100,
    category: 'Electronics'
  },
  {
    id: 2,
    title: 'Smart Fitness Watch',
    originalPrice: 299.99,
    discountPrice: 149.99,
    discount: 50,
    rating: 4.3,
    reviews: 1892,
    image: '/api/placeholder/300/300',
    timeLeft: '2h 15m',
    claimed: 89,
    stock: 120,
    category: 'Wearables'
  },
  {
    id: 3,
    title: 'Premium Coffee Maker',
    originalPrice: 499.99,
    discountPrice: 249.99,
    discount: 50,
    rating: 4.7,
    reviews: 945,
    image: '/api/placeholder/300/300',
    timeLeft: '6h 45m',
    claimed: 34,
    stock: 80,
    category: 'Home & Kitchen'
  },
  {
    id: 4,
    title: 'Gaming Mechanical Keyboard',
    originalPrice: 159.99,
    discountPrice: 79.99,
    discount: 50,
    rating: 4.6,
    reviews: 1567,
    image: '/api/placeholder/300/300',
    timeLeft: '1h 30m',
    claimed: 92,
    stock: 150,
    category: 'Gaming'
  },
  {
    id: 5,
    title: 'Outdoor Camping Tent',
    originalPrice: 399.99,
    discountPrice: 199.99,
    discount: 50,
    rating: 4.4,
    reviews: 687,
    image: '/api/placeholder/300/300',
    timeLeft: '8h 12m',
    claimed: 45,
    stock: 60,
    category: 'Outdoor'
  },
  {
    id: 6,
    title: 'Professional Hair Dryer',
    originalPrice: 129.99,
    discountPrice: 64.99,
    discount: 50,
    rating: 4.5,
    reviews: 1234,
    image: '/api/placeholder/300/300',
    timeLeft: '3h 55m',
    claimed: 78,
    stock: 90,
    category: 'Beauty'
  }
]

const dealCategories = [
  { name: 'Electronics', deals: 245, icon: '📱' },
  { name: 'Fashion', deals: 189, icon: '👕' },
  { name: 'Home & Garden', deals: 156, icon: '🏠' },
  { name: 'Sports & Outdoors', deals: 98, icon: '⚽' },
  { name: 'Beauty & Personal Care', deals: 134, icon: '💄' },
  { name: 'Books & Media', deals: 67, icon: '📚' },
  { name: 'Automotive', deals: 89, icon: '🚗' },
  { name: 'Toys & Games', deals: 123, icon: '🎮' }
]

export default function DealsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Today's Lightning Deals</h1>
            <p className="text-lg opacity-90">Limited time offers that won't last long</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Deal Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {dealCategories.map((category) => (
              <Link 
                key={category.name} 
                href={`/deals/category/${category.name.toLowerCase().replace(' & ', '-').replace(' ', '-')}`}
                className="group"
              >
                <Card className="text-center hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="text-2xl mb-2">{category.icon}</div>
                    <h3 className="font-semibold text-sm group-hover:text-primary">
                      {category.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {category.deals} deals
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Lightning Deals */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-6 w-6 text-red-500" />
            <h2 className="text-2xl font-bold">Lightning Deals</h2>
            <Badge variant="destructive">Limited Time</Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lightningDeals.map((deal) => (
              <Card key={deal.id} className="overflow-hidden py-0 hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="relative">
                    <img 
                      src={deal.image} 
                      alt={deal.title}
                      className="w-full h-48 object-cover"
                    />
                    <Badge 
                      variant="destructive" 
                      className="absolute top-2 left-2"
                    >
                      {deal.discount}% OFF
                    </Badge>
                    <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {deal.timeLeft}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-4">
                  <Badge variant="secondary" className="mb-2">
                    {deal.category}
                  </Badge>
                  <CardTitle className="text-lg mb-2 line-clamp-2">
                    {deal.title}
                  </CardTitle>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="ml-1 text-sm">{deal.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({deal.reviews.toLocaleString()})
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl font-bold text-red-500">
                      ${deal.discountPrice}
                    </span>
                    <span className="text-lg text-muted-foreground line-through">
                      ${deal.originalPrice}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Claimed</span>
                      <span>{deal.claimed}%</span>
                    </div>
                    <Progress value={deal.claimed} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                      {Math.floor((deal.stock * deal.claimed) / 100)} sold, {deal.stock - Math.floor((deal.stock * deal.claimed) / 100)} remaining
                    </p>
                  </div>
                </CardContent>
                
                <CardFooter className="p-4 pt-0">
                  <Button className="w-full" asChild>
                    <Link href={`/product/${deal.id}`}>
                      Add to Cart
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* More Deals CTA */}
        <div className="text-center bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 p-8 rounded-lg">
          <Tag className="h-12 w-12 text-blue-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Don't Miss Out!</h3>
          <p className="text-muted-foreground mb-4">
            New deals are added every hour. Check back frequently for the best savings.
          </p>
          <Button size="lg" variant="outline">
            View All Deals
          </Button>
        </div>
      </div>
    </div>
  )
}
