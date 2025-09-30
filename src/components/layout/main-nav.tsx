"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, ChevronDown, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface MainNavProps {
  mobile?: boolean;
  dropdown?: boolean;
}

interface SubCategory {
  title: string;
  href: string;
  items?: string[];
}

interface Department {
  title: string;
  href: string;
  featured?: boolean;
  image?: string;
  description?: string;
  subcategories: SubCategory[];
}

const departments: Department[] = [
  {
    title: "Electronics",
    href: "/category/electronics",
    featured: true,
    description: "Latest tech and gadgets",
    subcategories: [
      {
        title: "Computers & Tablets",
        href: "/category/electronics/computers",
        items: ["Laptops", "Desktops", "Tablets", "Monitors", "Keyboards & Mice", "Storage"]
      },
      {
        title: "Cell Phones & Accessories",
        href: "/category/electronics/phones",
        items: ["iPhone", "Samsung Galaxy", "Cases & Covers", "Chargers", "Screen Protectors", "Wireless Chargers"]
      },
      {
        title: "TV & Home Theater",
        href: "/category/electronics/tv",
        items: ["Smart TVs", "Streaming Devices", "Sound Bars", "Projectors", "Home Theater Systems", "TV Accessories"]
      },
      {
        title: "Audio & Headphones",
        href: "/category/electronics/audio",
        items: ["Headphones", "Earbuds", "Speakers", "Soundbars", "Turntables", "Audio Systems"]
      },
      {
        title: "Gaming",
        href: "/category/electronics/gaming",
        items: ["PlayStation", "Xbox", "Nintendo", "PC Gaming", "Gaming Accessories", "VR Headsets"]
      },
      {
        title: "Smart Home",
        href: "/category/electronics/smart-home",
        items: ["Smart Speakers", "Security Cameras", "Smart Lights", "Thermostats", "Door Locks", "Home Hubs"]
      }
    ]
  },
  {
    title: "Fashion",
    href: "/category/fashion",
    featured: true,
    description: "Trendy clothes and accessories",
    subcategories: [
      {
        title: "Women's Fashion",
        href: "/category/fashion/womens",
        items: ["Dresses", "Tops", "Bottoms", "Outerwear", "Activewear", "Intimates"]
      },
      {
        title: "Men's Fashion",
        href: "/category/fashion/mens",
        items: ["Shirts", "Pants", "Suits", "Casual Wear", "Activewear", "Underwear"]
      },
      {
        title: "Shoes",
        href: "/category/fashion/shoes",
        items: ["Athletic Shoes", "Dress Shoes", "Casual Shoes", "Boots", "Sandals", "Slippers"]
      },
      {
        title: "Handbags & Accessories",
        href: "/category/fashion/accessories",
        items: ["Handbags", "Wallets", "Belts", "Scarves", "Hats", "Sunglasses"]
      },
      {
        title: "Jewelry & Watches",
        href: "/category/fashion/jewelry",
        items: ["Necklaces", "Earrings", "Bracelets", "Rings", "Smart Watches", "Classic Watches"]
      }
    ]
  },
  {
    title: "Home & Kitchen",
    href: "/category/home-kitchen",
    description: "Everything for your home",
    subcategories: [
      {
        title: "Kitchen & Dining",
        href: "/category/home/kitchen",
        items: ["Cookware", "Small Appliances", "Dinnerware", "Cutlery", "Storage", "Coffee & Tea"]
      },
      {
        title: "Furniture",
        href: "/category/home/furniture",
        items: ["Living Room", "Bedroom", "Dining Room", "Office", "Outdoor", "Storage"]
      },
      {
        title: "Home Decor",
        href: "/category/home/decor",
        items: ["Wall Art", "Lighting", "Rugs", "Curtains", "Plants", "Decorative Objects"]
      },
      {
        title: "Bedding & Bath",
        href: "/category/home/bedding",
        items: ["Bedding Sets", "Pillows", "Towels", "Shower Curtains", "Bath Mats", "Organizers"]
      },
      {
        title: "Appliances",
        href: "/category/home/appliances",
        items: ["Refrigerators", "Washers & Dryers", "Dishwashers", "Microwaves", "Vacuum Cleaners", "Air Purifiers"]
      }
    ]
  },
  {
    title: "Beauty & Personal Care",
    href: "/category/beauty",
    description: "Beauty and wellness products",
    subcategories: [
      {
        title: "Makeup",
        href: "/category/beauty/makeup",
        items: ["Face Makeup", "Eye Makeup", "Lip Products", "Nail Polish", "Makeup Tools", "Sets & Palettes"]
      },
      {
        title: "Skin Care",
        href: "/category/beauty/skincare",
        items: ["Cleansers", "Moisturizers", "Serums", "Sunscreen", "Anti-Aging", "Masks"]
      },
      {
        title: "Hair Care",
        href: "/category/beauty/hair",
        items: ["Shampoo", "Conditioner", "Styling Products", "Hair Tools", "Hair Color", "Treatments"]
      },
      {
        title: "Fragrance",
        href: "/category/beauty/fragrance",
        items: ["Perfume", "Cologne", "Body Spray", "Gift Sets", "Travel Size", "Candles"]
      }
    ]
  },
  {
    title: "Sports & Outdoors",
    href: "/category/sports",
    description: "Active lifestyle essentials",
    subcategories: [
      {
        title: "Exercise & Fitness",
        href: "/category/sports/fitness",
        items: ["Cardio Equipment", "Strength Training", "Yoga & Pilates", "Fitness Accessories", "Supplements", "Wearables"]
      },
      {
        title: "Outdoor Recreation",
        href: "/category/sports/outdoor",
        items: ["Camping", "Hiking", "Fishing", "Cycling", "Water Sports", "Winter Sports"]
      },
      {
        title: "Team Sports",
        href: "/category/sports/team",
        items: ["Basketball", "Football", "Soccer", "Baseball", "Tennis", "Golf"]
      }
    ]
  }
];

