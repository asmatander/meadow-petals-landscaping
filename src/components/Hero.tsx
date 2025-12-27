import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Leaf, Phone } from "lucide-react";
import Logo from "./logo"

export function Hero() {
  const scrollToContact = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1740474975208-24925f63d7e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yaWRhJTIwbGFuZHNjYXBpbmclMjB0cm9waWNhbHxlbnwxfHx8fDE3NjM0NzEyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Dubais Landscaping"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white">
                      <Logo className="w-8 h-8" />
            <span className="text-2xl">
              Meadow Petals Landscaping LLC{" "}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-white">
            <a
              href="#about"
              className="hover:text-green-400 transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              className="hover:text-green-400 transition-colors"
            >
              Services
            </a>
            <a
              href="#testimonials"
              className="hover:text-green-400 transition-colors"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="hover:text-green-400 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl md:text-7xl mb-6 text-white">
          Transform Your Outdoor Space
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-200">
          Dubais's premier landscaping service. Professional
          design, installation, and maintenance for residential
          and commercial properties.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg"
            onClick={scrollToContact}
          >
            Get Free Quote
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 px-8 py-6 text-lg"
          >
            <Phone className="w-5 h-5 mr-2" />
            (00971)504310471
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-4xl mb-2">15+</div>
            <div className="text-gray-300">
              Years Experience
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-4xl mb-2">500+</div>
            <div className="text-gray-300">Happy Clients</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-4xl mb-2">100%</div>
            <div className="text-gray-300">Satisfaction</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-4xl mb-2">24/7</div>
            <div className="text-gray-300">Support</div>
          </div>
        </div>
      </div>
    </div>
  );
}