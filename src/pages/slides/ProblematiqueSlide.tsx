import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { 
  AlertTriangle, 
  TrendingDown,
  Users,
  BookOpen,
  XCircle,
  BarChart3
} from "lucide-react";

const ProblematiqueSlide: React.FC = () => {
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
    <section className="h-screen flex flex-col px-8 bg-gradient-to-br from-red-50 to-orange-50" style={{ paddingTop: '1.5vh', paddingBottom: '1.5vh' }}>
      {/* Title */}
      <div ref={titleRef} className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Problématique
        </h1>
        <div className="w-16 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
        <p className="text-sm text-gray-600 mt-1">Défis majeurs du système éducatif marocain</p>
      </div>

      {/* Content */}
      <div ref={contentRef} className="flex-1 flex flex-col justify-start max-w-6xl mx-auto w-full">
        {/* Main Problem Cards */}
        <div className="grid grid-cols-2 gap-4 mb-2">
          <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-red-500">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <TrendingDown className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">Défi Majeur</h3>
                <p className="text-gray-600 text-sm mb-2">500+ institutions d'enseignement supérieur au Maroc</p>
                <div className="text-2xl font-bold text-red-600">500+</div>
                <p className="text-xs text-gray-500">Établissements à choisir</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-orange-500">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <XCircle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">Manque d'Outils</h3>
                <p className="text-gray-600 text-sm mb-2">Absence de solutions numériques spécialisées</p>
                <div className="text-2xl font-bold text-orange-600">0</div>
                <p className="text-xs text-gray-500">Solutions adaptées</p>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="bg-white rounded-xl p-4 shadow-lg mb-4">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-bold text-gray-800">Conséquences Alarmantes</h3>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center bg-red-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-red-600 mb-1">65%</div>
              <p className="text-gray-700 font-medium text-sm">Échecs académiques</p>
              <p className="text-xs text-gray-500">Étudiants perdus</p>
            </div>
            <div className="text-center bg-orange-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-orange-600 mb-1">40%</div>
              <p className="text-gray-700 font-medium text-sm">Réorientations</p>
              <p className="text-xs text-gray-500">En première année</p>
            </div>
            <div className="text-center bg-yellow-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-yellow-600 mb-1">25%</div>
              <p className="text-gray-700 font-medium text-sm">Abandons</p>
              <p className="text-xs text-gray-500">Études supérieures</p>
            </div>
          </div>
        </div>

        {/* Problem Details */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-red-100 to-orange-100 rounded-xl p-4 shadow-lg">
            <h4 className="font-bold text-gray-800 mb-3 text-sm">Complexité du Choix</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                <span className="text-gray-700 text-xs">Multiplicité des filières</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700 text-xs">Critères complexes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-700 text-xs">Manque d'information</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-xl p-4 shadow-lg">
            <h4 className="font-bold text-gray-800 mb-3 text-sm">Opportunité</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 text-xs">Besoin urgent de solution</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700 text-xs">Marché en expansion</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                <span className="text-gray-700 text-xs">Impact social élevé</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Problématique",
  order: 4,
  enterAnimation: { type: "slideRight", duration: 600 },
})(ProblematiqueSlide);

export default ProblematiqueSlide;
