import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { Smartphone, Calendar, Building2 } from "lucide-react";

const PageDeGardeSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;

    slideAnimation
      .addElement("logo", logoRef, {
        enter: { type: "zoomIn", duration: 800 },
        group: 0,
      })
      .addElement("title", titleRef, {
        enter: { type: "slideInUp", duration: 600, delay: 400 },
        group: 1,
      })
      .addElement("subtitle", subtitleRef, {
        enter: { type: "fadeInUp", duration: 600, delay: 700 },
        group: 2,
      })
      .addElement("info", infoRef, {
        enter: { type: "fadeIn", duration: 600, delay: 1000 },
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
    <section className="h-screen flex flex-col items-center justify-start text-center px-8 bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden relative">
      {/* Simple Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-32 h-32 bg-blue-200 rounded-full animate-bounce delay-500"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-indigo-200 rounded-full animate-bounce delay-500"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-cyan-200 rounded-full animate-bounce delay-500"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Simple Logo Animation */}
        <div ref={logoRef} className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-all duration-3000 animate-pulse">
            <Smartphone className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Clean Title */}
        <div ref={titleRef} className="mb-6">
          <h1 className="text-6xl font-bold text-gray-800 mb-4 animate-fadeIn">
            NextWay
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </div>

        {/* Simple Subtitle */}
        <div ref={subtitleRef} className="mb-12">
          <p className="text-2xl font-medium text-gray-700 mb-2">
            Application mobile d'orientation académique
          </p>
          <p className="text-lg text-gray-600">
            Intelligence Artificielle • React Native • Innovation
          </p>
        </div>

        {/* Clean Info Section */}
        <div ref={infoRef} className="space-y-6">
          <div className="flex items-center justify-center gap-8 text-lg text-gray-600">
            <div className="flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-md">
              <Building2 className="w-5 h-5 text-blue-600" />
              <span className="font-semibold">IRNAM SARL</span>
            </div>
            <div className="flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-md">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span className="font-semibold">2025/2026</span>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <p className="text-gray-700 font-medium text-lg">
              Solutions informatiques & transformation digitale
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Page de garde",
  order: 1,
  enterAnimation: { type: "slideUp", duration: 800 },
})(PageDeGardeSlide);

export default PageDeGardeSlide;