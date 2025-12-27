import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";

export function TestimonialsSection() {
    const testimonials = [
        {
            name: "Sarah Al Maktoum",
            location: "Dubai, UAE",
            rating: 5,
            text: "Meadow Petals Landscaping completely transformed our villa’s outdoor space. They created a beautiful modern garden that’s perfect for relaxing and entertaining. The team was professional, punctual, and extremely detail-oriented.",
            initials: "SA"
        },
        {
            name: "James Richardson",
            location: "Dubai, UAE",
            rating: 5,
            text: "I’ve been using Meadow Petals Landscaping for ongoing garden maintenance and couldn’t be happier. My garden looks fresh and healthy all year round, even in Dubai’s climate. Highly recommended!",
            initials: "JR"
        },
        {
            name: "Fatima Al Hashemi",
            location: "Dubai, UAE",
            rating: 5,
            text: "From the first consultation to the final result, everything was smooth and professional. They truly understand what works best in Dubai’s environment. Our villa looks stunning now.",
            initials: "FA"
        },
        {
            name: "Michael Thompson",
            location: "Dubai, UAE",
            rating: 5,
            text: "One of the best landscaping teams in Dubai. They redesigned our garden using drought-tolerant plants and installed an efficient irrigation system. The project was completed on time and exceeded expectations.",
            initials: "MT"
        },
        {
            name: "Layla Mohammed",
            location: "Dubai, UAE",
            rating: 5,
            text: "The team at Meadow Petals Landscaping is exceptional. They are responsive, professional, and genuinely care about customer satisfaction. Our outdoor space has completely changed for the better.",
            initials: "LM"
        },
        {
            name: "David Kumar",
            location: "Dubai, UAE",
            rating: 5,
            text: "We hired Meadow Petals Landscaping for a full garden makeover and the results were outstanding. The design is beautiful, water-efficient, and perfectly suited for Dubai’s climate.",
            initials: "DK"
        }
    ];

    return (
        <section id="testimonials" className="py-20 px-4 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="mb-4">What Our Clients Say</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Don’t just take our word for it — hear from homeowners across Dubai who trust Meadow Petals Landscaping with their outdoor spaces.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="hover:shadow-lg transition-shadow">
                            <CardContent className="pt-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center flex-shrink-0">
                                        {testimonial.initials}
                                    </div>
                                    <div>
                                        <div>{testimonial.name}</div>
                                        <div className="text-sm text-gray-500">
                                            {testimonial.location}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                                        />
                                    ))}
                                </div>

                                <p className="text-gray-700 text-sm leading-relaxed">
                                    "{testimonial.text}"
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
