"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const todaysDeals = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    originalPrice: 199.99,
    salePrice: 99.99,
    discount: 50,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviewCount: 1234,
    stockLeft: 23,
    totalStock: 100,
    href: "/product/wireless-bluetooth-headphones",
    timeLeft: "12:34:56",
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    originalPrice: 299.99,
    salePrice: 179.99,
    discount: 40,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 892,
    stockLeft: 7,
    totalStock: 50,
    href: "/product/smart-fitness-watch",
    timeLeft: "8:15:42",
  },
  {
    id: 3,
    name: "Premium Coffee Maker",
    originalPrice: 149.99,
    salePrice: 89.99,
    discount: 40,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.3,
    reviewCount: 567,
    stockLeft: 15,
    totalStock: 75,
    href: "/product/premium-coffee-maker",
    timeLeft: "15:22:18",
  },
  {
    id: 4,
    name: "Wireless Charging Pad",
    originalPrice: 59.99,
    salePrice: 29.99,
    discount: 50,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.2,
    reviewCount: 234,
    stockLeft: 42,
    totalStock: 200,
    href: "/product/wireless-charging-pad",
    timeLeft: "6:45:33",
  },
];

export function TodaysDeals() {
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              ⚡ Today's Lightning Deals
            </h2>
            <p className="text-lg text-muted-foreground">
              Limited time offers - grab them before they're gone!
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/deals">View All Deals</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {todaysDeals.map((product) => {
            const stockPercentage = ((product.totalStock - product.stockLeft) / product.totalStock) * 100;
            
            return (
              <Card key={product.id} className="group overflow-hidden py-0 hover:shadow-lg transition-shadow">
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
                  
                  <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
                    {product.discount}% OFF
                  </Badge>
                  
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

                  <div className="absolute bottom-2 left-2 right-2 bg-black/70 text-white p-2 rounded text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {product.timeLeft}
                      </span>
                      <span>{product.stockLeft} left</span>
                    </div>
                    <Progress value={stockPercentage} className="h-1" />
                  </div>
                </div>

                <CardContent className="p-4">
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
                    <div>
                      <span className="text-lg font-bold text-primary">
                        ${product.salePrice}
                      </span>
                      <span className="text-sm text-muted-foreground line-through ml-2">
                        ${product.originalPrice}
                      </span>
                    </div>
                  </div>

                  <Button className="w-full" size="sm">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950 dark:to-orange-950 p-4 md:p-6 rounded-lg max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center md:space-x-4 space-y-4 md:space-y-0 text-center md:text-left">
              <Clock className="h-8 w-8 md:h-10 md:w-10 text-red-500 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold text-lg md:text-xl">Limited Time Offers</h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Deals refresh every 24 hours. Don't miss out!
                </p>
              </div>
              <Button 
                variant="destructive" 
                className="w-full md:w-auto flex-shrink-0" 
                asChild
              >
                <Link href="/deals">
                  <span className="md:hidden">Shop All Deals</span>
                  <span className="hidden md:inline">Shop All Lightning Deals</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
