import { Metadata } from 'next'
import { Search, Star, TrendingUp, Clock, Eye, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog - Wholesaler',
  description: 'Latest news, product reviews, and shopping guides',
}

const featuredPost = {
  id: 1,
  title: 'The Ultimate Guide to Smart Home Technology in 2025',
  excerpt: 'Discover the latest smart home devices that will transform your living space. From AI-powered assistants to energy-efficient appliances, we cover everything you need to know.',
  author: {
    name: 'Sarah Johnson',
    avatar: '/api/placeholder/40/40',
    role: 'Tech Editor'
  },
  publishDate: '2025-01-08',
  readTime: '8 min read',
  category: 'Technology',
  image: '/api/placeholder/800/400',
  views: 12543,
  likes: 234
}

const categories = [
  { name: 'Technology', count: 45, color: 'bg-blue-100 text-blue-800' },
  { name: 'Fashion', count: 38, color: 'bg-pink-100 text-pink-800' },
  { name: 'Home & Garden', count: 29, color: 'bg-green-100 text-green-800' },
  { name: 'Health & Wellness', count: 22, color: 'bg-purple-100 text-purple-800' },
  { name: 'Beauty', count: 18, color: 'bg-orange-100 text-orange-800' },
  { name: 'Sports', count: 15, color: 'bg-red-100 text-red-800' }
]

const recentPosts = [
  {
    id: 2,
    title: 'Top 10 Fashion Trends for Spring 2025',
    excerpt: 'Get ahead of the fashion curve with our comprehensive guide to spring trends.',
    author: {
      name: 'Emma Davis',
      avatar: '/api/placeholder/40/40'
    },
    publishDate: '2025-01-07',
    readTime: '5 min read',
    category: 'Fashion',
    image: '/api/placeholder/400/250',
    views: 8934,
    featured: false
  },
  {
    id: 3,
    title: 'How to Create a Productive Home Office Setup',
    excerpt: 'Transform your workspace with these essential tips and product recommendations.',
    author: {
      name: 'Mike Chen',
      avatar: '/api/placeholder/40/40'
    },
    publishDate: '2025-01-06',
    readTime: '6 min read',
    category: 'Home & Garden',
    image: '/api/placeholder/400/250',
    views: 7821,
    featured: false
  },
  {
    id: 4,
    title: 'Skincare Routine Essentials for Every Budget',
    excerpt: 'Achieve glowing skin without breaking the bank with our expert-recommended products.',
    author: {
      name: 'Lisa Rodriguez',
      avatar: '/api/placeholder/40/40'
    },
    publishDate: '2025-01-05',
    readTime: '7 min read',
    category: 'Beauty',
    image: '/api/placeholder/400/250',
    views: 9456,
    featured: false
  },
  {
    id: 5,
    title: 'Best Fitness Equipment for Small Spaces',
    excerpt: 'Stay fit at home with these compact and versatile exercise equipment recommendations.',
    author: {
      name: 'David Wilson',
      avatar: '/api/placeholder/40/40'
    },
    publishDate: '2025-01-04',
    readTime: '4 min read',
    category: 'Sports',
    image: '/api/placeholder/400/250',
    views: 6234,
    featured: false
  },
  {
    id: 6,
    title: 'Sustainable Living: Eco-Friendly Products That Make a Difference',
    excerpt: 'Reduce your environmental impact with these carefully selected sustainable products.',
    author: {
      name: 'Green Team',
      avatar: '/api/placeholder/40/40'
    },
    publishDate: '2025-01-03',
    readTime: '9 min read',
    category: 'Home & Garden',
    image: '/api/placeholder/400/250',
    views: 11023,
    featured: true
  },
  {
    id: 7,
    title: 'Gaming Setup Guide: From Budget to Pro Level',
    excerpt: 'Build the perfect gaming setup with our comprehensive buyer\'s guide and recommendations.',
    author: {
      name: 'Alex Turner',
      avatar: '/api/placeholder/40/40'
    },
    publishDate: '2025-01-02',
    readTime: '12 min read',
    category: 'Technology',
    image: '/api/placeholder/400/250',
    views: 15678,
    featured: true
  }
]

