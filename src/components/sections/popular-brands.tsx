import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const popularBrands = [
  {
    id: 1,
    name: "Apple",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    description: "Premium electronics & innovation",
    productCount: "2,500+ products",
    href: "/brand/apple",
    featured: true,
  },
  {
    id: 2,
    name: "Samsung",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg",
    description: "Cutting-edge technology",
    productCount: "3,200+ products",
    href: "/brand/samsung",
    featured: true,
  },
  {
    id: 3,
    name: "Nike",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
    description: "Athletic wear & footwear",
    productCount: "1,800+ products",
    href: "/brand/nike",
    featured: true,
  },
  {
    id: 4,
    name: "Sony",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg",
    description: "Audio & entertainment",
    productCount: "1,200+ products",
    href: "/brand/sony",
    featured: false,
  },
  {
    id: 5,
    name: "Adidas",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
    description: "Sports & lifestyle",
    productCount: "1,500+ products",
    href: "/brand/adidas",
    featured: false,
  },
  {
    id: 6,
    name: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    description: "Software & hardware",
    productCount: "800+ products",
    href: "/brand/microsoft",
    featured: false,
  },
  {
    id: 7,
    name: "Canon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Canon_logo.svg",
    description: "Photography & imaging",
    productCount: "650+ products",
    href: "/brand/canon",
    featured: false,
  },
  {
    id: 8,
    name: "Dell",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/18/Dell_logo_2016.svg",
    description: "Computers & technology",
    productCount: "900+ products",
    href: "/brand/dell",
    featured: false,
  },
];

export function PopularBrands() {
  const featuredBrands = popularBrands.filter(brand => brand.featured);
  const otherBrands = popularBrands.filter(brand => !brand.featured);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Shop by Popular Brands
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover products from the world's most trusted and loved brands. 
            Quality guaranteed across all categories.
          </p>
        </div>

        {/* Featured Brands */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featuredBrands.map((brand) => (
            <Link key={brand.id} href={brand.href}>
              <Card className="group overflow-hidden p-8 text-center hover:shadow-lg transition-all hover:scale-105">
                <div className="relative h-16 mb-4 flex items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={120}
                    height={60}
                    className="object-contain dark:invert transition-transform group-hover:scale-110"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{brand.name}</h3>
                <p className="text-muted-foreground mb-2">{brand.description}</p>
                <p className="text-sm text-primary font-medium mb-4">{brand.productCount}</p>
                <div className="flex items-center justify-center text-primary group-hover:translate-x-1 transition-transform">
                  <span className="mr-2">Shop Now</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Other Brands Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-12">
          {otherBrands.map((brand) => (
            <Link key={brand.id} href={brand.href}>
              <Card className="group p-6 text-center hover:shadow-md py-0 transition-all hover:scale-105">
                <div className="relative h-12 mb-3 flex items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={80}
                    height={40}
                    className="object-contain dark:invert transition-transform group-hover:scale-110"
                  />
                </div>
                <h4 className="font-semibold text-sm mb-1">{brand.name}</h4>
                <p className="text-xs text-muted-foreground">{brand.productCount}</p>
              </Card>
            </Link>
          ))}
        </div>

        {/* Brand stats */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg p-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Trusted Brands</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">1M+</div>
              <div className="text-sm text-muted-foreground">Products Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Product Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">99%</div>
              <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg" asChild>
            <Link href="/brands">
              View All Brands
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
