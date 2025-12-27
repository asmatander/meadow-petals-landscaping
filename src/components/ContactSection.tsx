import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent } from "./ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus("idle");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: "6a9fbbe6-531f-4695-8525-32f33cda784f", // Replace with your Web3Forms access key
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    message: formData.message,
                    subject: "New Landscaping Quote Request from Website",
                }),
            });

            const result = await response.json();

            if (result.success) {
                setSubmitStatus("success");
                setFormData({ name: "", email: "", phone: "", message: "" });
                alert("Thank you! Your quote request has been sent successfully. We'll contact you within 24 hours.");
            } else {
                setSubmitStatus("error");
                alert("Oops! Something went wrong. Please try again or contact us directly via phone or WhatsApp.");
            }
        } catch (error) {
            setSubmitStatus("error");
            alert("Oops! Something went wrong. Please try again or contact us directly via phone or WhatsApp.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const contactInfo = [
        {
            icon: Phone,
            title: "Phone",
            details: "+971 5 0431-0471",
            subtext: "Sun-Thu 8am-6pm"
        },
        {
            icon: Mail,
            title: "Email",
            details: "meadowpetalsllc@gmail.com",
            subtext: "We'll respond within 24 hours"
        },
        {
            icon: MapPin,
            title: "Service Area",
            details: "Serving All of UAE",
            subtext: "Dubai, Abu Dhabi, Sharjah & more"
        },
        {
            icon: Clock,
            title: "Business Hours",
            details: "Sun-Thu: 8am-6pm",
            subtext: "Friday-Saturday: Emergency only"
        }
    ];

    return (
        <section id="contact" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="mb-4">Get Your Free Quote Today</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Ready to transform your outdoor space? Contact us for a free, no-obligation consultation and quote.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    <div>
                        <Card>
                            <CardContent className="pt-6">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block mb-2 text-sm">
                                            Name *
                                        </label>
                                        <Input
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block mb-2 text-sm">
                                            Email *
                                        </label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="your@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block mb-2 text-sm">
                                            Phone *
                                        </label>
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            placeholder="(555) 123-4567"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block mb-2 text-sm">
                                            Tell us about your project *
                                        </label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            placeholder="Describe your landscaping needs..."
                                            rows={5}
                                        />
                                    </div>

                                    <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isSubmitting}>
                                        {isSubmitting ? "Submitting..." : "Request Free Quote"}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="mb-6">Contact Information</h3>
                            <div className="grid sm:grid-cols-2 gap-6">
                                {contactInfo.map((info, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                                                <info.icon className="w-6 h-6 text-green-600" />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-500">{info.title}</div>
                                            <div className="text-gray-900 mt-1">{info.details}</div>
                                            <div className="text-sm text-gray-500 mt-1">{info.subtext}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <Card className="bg-green-50 border-green-200">
                            <CardContent className="pt-6">
                                <h3 className="mb-3">Why Choose Us?</h3>
                                <ul className="space-y-2 text-sm text-gray-700">
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                                        Free consultations and quotes
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                                        Licensed and insured professionals
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                                        100% satisfaction guarantee
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                                        Competitive pricing
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                                        Same-day emergency service available
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}