export function MainNav({ mobile = false, dropdown = false }: MainNavProps) {
  const [openCategories, setOpenCategories] = useState<string[]>([]);

  const toggleCategory = (categoryTitle: string) => {
    setOpenCategories(prev => 
      prev.includes(categoryTitle)
        ? prev.filter(cat => cat !== categoryTitle)
        : [...prev, categoryTitle]
    );
  };

  if (dropdown) {
    return (
      <div className="py-2">
        <div className="font-bold text-lg mb-4 px-4 border-b pb-2">Shop by Department</div>
        <div className="max-h-96 overflow-y-auto">
          {departments.map((dept) => (
            <HoverCard key={dept.title} openDelay={100} closeDelay={100}>
              <HoverCardTrigger asChild>
                <Link
                  href={dept.href}
                  className="flex items-center justify-between px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                >
                  <div className="flex items-center">
                    <span className="text-sm">{dept.title}</span>
                    {dept.featured && (
                      <Badge variant="secondary" className="ml-2 text-xs">
                        Hot
                      </Badge>
                    )}
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
                </Link>
              </HoverCardTrigger>
              <HoverCardContent side="right" align="start" className="w-96 p-0">
                <div className="p-4">
                  <div className="mb-3">
                    <h3 className="font-semibold text-lg">{dept.title}</h3>
                    {dept.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">{dept.description}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {dept.subcategories.slice(0, 4).map((subcat) => (
                      <div key={subcat.title}>
                        <Link 
                          href={subcat.href}
                          className="font-medium text-sm hover:text-primary block mb-2"
                        >
                          {subcat.title}
                        </Link>
                        {subcat.items && (
                          <div className="grid grid-cols-2 gap-1">
                            {subcat.items.slice(0, 6).map((item) => (
                              <Link
                                key={item}
                                href={`${subcat.href}/${item.toLowerCase().replace(/\s+/g, '-')}`}
                                className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 py-1"
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t">
                    <Link 
                      href={dept.href}
                      className="text-sm text-primary hover:underline font-medium"
                    >
                      See all {dept.title} →
                    </Link>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
          ))}
        </div>
        <div className="border-t mt-4 pt-4 px-4">
          <h4 className="font-medium mb-2">Programs & Features</h4>
          <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
            <Link href="/prime" className="block hover:text-gray-900 dark:hover:text-gray-100">
              Prime Membership
            </Link>
            <Link href="/deals" className="block hover:text-gray-900 dark:hover:text-gray-100">
              Today's Deals
            </Link>
            <Link href="/new-releases" className="block hover:text-gray-900 dark:hover:text-gray-100">
              New Releases
            </Link>
            <Link href="/best-sellers" className="block hover:text-gray-900 dark:hover:text-gray-100">
              Best Sellers
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (mobile) {
    const [currentView, setCurrentView] = useState<'main' | 'department' | 'subcategory'>('main');
    const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
    const [selectedSubcategory, setSelectedSubcategory] = useState<SubCategory | null>(null);

    const goToDepartment = (dept: Department) => {
      setSelectedDepartment(dept);
      setCurrentView('department');
    };

    const goToSubcategory = (subcat: SubCategory) => {
      setSelectedSubcategory(subcat);
      setCurrentView('subcategory');
    };

    const goBack = () => {
      if (currentView === 'subcategory') {
        setCurrentView('department');
        setSelectedSubcategory(null);
      } else if (currentView === 'department') {
        setCurrentView('main');
        setSelectedDepartment(null);
      }
    };

    const goToMain = () => {
      setCurrentView('main');
      setSelectedDepartment(null);
      setSelectedSubcategory(null);
    };

    return (
      <div className="flex flex-col h-full">
        {/* Header with back navigation */}
        <div className="flex items-center justify-between p-4 border-b">
          {currentView !== 'main' ? (
            <Button variant="ghost" onClick={goBack} className="p-2 text-foreground">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back
            </Button>
          ) : (
            <h2 className="text-lg font-bold text-foreground">Menu</h2>
          )}
          {currentView !== 'main' && (
            <Button variant="ghost" onClick={goToMain} className="text-sm text-muted-foreground">
              Main Menu
            </Button>
          )}
        </div>

        {/* Sliding content container */}
        <div className="flex-1 overflow-hidden relative">
          {/* Main Menu */}
          <div className={`absolute inset-0 transition-transform duration-300 ease-in-out ${
            currentView === 'main' ? 'translate-x-0' : '-translate-x-full'
          }`}>
            <div className="p-4 space-y-6 overflow-y-auto h-full">
              {/* Browse Section */}
              <div>
                <h3 className="text-lg font-bold mb-3 text-foreground">Browse</h3>
                <div className="space-y-3">
                  <Link href="/deals" className="flex items-center py-3 text-orange-600 font-medium">
                    🔥 Today's Deals
                  </Link>
                  <Link href="/new" className="flex items-center py-3 text-foreground hover:text-primary">
                    ✨ New Arrivals
                  </Link>
                  <Link href="/best-sellers" className="flex items-center py-3 text-foreground hover:text-primary">
                    ⭐ Best Sellers
                  </Link>
                </div>
              </div>

              {/* Departments */}
              <div>
                <h3 className="text-lg font-bold mb-3 text-foreground">Shop by Department</h3>
                <div className="space-y-1">
                  {departments.map((dept) => (
                    <button
                      key={dept.title}
                      onClick={() => goToDepartment(dept)}
                      className="w-full flex items-center justify-between py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-2 transition-colors text-foreground"
                    >
                      <div className="flex items-center">
                        <span className="font-medium">{dept.title}</span>
                        {dept.featured && (
                          <Badge variant="secondary" className="ml-2 text-xs">
                            Hot
                          </Badge>
                        )}
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-lg font-bold mb-3 text-foreground">Quick Links</h3>
                <div className="space-y-3">
                  <Link href="/customer-service" className="flex items-center py-3 text-foreground hover:text-primary">
                    Customer Service
                  </Link>
                  <Link href="/gift-cards" className="flex items-center py-3 text-foreground hover:text-primary">
                    Gift Cards
                  </Link>
                  <Link href="/sell" className="flex items-center py-3 text-foreground hover:text-primary">
                    Sell on Wholesaler
                  </Link>
                </div>
              </div>

              {/* Account Section */}
              <div>
                <h3 className="text-lg font-bold mb-3 text-foreground">Account</h3>
                <div className="space-y-3">
                  <Link href="/signin" className="flex items-center py-3 text-blue-600 font-medium">
                    Sign In / Register
                  </Link>
                  <Link href="/orders" className="flex items-center py-3 text-foreground hover:text-primary">
                    Your Orders
                  </Link>
                  <Link href="/wishlist" className="flex items-center py-3 text-foreground hover:text-primary">
                    Your Wishlist
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Department View */}
          <div className={`absolute inset-0 transition-transform duration-300 ease-in-out ${
            currentView === 'department' ? 'translate-x-0' : 'translate-x-full'
          }`}>
            {selectedDepartment && (
              <div className="p-4 space-y-4 overflow-y-auto h-full">
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2 text-foreground">{selectedDepartment.title}</h3>
                  {selectedDepartment.description && (
                    <p className="text-sm text-muted-foreground">{selectedDepartment.description}</p>
                  )}
                </div>

                <Link 
                  href={selectedDepartment.href}
                  className="flex items-center py-4 bg-primary/10 rounded-lg px-4 mb-4"
                >
                  <span className="font-medium text-primary">Shop All {selectedDepartment.title}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-primary" />
                </Link>

                <div className="space-y-1">
                  {selectedDepartment.subcategories.map((subcat) => (
                    <button
                      key={subcat.title}
                      onClick={() => goToSubcategory(subcat)}
                      className="w-full flex items-center justify-between py-4 text-left hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-2 transition-colors text-foreground"
                    >
                      <span className="font-medium">{subcat.title}</span>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Subcategory View */}
          <div className={`absolute inset-0 transition-transform duration-300 ease-in-out ${
            currentView === 'subcategory' ? 'translate-x-0' : 'translate-x-full'
          }`}>
            {selectedSubcategory && (
              <div className="p-4 space-y-4 overflow-y-auto h-full">
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2 text-foreground">{selectedSubcategory.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    in {selectedDepartment?.title}
                  </p>
                </div>

                <Link 
                  href={selectedSubcategory.href}
                  className="flex items-center py-4 bg-primary/10 rounded-lg px-4 mb-4"
                >
                  <span className="font-medium text-primary">Shop All {selectedSubcategory.title}</span>
                  <ChevronRight className="h-4 w-4 ml-auto text-primary" />
                </Link>

                {selectedSubcategory.items && (
                  <div className="space-y-1">
                    {selectedSubcategory.items.map((item) => (
                      <Link
                        key={item}
                        href={`${selectedSubcategory.href}/${item.toLowerCase().replace(/\s+/g, '-')}`}
                        className="flex items-center py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-2 transition-colors text-foreground hover:text-primary"
                      >
                        <span>{item}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // This is the old desktop navigation - keeping for backward compatibility
  return null;
}
