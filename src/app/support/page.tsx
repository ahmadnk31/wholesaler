import { Metadata } from 'next'
import { Search, Filter, Phone, Mail, MessageCircle, Clock, FileText, HelpCircle } from 'lucide-react'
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Help & Support - Wholesaler',
  description: 'Get help with your orders, account, and shopping experience',
}

const faqCategories = [
  {
    id: 'orders',
    title: 'Orders & Shipping',
    icon: '📦',
    faqs: [
      {
        question: 'How can I track my order?',
        answer: 'You can track your order by logging into your account and visiting the "My Orders" section. You\'ll also receive tracking information via email once your order ships.'
      },
      {
        question: 'What are your shipping options?',
        answer: 'We offer Standard (5-7 business days), Express (2-3 business days), and Overnight shipping. Free standard shipping is available on orders over $50.'
      },
      {
        question: 'Can I change or cancel my order?',
        answer: 'Orders can be modified or cancelled within 1 hour of placement. After that, please contact customer service as we may still be able to help depending on the order status.'
      },
      {
        question: 'Do you ship internationally?',
        answer: 'Yes, we ship to over 100 countries worldwide. International shipping rates and delivery times vary by destination.'
      }
    ]
  },
  {
    id: 'returns',
    title: 'Returns & Exchanges',
    icon: '🔄',
    faqs: [
      {
        question: 'What is your return policy?',
        answer: 'We offer 30-day returns on most items. Items must be in original condition with tags attached. Some restrictions apply to certain categories like electronics and personal care items.'
      },
      {
        question: 'How do I initiate a return?',
        answer: 'Log into your account, find the order in "My Orders," and click "Return Items." Follow the prompts to print a prepaid return label.'
      },
      {
        question: 'When will I receive my refund?',
        answer: 'Refunds are processed within 3-5 business days after we receive your returned item. The refund will appear on your original payment method within 5-10 business days.'
      },
      {
        question: 'Can I exchange an item?',
        answer: 'Yes, you can exchange items for a different size, color, or style. The exchange process is similar to returns, and we\'ll ship the new item once we receive your return.'
      }
    ]
  },
  {
    id: 'account',
    title: 'Account & Payment',
    icon: '👤',
    faqs: [
      {
        question: 'How do I reset my password?',
        answer: 'Click "Forgot Password" on the login page and enter your email address. We\'ll send you a link to reset your password.'
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Buy Now Pay Later options.'
      },
      {
        question: 'Is my payment information secure?',
        answer: 'Yes, we use industry-standard SSL encryption and never store your complete payment information. All transactions are processed securely through certified payment processors.'
      },
      {
        question: 'How do I update my account information?',
        answer: 'Log into your account and visit "Account Settings" to update your personal information, addresses, and preferences.'
      }
    ]
  },
  {
    id: 'products',
    title: 'Products & Inventory',
    icon: '🛍️',
    faqs: [
      {
        question: 'How do I know if an item is in stock?',
        answer: 'Stock status is displayed on each product page. If an item is out of stock, you can sign up for back-in-stock notifications.'
      },
      {
        question: 'Are your product images accurate?',
        answer: 'We strive to display accurate colors and details. However, colors may vary slightly due to monitor settings. Check product descriptions for exact specifications.'
      },
      {
        question: 'Do you offer product warranties?',
        answer: 'Many products come with manufacturer warranties. Warranty information is listed on individual product pages. We also offer extended warranty options for electronics.'
      },
      {
        question: 'Can I get a price match?',
        answer: 'Yes, we offer price matching on identical items from major retailers. Contact customer service with the competitor\'s price and we\'ll review your request.'
      }
    ]
  }
]

const supportOptions = [
  {
    title: 'Live Chat',
    description: 'Chat with our support team in real-time',
    icon: MessageCircle,
    availability: 'Mon-Fri 9AM-8PM EST',
    action: 'Start Chat'
  },
  {
    title: 'Phone Support',
    description: 'Speak directly with a customer service representative',
    icon: Phone,
    availability: '1-800-WHOLESALE (24/7)',
    action: 'Call Now'
  },
  {
    title: 'Email Support',
    description: 'Send us a detailed message and get a response within 24 hours',
    icon: Mail,
    availability: 'Response within 24 hours',
    action: 'Send Email'
  }
]

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">How can we help you?</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Find answers to common questions or get in touch with our support team
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search for help articles, order issues, returns..." 
                className="pl-12 h-14 text-lg"
              />
              <Button className="absolute right-2 top-2">
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Support Options */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center mb-8">Get Immediate Help</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supportOptions.map((option) => (
              <Card key={option.title} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <option.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>{option.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{option.description}</p>
                  <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-4">
                    <Clock className="h-4 w-4" />
                    <span>{option.availability}</span>
                  </div>
                  <Button className="w-full">{option.action}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="mb-12">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john.doe@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="orderNumber">Order Number (Optional)</Label>
                  <Input id="orderNumber" placeholder="WS-2025-001247" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="order">Order Issue</SelectItem>
                      <SelectItem value="return">Return/Exchange</SelectItem>
                      <SelectItem value="payment">Payment Problem</SelectItem>
                      <SelectItem value="product">Product Question</SelectItem>
                      <SelectItem value="account">Account Issue</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Brief description of your issue" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Please provide as much detail as possible about your issue or question..."
                    rows={6}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {faqCategories.map((category) => (
              <Card key={category.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="text-2xl">{category.icon}</span>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible>
                    {category.faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`${category.id}-${index}`}>
                        <AccordionTrigger className="text-left">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent>
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Resources */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-6">Additional Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" asChild>
              <Link href="/help/shipping">
                <FileText className="h-4 w-4 mr-2" />
                Shipping Guide
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/help/returns">
                <FileText className="h-4 w-4 mr-2" />
                Return Policy
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/help/size-guide">
                <FileText className="h-4 w-4 mr-2" />
                Size Guide
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/help/terms">
                <FileText className="h-4 w-4 mr-2" />
                Terms & Conditions
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
