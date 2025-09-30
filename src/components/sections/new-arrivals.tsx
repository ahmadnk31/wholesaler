"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const newArrivals = {
  electronics: [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      price: 1199.99,
      image: "https://images.unsplash.com/photo-1696446700460-3eaa65c36c14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviewCount: 89,
      href: "/product/iphone-15-pro-max",
      isNew: true,
      brand: "Apple",
    },
    {
      id: 2,
      name: "Samsung Galaxy Watch 6",
      price: 329.99,
      image: "https://images.unsplash.com/photo-1579586337278-3f436f25d4d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviewCount: 156,
      href: "/product/samsung-galaxy-watch-6",
      isNew: true,
      brand: "Samsung",
    },
    {
      id: 3,
      name: "MacBook Air M3",
      price: 1099.99,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviewCount: 234,
      href: "/product/macbook-air-m3",
      isNew: true,
      brand: "Apple",
    },
    {
      id: 4,
      name: "Sony WH-1000XM5",
      price: 399.99,
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      reviewCount: 445,
      href: "/product/sony-wh-1000xm5",
      isNew: true,
      brand: "Sony",
    },
  ],
  fashion: [
    {
      id: 5,
      name: "Designer Leather Jacket",
      price: 299.99,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.5,
      reviewCount: 67,
      href: "/product/designer-leather-jacket",
      isNew: true,
      brand: "StyleCo",
    },
    {
      id: 6,
      name: "Premium Sneakers",
      price: 189.99,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviewCount: 189,
      href: "/product/premium-sneakers",
      isNew: true,
      brand: "SportMax",
    },
    {
      id: 7,
      name: "Silk Dress Collection",
      price: 149.99,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviewCount: 123,
      href: "/product/silk-dress-collection",
      isNew: true,
      brand: "ElegantWear",
    },
    {
      id: 8,
      name: "Smart Watch Band",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.4,
      reviewCount: 78,
      href: "/product/smart-watch-band",
      isNew: true,
      brand: "TechStyle",
    },
  ],
  home: [
    {
      id: 9,
      name: "Smart Air Purifier",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      reviewCount: 234,
      href: "/product/smart-air-purifier",
      isNew: true,
      brand: "PureAir",
    },
    {
      id: 10,
      name: "Ergonomic Office Chair",
      price: 349.99,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviewCount: 167,
      href: "/product/ergonomic-office-chair",
      isNew: true,
      brand: "WorkWell",
    },
    {
      id: 11,
      name: "Smart Coffee Machine",
      price: 159.99,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.5,
      reviewCount: 89,
      href: "/product/smart-coffee-machine",
      isNew: true,
      brand: "BrewMaster",
    },
    {
      id: 12,
      name: "LED Strip Lights",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.3,
      reviewCount: 345,
      href: "/product/led-strip-lights",
      isNew: true,
      brand: "LightUp",
    },
  ],
};

export function NewArrivals() {
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const ProductCard = ({ product }: { product: any }) => (
    <Card className="group overflow-hidden hover:shadow-lg py-0 transition-all">
      <div className="relative">
        <Link href={product.href}>
          <div className="relative h-48 overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          </div>
        </Link>
        
        {product.isNew && (
          <Badge className="absolute top-2 left-2 bg-green-500 hover:bg-green-600">
            <Sparkles className="h-3 w-3 mr-1" />
            New
          </Badge>
        )}
        
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white"
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart 
            className={`h-4 w-4 ${
              wishlist.includes(product.id) 
                ? "fill-red-500 text-red-500" 
                : "text-gray-600"
            }`} 
          />
        </Button>
      </div>

      <CardContent className="p-4">
        <div className="text-xs text-muted-foreground mb-1">{product.brand}</div>
        <Link href={product.href}>
          <h3 className="font-semibold mb-2 line-clamp-2 hover:text-primary">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm ml-1">{product.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground ml-2">
            ({product.reviewCount})
          </span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-primary">
            ${product.price}
          </span>
        </div>

        <Button className="w-full" size="sm">
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="h-8 w-8 text-green-500 mr-2" />
            <h2 className="text-3xl md:text-4xl font-bold">
              New Arrivals
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Be the first to discover our latest products across all categories. 
            Fresh arrivals added daily!
          </p>
        </div>

        <Tabs defaultValue="electronics" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-8">
            <TabsTrigger value="electronics">Electronics</TabsTrigger>
            <TabsTrigger value="fashion">Fashion</TabsTrigger>
            <TabsTrigger value="home">Home</TabsTrigger>
          </TabsList>

          <TabsContent value="electronics">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.electronics.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="fashion">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.fashion.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="home">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.home.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/new">
              View All New Arrivals
              <Sparkles className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
