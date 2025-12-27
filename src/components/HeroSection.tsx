import { Button } from "./ui/button";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/5977458/5977458-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
          {/* Fallback for browsers that don't support video */}
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/50" />
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
              <h1 className="mb-6 text-white">Turn Your Villa into a Green Haven</h1>
        <p className="mb-8 max-w-2xl mx-auto text-lg md:text-xl text-white/90">
          Professional landscaping services for UAE homes and businesses. 
          Creating stunning outdoor spaces that thrive in the desert climate.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-green-600 hover:bg-green-700"
            onClick={() => scrollToSection("contact")}
          >
            Get Free Quote
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 text-white border-white hover:bg-white/20"
            onClick={() => scrollToSection("packages")}
          >
            View Our Packages
          </Button>
        </div>
      </div>
    </section>
  );
}