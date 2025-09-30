import { Shield, Truck, RotateCcw, Headphones, Star, Users, Award, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const trustFeatures = [
  {
    icon: Truck,
    title: "Free Fast Shipping",
    description: "Free shipping on orders over $50. Express delivery available.",
    color: "text-green-500",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "SSL encrypted checkout. Your payment information is safe.",
    color: "text-blue-500",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day return policy. No questions asked returns.",
    color: "text-purple-500",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer support via chat, email, and phone.",
    color: "text-orange-500",
  },
];

const socialProof = [
  {
    icon: Users,
    value: "2.5M+",
    label: "Happy Customers",
  },
  {
    icon: Star,
    value: "4.8/5",
    label: "Average Rating",
  },
  {
    icon: Award,
    value: "99.9%",
    label: "Order Accuracy",
  },
  {
    icon: CreditCard,
    value: "100%",
    label: "Secure Checkout",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "New York, NY",
    text: "Amazing selection and super fast delivery! Everything arrived exactly as described.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mike Chen",
    location: "Los Angeles, CA",
    text: "Best prices I've found anywhere. Customer service was incredibly helpful.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Davis",
    location: "Chicago, IL",
    text: "The quality of products is outstanding. Will definitely shop here again!",
    rating: 5,
  },
];

export function TrustIndicators() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Trust Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustFeatures.map((feature, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <feature.icon className={`h-12 w-12 mx-auto mb-4 ${feature.color}`} />
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Social Proof Stats */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Trusted by Millions</h2>
            <p className="text-lg text-muted-foreground">
              Join millions of satisfied customers who choose us for their shopping needs
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {socialProof.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Testimonials */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-lg text-muted-foreground">
            Real reviews from real customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Security Badges */}
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-6">Secured & Certified</h3>
          <div className="flex items-center justify-center space-x-8 opacity-60">
            <div className="flex flex-col items-center">
              <Shield className="h-8 w-8 mb-2" />
              <span className="text-xs">SSL Secured</span>
            </div>
            <div className="flex flex-col items-center">
              <CreditCard className="h-8 w-8 mb-2" />
              <span className="text-xs">PCI Compliant</span>
            </div>
            <div className="flex flex-col items-center">
              <Award className="h-8 w-8 mb-2" />
              <span className="text-xs">ISO Certified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
