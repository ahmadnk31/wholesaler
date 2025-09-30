"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ShoppingCart, Heart, User, Menu, Package, ChevronDown, MapPin, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ThemeToggle } from "@/components/theme-toggle";
import { MainNav } from "./main-nav";

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("all");
  const cartItemCount = 3; // This would come from your cart state
  const wishlistCount = 5; // This would come from your wishlist state

  const searchCategories = [
    { value: "all", label: "All Departments" },
    { value: "electronics", label: "Electronics" },
    { value: "fashion", label: "Fashion" },
    { value: "home", label: "Home & Garden" },
    { value: "sports", label: "Sports & Outdoors" },
    { value: "health", label: "Health & Beauty" },
    { value: "books", label: "Books" },
    { value: "automotive", label: "Automotive" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b">
      {/* Top banner */}
      <div className="bg-slate-900 dark:bg-slate-800 text-white py-2 text-center text-sm">
        <p>Free shipping on orders over $50! 🚀</p>
      </div>
      
      {/* Main header */}
      <div className="bg-slate-900 dark:bg-slate-800 text-white">
        <div className="container mx-auto px-4">
          {/* Mobile header - simplified */}
          <div className="flex md:hidden h-16 items-center justify-between">
            {/* Mobile menu button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" className="text-white p-2">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-4 overflow-y-auto">
                <MainNav mobile />
              </SheetContent>
            </Sheet>

            {/* Mobile logo */}
            <Link href="/" className="flex items-center space-x-2">
              <Package className="h-6 w-6" />
              <span className="text-xl font-bold">Wholesaler</span>
            </Link>

            {/* Mobile right side */}
            <div className="flex items-center space-x-2">
              {/* Mobile Account Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-white p-2">
                    <User className="h-6 w-6" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <div className="p-4">
                    <Button className="w-full mb-3 bg-yellow-400 hover:bg-yellow-500 text-black">
                      Sign In
                    </Button>
                    <p className="text-xs text-center text-muted-foreground mb-3">
                      New customer? <Link href="/register" className="text-blue-600 hover:underline">Start here.</Link>
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  <div className="p-2 space-y-1">
                    <DropdownMenuItem asChild>
                      <Link href="/account">Your Account</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/orders">Your Orders</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/wishlist">Wish List</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/addresses">Your Addresses</Link>
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile cart */}
              <Link href="/cart" className="flex items-center text-white p-2">
                <div className="relative">
                  <ShoppingCart className="h-6 w-6" />
                  {cartItemCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-orange-400 text-black">
                      {cartItemCount}
                    </Badge>
                  )}
                </div>
              </Link>
            </div>
          </div>

          {/* Desktop header */}
          <div className="hidden md:flex h-14 items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 mr-4 flex-shrink-0">
              <Package className="h-6 w-6" />
              <span className="text-xl font-bold">Wholesaler</span>
            </Link>

            {/* Delivery location */}
            <div className="hidden lg:flex items-center mr-4 cursor-pointer hover:border border-white border-opacity-50 p-2 rounded">
              <MapPin className="h-4 w-4 mr-1" />
              <div className="text-xs">
                <div className="text-gray-300">Deliver to</div>
                <div className="font-medium">New York 10001</div>
              </div>
            </div>

            {/* Search bar */}
            <form className="flex-1 max-w-3xl mx-4" onSubmit={e => e.preventDefault()}>
              <div className="relative flex h-12">
                {/* Category dropdown */}
                <Select value={searchCategory} onValueChange={setSearchCategory}>
                  <SelectTrigger className="w-44 h-12 rounded-l-md rounded-r-none border-r-0 bg-gray-100 dark:bg-gray-800 text-foreground hover:bg-gray-200 dark:hover:bg-gray-700 text-sm border border-gray-300 dark:border-gray-600 focus:ring-0 focus:ring-offset-0">
                    <SelectValue placeholder="All Departments" />
                  </SelectTrigger>
                  <SelectContent>
                    {searchCategories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {/* Search input */}
                <Input
                  placeholder="Search Wholesaler"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-none border-l-0 border-r-0 focus-visible:ring-0 focus-visible:ring-offset-0 border-t border-b border-gray-300 dark:border-gray-600 flex-1 min-w-0 px-3 bg-background text-foreground"
                />
                
                {/* Search button */}
                <Button 
                  className="bg-orange-400 hover:bg-orange-500 text-black dark:text-black rounded-r-md rounded-l-none px-4 border border-orange-400 border-l-0"
                  type="submit"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </form>

            {/* Right side items */}
            <div className="flex items-center space-x-2 flex-shrink-0">
              {/* Language selector */}
              <div className="hidden lg:flex items-center cursor-pointer hover:border border-white border-opacity-50 p-2 rounded">
                <Globe className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">EN</span>
                <ChevronDown className="h-3 w-3 ml-1" />
              </div>

              {/* Account & Lists */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-white hover:border border-white border-opacity-50 p-2 text-left">
                    <div className="text-xs">
                      <div className="text-gray-300">Hello, Sign in</div>
                      <div className="font-medium flex items-center">
                        Account & Lists
                        <ChevronDown className="h-3 w-3 ml-1" />
                      </div>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72">
                  <div className="p-4">
                    <Button className="w-full mb-3 bg-yellow-400 hover:bg-yellow-500 text-black">
                      Sign In
                    </Button>
                    <p className="text-sm text-center text-muted-foreground mb-3">
                      New customer? <Link href="/register" className="text-blue-600 hover:underline">Start here.</Link>
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  <div className="grid grid-cols-2 gap-4 p-4">
                    <div>
                      <h4 className="font-medium mb-2">Your Lists</h4>
                      <div className="space-y-1 text-sm">
                        <DropdownMenuItem asChild>
                          <Link href="/wishlist">Wish List</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/recently-viewed">Recently Viewed</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/recommendations">Your Recommendations</Link>
                        </DropdownMenuItem>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Your Account</h4>
                      <div className="space-y-1 text-sm">
                        <DropdownMenuItem asChild>
                          <Link href="/account">Your Account</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/orders">Your Orders</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/addresses">Your Addresses</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href="/payment">Payment Options</Link>
                        </DropdownMenuItem>
                      </div>
                    </div>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Returns & Orders */}
              <Link href="/orders" className="hidden lg:block text-white hover:border border-white border-opacity-50 p-2 rounded">
                <div className="text-xs">
                  <div className="text-gray-300">Returns</div>
                  <div className="font-medium">& Orders</div>
                </div>
              </Link>

              {/* Cart */}
              <Link href="/cart" className="flex items-center text-white hover:border border-white border-opacity-50 p-2 rounded">
                <div className="relative">
                  <ShoppingCart className="h-6 w-6" />
                  {cartItemCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-orange-400 text-black">
                      {cartItemCount}
                    </Badge>
                  )}
                </div>
                <span className="ml-1 font-medium hidden lg:inline">Cart</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile search bar - separate section */}
      <div className="md:hidden bg-slate-900 dark:bg-slate-800 text-white px-4 pb-4">
        <div className="relative flex h-12">
          <Select value={searchCategory} onValueChange={setSearchCategory}>
            <SelectTrigger className="w-28 h-12 rounded-r-none border-r-0 bg-gray-100 dark:bg-gray-800 text-black dark:text-white text-sm border border-gray-300 dark:border-gray-600">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {searchCategories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Input
            placeholder="Search Wholesaler"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="rounded-none border-l-0 border-r-0 text-base border-t border-b border-gray-300 dark:border-gray-600 bg-background text-foreground"
          />
          
          <Button 
            className="bg-orange-400 hover:bg-orange-500 text-black dark:text-black rounded-l-none px-4"
            type="submit"
          >
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Responsive Navigation bar */}
      <div className="bg-slate-800 dark:bg-slate-700 text-white">
        <div className="container mx-auto px-4">
          {/* Mobile navigation */}
          <div className="md:hidden">
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center space-x-6 overflow-x-auto">
                <Link href="/deals" className="whitespace-nowrap text-orange-400 font-medium text-base py-2">
                  🔥 Deals
                </Link>
                <Link href="/category/electronics" className="whitespace-nowrap hover:text-gray-300 text-base py-2">
                  Electronics
                </Link>
                <Link href="/category/fashion" className="whitespace-nowrap hover:text-gray-300 text-base py-2">
                  Fashion
                </Link>
                <Link href="/category/home-kitchen" className="whitespace-nowrap hover:text-gray-300 text-base py-2">
                  Home
                </Link>
                <Link href="/new" className="whitespace-nowrap hover:text-gray-300 text-base py-2">
                  New
                </Link>
              </div>
              <ThemeToggle />
            </div>
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:flex h-10 items-center">
            {/* All menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white hover:bg-slate-700 p-2 text-sm font-medium">
                  <Menu className="h-4 w-4 mr-2" />
                  All
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72">
                <MainNav dropdown />
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Desktop quick links */}
            <div className="flex items-center space-x-6 text-sm ml-6">
              <Link href="/deals" className="hover:underline font-medium text-orange-400">
                Today's Deals
              </Link>
              
              {/* Electronics Mega Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-white hover:underline p-0 h-auto font-normal">
                    Electronics
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[600px] p-6">
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Computers & Mobile</h4>
                      <div className="space-y-2 text-sm">
                        <Link href="/category/electronics/laptops" className="block hover:text-primary">Laptops</Link>
                        <Link href="/category/electronics/desktops" className="block hover:text-primary">Desktops</Link>
                        <Link href="/category/electronics/tablets" className="block hover:text-primary">Tablets</Link>
                        <Link href="/category/electronics/phones" className="block hover:text-primary">Smartphones</Link>
                        <Link href="/category/electronics/accessories" className="block hover:text-primary">Accessories</Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Entertainment</h4>
                      <div className="space-y-2 text-sm">
                        <Link href="/category/electronics/tv" className="block hover:text-primary">Smart TVs</Link>
                        <Link href="/category/electronics/audio" className="block hover:text-primary">Audio & Headphones</Link>
                        <Link href="/category/electronics/gaming" className="block hover:text-primary">Gaming</Link>
                        <Link href="/category/electronics/streaming" className="block hover:text-primary">Streaming Devices</Link>
                        <Link href="/category/electronics/vr" className="block hover:text-primary">VR Headsets</Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Smart Home</h4>
                      <div className="space-y-2 text-sm">
                        <Link href="/category/electronics/smart-speakers" className="block hover:text-primary">Smart Speakers</Link>
                        <Link href="/category/electronics/security" className="block hover:text-primary">Security Cameras</Link>
                        <Link href="/category/electronics/lighting" className="block hover:text-primary">Smart Lighting</Link>
                        <Link href="/category/electronics/thermostats" className="block hover:text-primary">Thermostats</Link>
                        <Link href="/category/electronics/locks" className="block hover:text-primary">Smart Locks</Link>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t">
                    <Link href="/category/electronics" className="text-primary hover:underline font-medium">
                      Shop All Electronics →
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Fashion Mega Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-white hover:underline p-0 h-auto font-normal">
                    Fashion
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[600px] p-6">
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Women's Fashion</h4>
                      <div className="space-y-2 text-sm">
                        <Link href="/category/fashion/womens/dresses" className="block hover:text-primary">Dresses</Link>
                        <Link href="/category/fashion/womens/tops" className="block hover:text-primary">Tops & Blouses</Link>
                        <Link href="/category/fashion/womens/bottoms" className="block hover:text-primary">Pants & Skirts</Link>
                        <Link href="/category/fashion/womens/outerwear" className="block hover:text-primary">Outerwear</Link>
                        <Link href="/category/fashion/womens/activewear" className="block hover:text-primary">Activewear</Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Men's Fashion</h4>
                      <div className="space-y-2 text-sm">
                        <Link href="/category/fashion/mens/shirts" className="block hover:text-primary">Shirts</Link>
                        <Link href="/category/fashion/mens/pants" className="block hover:text-primary">Pants</Link>
                        <Link href="/category/fashion/mens/suits" className="block hover:text-primary">Suits</Link>
                        <Link href="/category/fashion/mens/casual" className="block hover:text-primary">Casual Wear</Link>
                        <Link href="/category/fashion/mens/activewear" className="block hover:text-primary">Activewear</Link>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Accessories</h4>
                      <div className="space-y-2 text-sm">
                        <Link href="/category/fashion/shoes" className="block hover:text-primary">Shoes</Link>
                        <Link href="/category/fashion/bags" className="block hover:text-primary">Handbags</Link>
                        <Link href="/category/fashion/jewelry" className="block hover:text-primary">Jewelry</Link>
                        <Link href="/category/fashion/watches" className="block hover:text-primary">Watches</Link>
                        <Link href="/category/fashion/sunglasses" className="block hover:text-primary">Sunglasses</Link>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t">
                    <Link href="/category/fashion" className="text-primary hover:underline font-medium">
                      Shop All Fashion →
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/category/home-kitchen" className="hover:underline text-white">
                Home & Kitchen
              </Link>
              <Link href="/customer-service" className="hover:underline text-white">
                Customer Service
              </Link>
              <Link href="/gift-cards" className="hover:underline text-white">
                Gift Cards
              </Link>
            </div>

            <div className="flex-1"></div>

            {/* Theme toggle */}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
