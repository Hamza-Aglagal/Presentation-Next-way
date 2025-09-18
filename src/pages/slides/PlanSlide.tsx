import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { 
  FileText, 
  Target, 
  Cog, 
  Code, 
  CheckCircle,
  ChevronRight
} from "lucide-react";

const PlanSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const planRef = useRef<HTMLDivElement>(null);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;

    slideAnimation
      .addElement("title", titleRef, {
        enter: { type: "slideInDown", duration: 600 },
        group: 0,
      })
      .addElement("plan", planRef, {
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

  const planItems = [
    {
      number: "01",
      title: "Introduction",
      icon: FileText,
      color: "blue"
    },
    {
      number: "02",
      title: "Contexte général du projet",
      icon: Target,
      color: "green"
    },
    {
      number: "03", 
      title: "Étude conceptuelle de la solution",
      icon: Cog,
      color: "purple"
    },
    {
      number: "04",
      title: "Réalisation et mise en œuvre",
      icon: Code,
      color: "orange"
    },
    {
      number: "05",
      title: "Conclusion et perspective",
      icon: CheckCircle,
      color: "indigo"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "from-blue-500 to-blue-600 border-blue-200 bg-blue-50",
      green: "from-green-500 to-green-600 border-green-200 bg-green-50",
      purple: "from-purple-500 to-purple-600 border-purple-200 bg-purple-50",
      orange: "from-orange-500 to-orange-600 border-orange-200 bg-orange-50",
      indigo: "from-indigo-500 to-indigo-600 border-indigo-200 bg-indigo-50"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="flex h-screen flex-col justify-center gap-4 px-8 py-12 bg-gradient-to-br from-gray-50 to-slate-100 overflow-hidden">
      {/* Title */}
      <div ref={titleRef} className="text-center mb-7">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          Plan
        </h1>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
      </div>

      {/* Plan Items */}
      <div ref={planRef} className="max-w-4xl mx-auto w-full flex-1 flex flex-col justify-start">
        <div className="space-y-4">
          {planItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className={`bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-102 border-l-4 ${getColorClasses(item.color)}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getColorClasses(item.color)} flex items-center justify-center shadow-lg`}>
                    <span className="text-lg font-bold text-white">{item.number}</span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                      <Icon className="w-5 h-5 text-gray-700" />
                      {item.title}
                    </h3>
                  </div>

                  <ChevronRight className="w-6 h-6 text-gray-400" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="flex justify-center mt-4">
        <div className="flex items-center gap-2">
          {planItems.map((_, index) => (
            <div 
              key={index}
              className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-indigo-400"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Plan",
  order: 2,
  enterAnimation: { type: "slideRight", duration: 600 },
})(PlanSlide);

export default PlanSlide;