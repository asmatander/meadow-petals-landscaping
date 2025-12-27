import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Check, Sparkles, TreePine, Droplets, Scissors, Flower2, Sun } from "lucide-react";
import { Badge } from "./ui/badge";

const packages = [
  {
    name: "Basic Care",
    price: "300 AED",
    period: "per month",
    description: "Perfect for maintaining your current landscape",
    features: [
      "Weekly lawn mowing",
      "Edge trimming",
      "Blowing & cleanup",
      "Basic weed control",
      "Monthly report"
    ],
    icon: Scissors,
    popular: false
  },
  {
    name: "Premium Care",
    price: "500 AED",
    period: "per month",
    description: "Comprehensive care for a thriving landscape",
    features: [
      "Everything in Basic",
      "Bi-weekly fertilization",
      "Seasonal plant care",
      "Pest control",
      "Irrigation check",
      "Mulch replenishment",
      "Priority scheduling"
    ],
    icon: Sparkles,
    popular: true
  },
  {
    name: "Elite Care",
    price: "750 AED",
    period: "per month",
    description: "Ultimate luxury landscaping service",
    features: [
      "Everything in Premium",
      "Weekly detailed maintenance",
      "Seasonal color rotation",
      "Tree & shrub trimming",
      "Soil testing & treatment",
      "24/7 emergency service",
      "Design consultation",
      "Dedicated account manager"
    ],
    icon: TreePine,
    popular: false
  }
];

const services = [
  {
    title: "Landscape Design",
    description: "Custom designs tailored to Dubai's climate and your vision",
    icon: Flower2,
    color: "bg-pink-100 text-pink-600"
  },
  {
    title: "Irrigation Systems",
    description: "Efficient watering solutions to keep your landscape healthy",
    icon: Droplets,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Lawn Treatment",
    description: "Fertilization, aeration, and pest control for lush green lawns",
    icon: Sun,
    color: "bg-yellow-100 text-yellow-600"
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Our Services & Packages
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your property or customize a solution that fits your needs
          </p>
        </div>

        {/* Packages */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {packages.map((pkg, index) => {
            const Icon = pkg.icon;
            return (
              <Card 
                key={index} 
                className={`relative ${pkg.popular ? 'border-green-500 border-2 shadow-xl scale-105' : ''}`}
              >
                {pkg.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-600">
                    Most Popular
                  </Badge>
                )}
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle>{pkg.name}</CardTitle>
                  <CardDescription>{pkg.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl text-gray-900">{pkg.price}</span>
                    <span className="text-gray-500">/{pkg.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button 
                    className={`w-full ${pkg.popular ? 'bg-green-600 hover:bg-green-700' : ''}`}
                    variant={pkg.popular ? 'default' : 'outline'}
                  >
                    Get Started
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Additional Services */}
        <div>
          <h3 className="text-3xl text-center mb-12 text-gray-900">
            Additional Services
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl mb-2 text-gray-900">{service.title}</h4>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
