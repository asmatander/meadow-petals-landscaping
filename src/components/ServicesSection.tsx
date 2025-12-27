import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Sprout, Droplets, TreePine, Lightbulb, Fence, Flower2 } from "lucide-react";

export function ServicesSection() {
  const services = [
    {
      icon: Sprout,
      title: "Garden Care & Maintenance",
      description: "Regular maintenance, fertilization, and weed control to keep your garden lush and healthy in the desert climate.",
      image: "https://images.unsplash.com/photo-1761958151961-6deca2ff394b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXduJTIwbWFpbnRlbmFuY2UlMjBncmVlbnxlbnwxfHx8fDE3NjY3NjAxMzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: Droplets,
      title: "Smart Irrigation Systems",
      description: "Water-efficient irrigation design and installation that conserves precious water while keeping your landscape thriving.",
      image: "https://images.unsplash.com/photo-1738598665698-7fd7af4b5e0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcnJpZ2F0aW9uJTIwZHJpcCUyMHN5c3RlbXxlbnwxfHx8fDE3NjY3NjAxMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: TreePine,
      title: "Desert Plant Care",
      description: "Professional care for drought-resistant plants, native desert vegetation, and ornamental trees suited to UAE climate.",
      image: "https://images.unsplash.com/photo-1620444616342-d27488af69b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBwbGFudCUyMHN1Y2N1bGVudHxlbnwxfHx8fDE3NjY3NjAxNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: Lightbulb,
      title: "Outdoor Lighting",
      description: "Beautiful landscape lighting that enhances safety, security, and ambiance for your outdoor entertainment areas.",
      image: "https://images.unsplash.com/photo-1764515836558-65828594f9e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwbGlnaHRpbmclMjBnYXJkZW58ZW58MXx8fHwxNzY2NzYwMTM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: Fence,
      title: "Hardscaping",
      description: "Patios, walkways, retaining walls, and other structural elements that define your modern outdoor living space.",
      image: "https://images.unsplash.com/photo-1561384932-145921ce5214?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwYXRpbyUyMGhhcmRzY2FwZXxlbnwxfHx8fDE3NjY3NjAxNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: Flower2,
      title: "Landscape Design",
      description: "Custom designs that blend modern aesthetics with sustainability, perfectly suited to UAE's unique desert environment.",
      image: "https://images.unsplash.com/photo-1742479706194-eb4ad0a380a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBsYW5kc2NhcGluZyUyMG1vZGVybnxlbnwxfHx8fDE3NjY3NjAxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive landscaping solutions tailored to UAE's unique desert climate and your specific needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <service.icon className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}