const trendingPosts = [
  {
    id: 8,
    title: 'Black Friday 2024: Best Deals Recap',
    views: 25643,
    category: 'Shopping'
  },
  {
    id: 9,
    title: 'iPhone 15 vs Samsung Galaxy S24: Complete Comparison',
    views: 18956,
    category: 'Technology'
  },
  {
    id: 10,
    title: 'Winter Fashion Essentials Under $100',
    views: 14523,
    category: 'Fashion'
  }
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Wholesaler Blog</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Discover the latest trends, product reviews, and shopping guides
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search articles, reviews, guides..." 
                className="pl-12 h-12"
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">All Posts</Button>
            {categories.map((category) => (
              <Button key={category.name} variant="outline" asChild>
                <Link href={`/blog/category/${category.name.toLowerCase().replace(' & ', '-')}`}>
                  {category.name} ({category.count})
                </Link>
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <Card className="mb-8 overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-6">
                  <Badge className="mb-3">{featuredPost.category}</Badge>
                  <h2 className="text-2xl font-bold mb-3 line-clamp-2">
                    <Link href={`/blog/${featuredPost.id}`} className="hover:text-primary">
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={featuredPost.author.avatar} />
                        <AvatarFallback>{featuredPost.author.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{featuredPost.author.name}</p>
                        <p className="text-xs text-muted-foreground">{featuredPost.author.role}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center text-xs text-muted-foreground mb-1">
                        <Clock className="h-3 w-3 mr-1" />
                        {featuredPost.readTime}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Eye className="h-3 w-3 mr-1" />
                        {featuredPost.views.toLocaleString()} views
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Recent Posts Grid */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Latest Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recentPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-48 object-cover"
                      />
                      {post.featured && (
                        <Badge className="absolute top-3 left-3">Featured</Badge>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <Badge variant="secondary" className="mb-2">{post.category}</Badge>
                      <h3 className="font-bold mb-2 line-clamp-2">
                        <Link href={`/blog/${post.id}`} className="hover:text-primary">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={post.author.avatar} />
                            <AvatarFallback className="text-xs">{post.author.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="text-xs font-medium">{post.author.name}</span>
                        </div>
                        
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="h-3 w-3 mr-1" />
                          {post.readTime}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-3 pt-3 border-t">
                        <span className="text-xs text-muted-foreground">{post.publishDate}</span>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Eye className="h-3 w-3 mr-1" />
                          {post.views.toLocaleString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Newsletter Signup */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Newsletter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Get the latest articles and deals delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <Input placeholder="Enter your email" />
                  <Button className="w-full">Subscribe</Button>
                </div>
              </CardContent>
            </Card>

            {/* Trending Posts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Trending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trendingPosts.map((post, index) => (
                    <div key={post.id} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2 mb-1">
                          <Link href={`/blog/${post.id}`} className="hover:text-primary">
                            {post.title}
                          </Link>
                        </h4>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-xs">{post.category}</Badge>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Eye className="h-3 w-3 mr-1" />
                            {post.views.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Popular Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Popular Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <Link 
                      key={category.name} 
                      href={`/blog/category/${category.name.toLowerCase().replace(' & ', '-')}`}
                      className="flex items-center justify-between p-2 rounded hover:bg-accent transition-colors"
                    >
                      <span className="font-medium">{category.name}</span>
                      <Badge variant="secondary">{category.count}</Badge>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle>Popular Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {['reviews', 'buying-guide', 'technology', 'fashion', 'home-decor', 'wellness', 'gaming', 'deals'].map((tag) => (
                    <Button key={tag} variant="outline" size="sm" asChild>
                      <Link href={`/blog/tag/${tag}`}>#{tag}</Link>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
