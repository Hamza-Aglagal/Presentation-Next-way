import React from "react";
import { useRef, useEffect, useState } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { Database, Image, Play } from "lucide-react";

const DiagrammeClasseSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const classesRef = useRef<HTMLDivElement>(null);
  const [currentClass, setCurrentClass] = useState(0);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  const classes = [
    { 
      name: "User", 
      attributes: ["id", "email", "password", "profile"], 
      methods: ["login()", "register()", "updateProfile()"],
      color: "blue" 
    },
    { 
      name: "Test", 
      attributes: ["id", "userId", "questions", "responses"], 
      methods: ["startTest()", "submitResponse()", "calculateScore()"],
      color: "green" 
    },
    { 
      name: "Institution", 
      attributes: ["id", "name", "location", "programs"], 
      methods: ["getPrograms()", "getRequirements()", "getInfo()"],
      color: "purple" 
    },
    { 
      name: "Recommendation", 
      attributes: ["id", "userId", "institutions", "score"], 
      methods: ["generateRecommendations()", "rankInstitutions()"],
      color: "orange" 
    },
    { 
      name: "AIService", 
      attributes: ["apiKey", "model", "config"], 
      methods: ["processTest()", "generateInsights()", "getRecommendations()"],
      color: "red" 
    }
  ];

  useEffect(() => {
    if (initializedRef.current) return;

    slideAnimation
      .addElement("title", titleRef, {
        enter: { type: "slideInDown", duration: 600 },
        group: 0,
      })
      .addElement("diagram", diagramRef, {
        enter: { type: "fadeInUp", duration: 800, delay: 400 },
        group: 1,
      })
      .addElement("classes", classesRef, {
        enter: { type: "slideInRight", duration: 800, delay: 800 },
        group: 2,
      })
      .setMode("parallel")
      .startGrouped();

    // Auto-advance classes
    const timer = setInterval(() => {
      setCurrentClass((prev) => (prev + 1) % classes.length);
    }, 3000);

    initializedRef.current = true;
    useAppStore.getState().setCurrentSlideAPI(slideAnimation);

    return () => {
      slideAnimation.reset();
      useAppStore.getState().setCurrentSlideAPI(null);
      initializedRef.current = false;
      clearInterval(timer);
    };
  }, []);

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600 border-blue-300",
      green: "bg-green-100 text-green-600 border-green-300",
      purple: "bg-purple-100 text-purple-600 border-purple-300",
      orange: "bg-orange-100 text-orange-600 border-orange-300",
      red: "bg-red-100 text-red-600 border-red-300"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="h-screen flex flex-col px-8 bg-gradient-to-br from-green-50 to-emerald-50" style={{ paddingTop: '1.5vh', paddingBottom: '1.5vh' }}>
      {/* Title */}
      <div ref={titleRef} className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Diagramme de classe
        </h1>
        <div className="w-16 h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
        <p className="text-sm text-gray-600 mt-1">Structure des données du système</p>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 items-start max-w-6xl mx-auto w-full">
        {/* Diagram - Full height and 70% width */}
        <div ref={diagramRef} className="h-full flex flex-col">
          
            
              <img 
                src="/src/data/conception/class_diagram.png" 
                alt="Diagramme de classe" 
                className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
              />
        </div>

        {/* Classes Animation */}
        <div ref={classesRef} className="h-full flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
              <Database className="w-4 h-4 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Classes du système</h3>
          </div>

          <div className="flex-1 flex flex-col space-y-3 overflow-y-auto">
            {/* Current Class Highlight */}
            <div className="bg-white rounded-xl p-3 shadow-lg border-l-4 border-green-500">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getColorClasses(classes[currentClass].color)}`}>
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-800">{classes[currentClass].name}</h4>
                  <p className="text-gray-600 text-xs">Classe principale du système</p>
                </div>
              </div>
              
              {/* Class Details */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <h5 className="font-semibold text-gray-800 mb-1 text-xs">Attributs</h5>
                  <div className="space-y-1">
                    {classes[currentClass].attributes.map((attr, index) => (
                      <div key={index} className="text-xs text-gray-600 bg-gray-50 rounded px-1 py-0.5">
                        {attr}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-800 mb-1 text-xs">Méthodes</h5>
                  <div className="space-y-1">
                    {classes[currentClass].methods.map((method, index) => (
                      <div key={index} className="text-xs text-gray-600 bg-gray-50 rounded px-1 py-0.5">
                        {method}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* All Classes List */}
            <div className="space-y-2 flex-1">
              {classes.map((cls, index) => (
                <div 
                  key={index}
                  className={`bg-white rounded-lg p-2 shadow-md transition-all duration-300 ${
                    currentClass === index ? 'scale-105 shadow-lg' : 'opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-lg flex items-center justify-center ${getColorClasses(cls.color)}`}>
                      <Database className="w-2.5 h-2.5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 text-xs">{cls.name}</h5>
                      <p className="text-xs text-gray-600">{cls.attributes.length} attributs, {cls.methods.length} méthodes</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Relationships */}
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-3 shadow-lg">
              <h4 className="font-bold text-gray-800 mb-2 text-sm">Relations entre classes</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span>User → Test (1:n)</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  <span>Test → Recommendation (1:1)</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                  <span>Recommendation → Institution (n:m)</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  <span>AIService → Test (service)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mt-2">
        <div className="flex items-center gap-1">
          {classes.map((_, index) => (
            <div 
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                currentClass === index ? 'bg-green-600 scale-125' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Add static properties for diagram detection
(DiagrammeClasseSlide as any).isDiagramSlide = true;
(DiagrammeClasseSlide as any).diagramImage = '/src/data/conception/class_diagram.png';

RegisterSlide({
  title: "Diagramme de classe",
  order: 11,
  enterAnimation: { type: "slideLeft", duration: 600 },
})(DiagrammeClasseSlide);

export default DiagrammeClasseSlide;