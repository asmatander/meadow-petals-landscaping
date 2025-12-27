import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Leaf, Award, Users, Heart } from "lucide-react";

export function AboutSection() {
  const features = [
    {
      icon: Leaf,
      title: "Water-Smart Solutions",
      description: "Sustainable practices designed for UAE's desert climate"
    },
    {
      icon: Award,
      title: "Years of Experience",
      description: "Trusted by thousands of UAE homeowners"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Certified professionals who know desert landscaping"
    },
    {
      icon: Heart,
      title: "Satisfaction Guaranteed",
      description: "We don't stop until you love your outdoor space"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="mb-6">About Meadow Petals Landscaping LLC</h2>
            <p className="mb-4 text-gray-700">
                          Our team of skilled professionals, each with over 6 years of experience in Dubai landscaping, is dedicated to bringing your outdoor vision to life. We specialize in expert implementation and provide detailed 3D designs, so you can see exactly how your landscape will look before making any decisions. We create beautiful, sustainable, and water-efficient outdoor spaces tailored to your property.
            </p>
            <p className="mb-6 text-gray-700">
              From Dubai to Abu Dhabi, Sharjah to Ajman, we've built our reputation on quality craftsmanship, 
              attention to detail, and exceptional customer service. Every project is a partnership, and your vision 
              is our blueprint.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-start">
                  <feature.icon className="w-10 h-10 text-green-600 mb-3" />
                  <h3 className="mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[600px] rounded-lg overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1760446582794-c906908b5eb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2NhcGluZyUyMHRlYW0lMjB3b3JrfGVufDF8fHx8MTc2Njc2MDExMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Professional landscaping team at work"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}