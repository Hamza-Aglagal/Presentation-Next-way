import React from "react";
import { useRef, useEffect, useState } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { Shield, Image, Play } from "lucide-react";

const CasUtilisationAdminSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<HTMLDivElement>(null);
  const [currentElement, setCurrentElement] = useState(0);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  const adminElements = [
    { name: "Administrateur", description: "Gestionnaire du système", color: "red" },
    { name: "Système NextWay", description: "Application web admin", color: "green" },
    { name: "Base de données", description: "Stockage des données", color: "blue" },
    { name: "API de gestion", description: "Services administratifs", color: "purple" },
    { name: "Rapports", description: "Statistiques et analyses", color: "orange" }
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
      setCurrentElement((prev) => (prev + 1) % adminElements.length);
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
      red: "bg-red-100 text-red-600 border-red-300",
      green: "bg-green-100 text-green-600 border-green-300",
      blue: "bg-blue-100 text-blue-600 border-blue-300",
      purple: "bg-purple-100 text-purple-600 border-purple-300",
      orange: "bg-orange-100 text-orange-600 border-orange-300"
    };
    return colors[color as keyof typeof colors] || colors.red;
  };

  return (
    <section className="h-screen flex flex-col px-8 bg-gradient-to-br from-red-50 to-pink-50" style={{ paddingTop: '1.5vh', paddingBottom: '1.5vh' }}>
      {/* Title */}
      <div ref={titleRef} className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Cas d'utilisation - Administrateur
        </h1>
        <div className="w-16 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 mx-auto rounded-full"></div>
        <p className="text-sm text-gray-600 mt-1">Gestion et administration du système</p>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 items-start max-w-6xl mx-auto w-full">
        {/* Diagram - Full height and 70% width */}
        <div ref={diagramRef} className="h-full flex flex-col">
           
            
           
              <img 
                src="/src/data/conception/usecase_admin.png" 
                alt="Diagramme de cas d'utilisation administrateur" 
                className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
              />

       
        </div>

        {/* Elements Animation */}
        <div ref={elementsRef} className="h-full flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
              <Shield className="w-4 h-4 text-pink-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Fonctionnalités administrateur</h3>
          </div>

          <div className="flex-1 flex flex-col space-y-3 overflow-y-auto">
            {/* Current Element Highlight */}
            <div className="bg-white rounded-xl p-3 shadow-lg border-l-4 border-red-500">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getColorClasses(adminElements[currentElement].color)}`}>
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-800">{adminElements[currentElement].name}</h4>
                  <p className="text-gray-600 text-xs">{adminElements[currentElement].description}</p>
                </div>
              </div>
            </div>

            {/* All Elements List */}
            <div className="space-y-2 flex-1">
              {adminElements.map((element, index) => (
                <div 
                  key={index}
                  className={`bg-white rounded-lg p-2 shadow-md transition-all duration-300 ${
                    currentElement === index ? 'scale-105 shadow-lg' : 'opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${getColorClasses(element.color)}`}>
                      <Shield className="w-2.5 h-2.5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 text-xs">{element.name}</h5>
                      <p className="text-xs text-gray-600">{element.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Admin Use Cases List */}
            <div className="bg-gradient-to-r from-red-100 to-pink-100 rounded-xl p-3 shadow-lg">
              <h4 className="font-bold text-gray-800 mb-2 text-sm">Cas d'utilisation administrateur</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                  <span>Gérer les utilisateurs</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  <span>Configurer le système</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span>Consulter les statistiques</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                  <span>Gérer les établissements</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  <span>Générer des rapports</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mt-2">
        <div className="flex items-center gap-1">
          {adminElements.map((_, index) => (
            <div 
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                currentElement === index ? 'bg-red-600 scale-125' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Add static properties for diagram detection
(CasUtilisationAdminSlide as any).isDiagramSlide = true;
(CasUtilisationAdminSlide as any).diagramImage = '/src/data/conception/usecase_admin.png';

RegisterSlide({
  title: "Cas d'utilisation - Administrateur",
  order: 9,
  enterAnimation: { type: "slideRight", duration: 600 },
})(CasUtilisationAdminSlide);

export default CasUtilisationAdminSlide;
