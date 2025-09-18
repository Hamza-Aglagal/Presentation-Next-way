import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { 
  Heart, 
  Star,
  Smartphone,
  CheckCircle,
  Handshake,
  Award
} from "lucide-react";

const MerciSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;

    slideAnimation
      .addElement("stars", starsRef, {
        enter: { type: "fadeIn", duration: 800 },
        group: 0,
      })
      .addElement("icon", iconRef, {
        enter: { type: "zoomIn", duration: 1000, delay: 300 },
        group: 1,
      })
      .addElement("title", titleRef, {
        enter: { type: "slideInUp", duration: 800, delay: 600 },
        group: 2,
      })
      .addElement("message", messageRef, {
        enter: { type: "fadeInUp", duration: 600, delay: 1000 },
        group: 3,
      })
      .setMode("parallel")
      .startGrouped();

    initializedRef.current = true;
    useAppStore.getState().setCurrentSlideAPI(slideAnimation);

    return () => {
      slideAnimation.reset();
      useAppStore.getState().setCurrentSlideAPI(null);
      initializedRef.current = false;
    };
  }, []);

  return (
    <section className="relative flex h-full flex-col items-center justify-center text-center gap-8 px-12 py-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden min-h-screen">
      {/* Floating Stars */}
      <div ref={starsRef} className="absolute inset-0 pointer-events-none">
        <Star className="absolute top-20 left-20 w-6 h-6 text-yellow-400 animate-pulse" />
        <Star className="absolute top-32 right-32 w-4 h-4 text-yellow-500 animate-bounce" />
        <Star className="absolute bottom-40 left-40 w-5 h-5 text-yellow-400 animate-pulse" />
        <Star className="absolute bottom-20 right-20 w-6 h-6 text-yellow-500 animate-bounce" />
        <Star className="absolute top-1/2 left-16 w-4 h-4 text-yellow-400 animate-pulse" />
        <Star className="absolute top-1/3 right-16 w-5 h-5 text-yellow-500 animate-bounce" />
        <CheckCircle className="absolute top-1/4 left-1/4 w-8 h-8 text-green-400 animate-pulse" />
        <Award className="absolute bottom-1/4 right-1/4 w-8 h-8 text-blue-400 animate-bounce" />
      </div>

      {/* Main Icon */}
      <div ref={iconRef} className="relative z-10 mb-8">
        <div className="w-40 h-40 bg-gradient-to-br from-green-500 via-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
          <CheckCircle className="w-20 h-20 text-white" />
        </div>
        <div className="absolute -top-6 -right-6 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg animate-bounce">
          <Handshake className="w-8 h-8 text-white" />
        </div>
        <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-red-400 rounded-full flex items-center justify-center shadow-lg animate-pulse">
          <Heart className="w-8 h-8 text-white" />
        </div>
      </div>

      {/* Main Title */}
      <div ref={titleRef} className="relative z-10 space-y-8">
        <h1 className="text-9xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-pulse">
          MERCI
        </h1>
        <h2 className="text-5xl font-bold text-gray-800">
          POUR VOTRE ATTENTION
        </h2>
      </div>

      {/* Thank You Message */}
      <div ref={messageRef} className="relative z-10 max-w-5xl">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border border-white/30">
          <div className="flex items-center justify-center gap-6 mb-8">
            <Heart className="w-10 h-10 text-red-500 animate-pulse" />
            <p className="text-3xl font-semibold text-gray-800">
              NextWay : L'avenir de l'orientation académique
            </p>
            <Heart className="w-10 h-10 text-blue-500 animate-pulse" />
          </div>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Ensemble, nous révolutionnons l'orientation des lycéens marocains grâce à l'intelligence artificielle
          </p>

          {/* Project Highlights */}
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-10 h-10 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-blue-600">NextWay</div>
              <div className="text-gray-600">Application IA</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-600">500+</div>
              <div className="text-gray-600">Institutions</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-purple-600">4.3/5</div>
              <div className="text-gray-600">Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-orange-600">8</div>
              <div className="text-gray-600">Semaines</div>
            </div>
          </div>

          {/* Company Info */}
          <div className="border-t border-gray-200 pt-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">IRNAM SARL</h3>
              <p className="text-lg text-gray-600">Solutions informatiques & transformation digitale</p>
            </div>
            
            <div className="grid grid-cols-3 gap-6 text-center">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-lg font-bold text-blue-600">📧</div>
                <div className="text-sm text-gray-600 mt-1">contact@irnam.ma</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-lg font-bold text-green-600">🌐</div>
                <div className="text-sm text-gray-600 mt-1">www.nextway.ma</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-lg font-bold text-purple-600">📱</div>
                <div className="text-sm text-gray-600 mt-1">Bientôt disponible</div>
              </div>
            </div>
          </div>

          {/* Final Message */}
          <div className="mt-8 p-6 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl">
            <p className="text-lg font-semibold text-gray-800 mb-2">
              Questions & Discussions
            </p>
            <p className="text-gray-600">
              Nous sommes ouverts à vos questions et suggestions pour améliorer NextWay
            </p>
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
    </section>
  );
};

RegisterSlide({
  title: "Merci pour votre attention",
  order: 20,
  enterAnimation: { type: "slideDown", duration: 1000 },
})(MerciSlide);

export default MerciSlide;