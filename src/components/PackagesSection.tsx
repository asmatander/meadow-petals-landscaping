import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Check, MessageCircle } from "lucide-react";

export function PackagesSection() {
    const scrollToContact = () => {
        const element = document.getElementById("contact");
        element?.scrollIntoView({ behavior: "smooth" });
    };

    const openWhatsApp = (packageName: string, price: string) => {
        const phoneNumber = "00971504310471"; // Replace with your WhatsApp number (country code + number, no + or spaces)
        const message = `Hi, I'm interested in the ${packageName} package (${price}/month). Please provide more details.`;
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const packages = [
        {
            name: "Essential Care",
            price: "$199",
            period: "/month",
            description: "Perfect for maintaining a beautiful yard year-round",
            features: [
                "Weekly lawn mowing",
                "Edge trimming & blowing",
                "Basic weed control",
                "Seasonal cleanup",
                "Irrigation check"
            ],
            popular: false
        },
        {
            name: "Premium Plus",
            price: "$399",
            period: "/month",
            description: "Comprehensive care for a pristine outdoor space",
            features: [
                "Everything in Essential Care",
                "Fertilization program",
                "Pest & disease management",
                "Shrub trimming & shaping",
                "Mulch replenishment",
                "Seasonal flower planting",
                "Priority scheduling"
            ],
            popular: true
        },
        {
            name: "Complete Paradise",
            price: "$699",
            period: "/month",
            description: "The ultimate in landscape care and enhancement",
            features: [
                "Everything in Premium Plus",
                "Custom landscape design updates",
                "Palm tree care & maintenance",
                "Water feature maintenance",
                "Outdoor lighting check",
                "Quarterly enhancement projects",
                "24/7 emergency service",
                "Dedicated account manager"
            ],
            popular: false
        }
    ];

    return (
        <section id="packages" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="mb-4">Our Service Packages</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Choose the perfect plan for your property. All packages are customizable to meet your specific needs.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {packages.map((pkg, index) => (
                        <Card
                            key={index}
                            className={`relative ${pkg.popular ? 'border-green-600 border-2 shadow-xl scale-105' : ''}`}
                        >
                            {pkg.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white px-4 py-1 rounded-full text-sm">
                                    Most Popular
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle>{pkg.name}</CardTitle>
                                <CardDescription>{pkg.description}</CardDescription>
                                <div className="mt-4">
                                    <span className="text-green-600">{pkg.price}</span>
                                    <span className="text-gray-500">{pkg.period}</span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    {pkg.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-sm text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter className="flex flex-col gap-2">
                                <Button
                                    className={`w-full ${pkg.popular ? 'bg-green-600 hover:bg-green-700' : ''}`}
                                    variant={pkg.popular ? 'default' : 'outline'}
                                    onClick={scrollToContact}
                                >
                                    Get Started
                                </Button>
                                <Button
                                    className="w-full gap-2"
                                    variant="outline"
                                    onClick={() => openWhatsApp(pkg.name, pkg.price)}
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    WhatsApp Us
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-gray-600 mb-4">Need something custom? We've got you covered.</p>
                    <Button variant="link" className="text-green-600">
                        Request a Custom Quote →
                    </Button>
                </div>
            </div>
        </section>
    );
}