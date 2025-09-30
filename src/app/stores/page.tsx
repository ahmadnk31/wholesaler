import { Metadata } from 'next'
import { Search, MapPin, Phone, Mail, Clock, Car, Truck, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = {
  title: 'Store Locator - Wholesaler',
  description: 'Find Wholesaler stores and pickup locations near you',
}

const storeLocations = [
  {
    id: 1,
    name: 'Wholesaler Manhattan',
    address: '123 Broadway, New York, NY 10001',
    phone: '(212) 555-0123',
    hours: {
      'Mon-Fri': '9:00 AM - 9:00 PM',
      'Saturday': '9:00 AM - 8:00 PM',
      'Sunday': '10:00 AM - 6:00 PM'
    },
    services: ['pickup', 'returns', 'consultation'],
    distance: '0.5 miles',
    type: 'flagship'
  },
  {
    id: 2,
    name: 'Wholesaler Brooklyn',
    address: '456 Atlantic Ave, Brooklyn, NY 11217',
    phone: '(718) 555-0456',
    hours: {
      'Mon-Fri': '10:00 AM - 8:00 PM',
      'Saturday': '10:00 AM - 7:00 PM',
      'Sunday': '11:00 AM - 6:00 PM'
    },
    services: ['pickup', 'returns'],
    distance: '2.3 miles',
    type: 'store'
  },
  {
    id: 3,
    name: 'Wholesaler Queens',
    address: '789 Northern Blvd, Queens, NY 11372',
    phone: '(718) 555-0789',
    hours: {
      'Mon-Fri': '9:00 AM - 8:00 PM',
      'Saturday': '9:00 AM - 7:00 PM',
      'Sunday': 'Closed'
    },
    services: ['pickup', 'returns', 'consultation'],
    distance: '4.7 miles',
    type: 'store'
  },
  {
    id: 4,
    name: 'Quick Pickup - Herald Square',
    address: '321 W 34th St, New York, NY 10001',
    phone: '(212) 555-0321',
    hours: {
      'Mon-Sun': '24/7'
    },
    services: ['pickup'],
    distance: '1.2 miles',
    type: 'pickup'
  }
]

const serviceFeatures = [
  {
    icon: Car,
    title: 'Curbside Pickup',
    description: 'Order online and pick up from your car'
  },
  {
    icon: Truck,
    title: 'Same-Day Delivery',
    description: 'Get your order delivered the same day'
  },
  {
    icon: Package,
    title: 'In-Store Returns',
    description: 'Return online purchases at any location'
  }
]

export default function StoreLocatorPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Find a Store</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Locate Wholesaler stores and pickup locations near you
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="Enter city, state, or ZIP code" 
                  className="pl-12 h-12"
                />
              </div>
              <Button size="lg">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Service Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {serviceFeatures.map((feature) => (
            <Card key={feature.title} className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Placeholder */}
          <div className="lg:col-span-2">
            <Card className="h-96 lg:h-[600px]">
              <CardContent className="p-0 h-full">
                <div className="w-full h-full bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium mb-2">Interactive Map</p>
                    <p className="text-muted-foreground">Store locations will be displayed here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Store List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Nearby Stores</h2>
              <Select defaultValue="distance">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="distance">Distance</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="hours">Hours</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {storeLocations.map((store) => (
              <Card key={store.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{store.name}</CardTitle>
                      <Badge variant={
                        store.type === 'flagship' ? 'default' : 
                        store.type === 'pickup' ? 'secondary' : 'outline'
                      }>
                        {store.type === 'flagship' ? 'Flagship Store' : 
                         store.type === 'pickup' ? 'Pickup Only' : 'Store'}
                      </Badge>
                    </div>
                    <span className="text-sm font-medium text-primary">{store.distance}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <span className="text-sm">{store.address}</span>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{store.phone}</span>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div className="text-sm">
                      {Object.entries(store.hours).map(([days, hours]) => (
                        <div key={days} className="flex justify-between">
                          <span className="font-medium">{days}:</span>
                          <span className="text-muted-foreground ml-2">{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Services */}
                  <div>
                    <p className="text-sm font-medium mb-2">Available Services:</p>
                    <div className="flex flex-wrap gap-1">
                      {store.services.map((service) => (
                        <Badge key={service} variant="outline" className="text-xs">
                          {service === 'pickup' ? 'Order Pickup' :
                           service === 'returns' ? 'Returns & Exchanges' :
                           service === 'consultation' ? 'Product Consultation' : service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 pt-2">
                    <Button size="sm" className="flex-1">
                      Get Directions
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      Call Store
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Load More */}
            <Button variant="outline" className="w-full">
              Show More Stores
            </Button>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-16">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center">Can't Find What You're Looking For?</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Preferred Location</Label>
                  <Input id="location" placeholder="City, State or ZIP code" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inquiry">Inquiry Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select inquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new-store">Request New Store Location</SelectItem>
                      <SelectItem value="hours">Store Hours Question</SelectItem>
                      <SelectItem value="services">Available Services</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us how we can help you..."
                    rows={4}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
