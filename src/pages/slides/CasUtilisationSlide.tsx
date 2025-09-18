import React from "react";
import { useRef, useEffect, useState } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { User, Image, Play } from "lucide-react";

const CasUtilisationSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<HTMLDivElement>(null);
  const [currentElement, setCurrentElement] = useState(0);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  const useCaseElements = [
    { name: "Étudiant", description: "Utilisateur principal", color: "blue" },
    { name: "Système NextWay", description: "Application mobile", color: "green" },
    { name: "API Gemini", description: "Intelligence artificielle", color: "purple" },
    { name: "Base de données", description: "Stockage des informations", color: "orange" },
    { name: "Administrateur", description: "Gestion du système", color: "red" }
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
      .addElement("elements", elementsRef, {
        enter: { type: "slideInRight", duration: 800, delay: 800 },
        group: 2,
      })
      .setMode("parallel")
      .startGrouped();

    // Auto-advance elements
    const timer = setInterval(() => {
      setCurrentElement((prev) => (prev + 1) % useCaseElements.length);
    }, 2000);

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
    <section className="h-screen flex flex-col px-8 bg-gradient-to-br from-blue-50 to-cyan-50" style={{ paddingTop: '1.5vh', paddingBottom: '1.5vh' }}>
      {/* Title */}
      <div ref={titleRef} className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Diagramme de cas d'utilisation
        </h1>
        <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        <p className="text-sm text-gray-600 mt-1">Interactions utilisateur-système</p>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 items-start max-w-6xl mx-auto w-full">
        {/* Diagram - Full height and 70% width */}
        <div ref={diagramRef} className="h-full flex flex-col">
         
            {/* Diagram image - Full height and 70% width */}
              <img 
                src="/src/data/conception/usecase_principal.png" 
                alt="Diagramme de cas d'utilisation principal" 
                className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
              />

        </div>

        {/* Elements Animation */}
        <div ref={elementsRef} className="h-full flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-cyan-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Éléments du diagramme</h3>
          </div>

          <div className="flex-1 flex flex-col space-y-3 overflow-y-auto">
            {/* Current Element Highlight */}
            <div className="bg-white rounded-xl p-3 shadow-lg border-l-4 border-blue-500">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getColorClasses(useCaseElements[currentElement].color)}`}>
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-800">{useCaseElements[currentElement].name}</h4>
                  <p className="text-gray-600 text-xs">{useCaseElements[currentElement].description}</p>
                </div>
              </div>
            </div>

            {/* All Elements List */}
            <div className="space-y-2 flex-1">
              {useCaseElements.map((element, index) => (
                <div 
                  key={index}
                  className={`bg-white rounded-lg p-2 shadow-md transition-all duration-300 ${
                    currentElement === index ? 'scale-105 shadow-lg' : 'opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${getColorClasses(element.color)}`}>
                      <User className="w-2.5 h-2.5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 text-xs">{element.name}</h5>
                      <p className="text-xs text-gray-600">{element.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Use Cases List */}
            <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-3 shadow-lg">
              <h4 className="font-bold text-gray-800 mb-2 text-sm">Cas d'utilisation principaux</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span>S'inscrire / Se connecter</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  <span>Passer le test d'orientation intelligente</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                  <span>Recevoir des recommandations IA</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  <span>Consulter les établissements</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                  <span>Gérer son profil</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mt-2">
        <div className="flex items-center gap-1">
          {useCaseElements.map((_, index) => (
            <div 
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                currentElement === index ? 'bg-blue-600 scale-125' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Diagramme de cas d'utilisation",
  order: 8,
  enterAnimation: { type: "slideRight", duration: 600 },
})(CasUtilisationSlide);

// Add static properties for diagram detection
(CasUtilisationSlide as any).isDiagramSlide = true;
(CasUtilisationSlide as any).diagramImage = '/src/data/conception/usecase_principal.png';

export default CasUtilisationSlide;