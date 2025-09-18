import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { 
  Code, 
  Zap, 
  CheckCircle,
  Smartphone,
  Server,
  Database,
  Brain,
  ArrowRight,
  Star
} from "lucide-react";

const RealisationTitleSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;

    slideAnimation
      .addElement("title", titleRef, {
        enter: { type: "slideInDown", duration: 600 },
        group: 0,
      })
      .addElement("content", contentRef, {
        enter: { type: "fadeInUp", duration: 800, delay: 400 },
        group: 1,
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
    <section className="h-screen flex flex-col items-center justify-start px-8 bg-gradient-to-br from-indigo-50 to-blue-100 overflow-hidden relative">
      {/* Simple Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-32 h-32 bg-indigo-200 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-blue-200 rounded-full animate-bounce delay-2000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-cyan-200 rounded-full animate-bounce delay-3000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Simple Icon */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-all duration-300 animate-pulse">
            <Code className="w-10 h-10 text-white" />
          </div>
        </div>

        {/* Clean Title */}
        <div ref={titleRef} className="mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Réalisation
          </h1>
          <h2 className="text-3xl font-semibold text-gray-700 mb-4">
            et mise en œuvre
          </h2>
          <div className="w-32 h-1 bg-indigo-500 mx-auto rounded-full"></div>
        </div>

        {/* Simple Subtitle */}
        <div ref={contentRef} className="space-y-4">
          <p className="text-xl font-medium text-gray-700 mb-2">
            Développement et implémentation de NextWay
          </p>
          <p className="text-lg text-gray-600">
            Technologies • Développement • Déploiement
          </p>
        </div>

        {/* Simple Decorative Elements */}
        <div className="mt-12 flex justify-center space-x-3">
          <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-100"></div>
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Réalisation et mise en œuvre",
  order: 13,
  enterAnimation: { type: "slideLeft", duration: 600 },
})(RealisationTitleSlide);

export default RealisationTitleSlide;
