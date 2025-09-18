import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { 
  Workflow, 
  Database, 
  User,
  GitBranch,
  Smartphone,
  Settings,
  Brain,
  ArrowRight
} from "lucide-react";

const EtudeConceptuelleTitleSlide: React.FC = () => {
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
    <section className="h-screen flex flex-col items-center justify-start px-8 bg-gradient-to-br from-purple-50 to-indigo-100 overflow-hidden relative">
      {/* Simple Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-32 h-32 bg-purple-200 rounded-full animate-bounce delay-500"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-indigo-200 rounded-full animate-bounce delay-500"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-violet-200 rounded-full animate-bounce delay-500"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Simple Icon */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-all duration-300 animate-pulse">
            <Workflow className="w-10 h-10 text-white" />
          </div>
        </div>

        {/* Clean Title */}
        <div ref={titleRef} className="mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Étude conceptuelle
          </h1>
          <h2 className="text-3xl font-semibold text-gray-700 mb-4">
            de la solution
          </h2>
          <div className="w-32 h-1 bg-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Simple Subtitle */}
        <div ref={contentRef} className="space-y-4">
          <p className="text-xl font-medium text-gray-700 mb-2">
            Architecture UML et conception système
          </p>
          <p className="text-lg text-gray-600">
            Diagrammes • Modélisation • Architecture technique
          </p>
        </div>

        {/* Simple Decorative Elements */}
        <div className="mt-12 flex justify-center space-x-3">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
          <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Étude conceptuelle de la solution",
  order: 7,
  enterAnimation: { type: "zoomIn", duration: 600 },
})(EtudeConceptuelleTitleSlide);

export default EtudeConceptuelleTitleSlide;
