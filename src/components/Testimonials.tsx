import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Mitchell",
        location: "Dubai, UAE",
        text: "Meadow Petals Landscaping transformed our backyard into a beautiful outdoor retreat! The team was professional, creative, and very mindful of our budget. We couldn't be happier with the results.",
        rating: 5,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
        name: "Michael Rodriguez",
        location: "Dubai, UAE",
        text: "We've been using their maintenance services for over a year now. Our garden has never looked better! The team is consistent, thorough, and always goes the extra mile.",
        rating: 5,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
    },
    {
        name: "Jennifer Lee",
        location: "Dubai, UAE",
        text: "The irrigation system they installed has saved us both time and water. Their understanding of Dubai’s climate really shows in the quality of their work.",
        rating: 5,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer"
    },
    {
        name: "David Thompson",
        location: "Dubai, UAE",
        text: "As a property manager, reliability is critical. Meadow Petals Landscaping has consistently maintained our property with excellent quality and professionalism. Highly recommended!",
        rating: 5,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David"
    },
    {
        name: "Maria Garcia",
        location: "Dubai, UAE",
        text: "The landscape design they created completely elevated the look of our villa. Friends and neighbors constantly ask who did the work!",
        rating: 5,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria"
    },
    {
        name: "Robert Anderson",
        location: "Dubai, UAE",
        text: "Outstanding service from consultation to execution. Meadow Petals Landscaping handled everything professionally and delivered beyond expectations.",
        rating: 5,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
                        What Our Clients Say
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Hear from our satisfied clients across Dubai
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="bg-white">
                            <CardContent className="pt-6">
                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-5 h-5 fill-yellow-400 text-yellow-400"
                                        />
                                    ))}
                                </div>

                                {/* Text */}
                                <p className="text-gray-700 mb-6">
                                    "{testimonial.text}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-3">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full bg-gray-200"
                                    />
                                    <div>
                                        <div className="text-gray-900">
                                            {testimonial.name}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            {testimonial.location}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Trust Badges */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-3xl mb-2 text-green-600">500+</div>
                        <div className="text-gray-600">5-Star Reviews</div>
                    </div>
                    <div>
                        <div className="text-3xl mb-2 text-green-600">150+</div>
                        <div className="text-gray-600">Projects Completed</div>
                    </div>
                    <div>
                        <div className="text-3xl mb-2 text-green-600">98%</div>
                        <div className="text-gray-600">Client Satisfaction</div>
                    </div>
                    <div>
                        <div className="text-3xl mb-2 text-green-600">100%</div>
                        <div className="text-gray-600">Professional Team</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
