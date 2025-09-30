"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ShoppingBag, Zap, Shield, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const heroSlides = [
  {
    id: 1,
    title: "Latest iPhone Collection",
    subtitle: "Up to 20% off",
    description: "Discover the newest iPhone models with cutting-edge technology and stunning design.",
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
    cta: "Shop Now",
    link: "/category/electronics/smartphones",
    badge: "New Arrival",
  },
  {
    id: 2,
    title: "Fashion Forward",
    subtitle: "Spring Collection 2024",
    description: "Step into the season with our curated collection of trendy apparel and accessories.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
    cta: "Explore Fashion",
    link: "/category/fashion",
    badge: "Trending",
  },
  {
    id: 3,
    title: "Smart Home Revolution",
    subtitle: "Transform your space",
    description: "Create the perfect smart home with our range of intelligent devices and gadgets.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
    cta: "Smart Home",
    link: "/category/electronics/smart-home",
    badge: "Tech",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
      {/* Background slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl text-white">
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
              {heroSlides[currentSlide].badge}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl mb-2 text-yellow-400 font-semibold">
              {heroSlides[currentSlide].subtitle}
            </p>
            <p className="text-lg mb-8 text-gray-200 max-w-lg">
              {heroSlides[currentSlide].description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white border-0" asChild>
                <Link href={heroSlides[currentSlide].link}>
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  {heroSlides[currentSlide].cta}
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-black dark:hover:text-black bg-transparent" 
                asChild
              >
                <Link href="/deals">
                  View All Deals
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 bg-black/30 backdrop-blur-sm border-0"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 bg-black/30 backdrop-blur-sm border-0"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all border-0 ${
              index === currentSlide ? "bg-white" : "bg-white/50 hover:bg-white/70"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* Trust indicators */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white text-sm">
            <div className="flex items-center space-x-2">
              <Truck className="h-5 w-5 text-green-400" />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-blue-400" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-5 w-5 text-purple-400" />
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
