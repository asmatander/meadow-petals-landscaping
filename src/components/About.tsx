import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Award, Users, TreePine, Sparkles } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              About Meadow Petals Landscaping
            </h2>
            <p className="text-lg text-gray-600 mb-6">
                          With a dedicated team of over 150 skilled professionals in Dubai, we transform outdoor spaces into breathtaking landscapes that elevate both beauty and lifestyle. Our experts combine creativity, precision, and passion to deliver exceptional results, turning every garden, terrace, or commercial outdoor area into a stunning, functional space that impresses at first glance.
            </p>
            <p className="text-lg text-gray-600 mb-8">
                          From private gardens to commercial spaces, we understand Dubai’s unique desert climate and soil conditions. We carefully select native and drought-tolerant plants to design sustainable, vibrant landscapes that stay lush and beautiful all year round, perfectly suited for homes and businesses across Dubai neighbourhoods.
            </p>
            
            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-1 text-gray-900">Licensed & Insured</h3>
                  <p className="text-sm text-gray-600">Fully certified professionals</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-1 text-gray-900">Expert Team</h3>
                  <p className="text-sm text-gray-600">Trained specialists</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <TreePine className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-1 text-gray-900">Eco-Friendly</h3>
                  <p className="text-sm text-gray-600">Sustainable practices</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Sparkles className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-1 text-gray-900">Quality Work</h3>
                  <p className="text-sm text-gray-600">Guaranteed satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1647871776266-321192d0c961?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWxtJTIwdHJlZXMlMjBmbG9yaWRhfGVufDF8fHx8MTc2MzQ3MTIzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Palm trees in Florida"
                className="w-full h-64 object-cover rounded-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1562886695-0f3c22a48bbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjBtYWludGVuYW5jZXxlbnwxfHx8fDE3NjM0NzEyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Garden maintenance"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div className="space-y-4 pt-8">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1599110906632-28d25094470f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2NhcGUlMjBkZXNpZ258ZW58MXx8fHwxNzYzNDcxMjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Landscape design"
                className="w-full h-48 object-cover rounded-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1738193830098-2d92352a1856?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXduJTIwY2FyZSUyMHNlcnZpY2V8ZW58MXx8fHwxNzYzNDE1Mzg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Lawn care service"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
