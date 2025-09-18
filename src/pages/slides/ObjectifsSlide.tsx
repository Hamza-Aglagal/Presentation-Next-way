import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { 
  Target, 
  Brain,
  Database,
  Users,
  Lightbulb,
  CheckCircle,
  ArrowRight
} from "lucide-react";

const ObjectifsSlide: React.FC = () => {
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
    <section className="h-screen flex flex-col px-8 bg-gradient-to-br from-green-50 to-blue-50" style={{ paddingTop: '1.5vh', paddingBottom: '1.5vh' }}>
      {/* Title */}
      <div ref={titleRef} className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Objectifs
        </h1>
        <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto rounded-full"></div>
        <p className="text-sm text-gray-600 mt-1">Stratégie et vision du projet NextWay</p>
      </div>

      {/* Content */}
      <div ref={contentRef} className="flex-1 flex flex-col justify-start max-w-6xl mx-auto w-full">
        {/* Main Objectives */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-green-500">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">Objectif Principal</h3>
                <p className="text-gray-600 text-sm mb-2">Développer une application mobile d'orientation intelligente</p>
                <div className="flex items-center gap-2 text-green-600 font-medium text-sm">
                  <CheckCircle className="w-3 h-3" />
                  <span>Solution complète</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-blue-500">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">Objectif Technique</h3>
                <p className="text-gray-600 text-sm mb-2">Intégrer l'API Gemini pour des tests personnalisés</p>
                <div className="flex items-center gap-2 text-blue-600 font-medium text-sm">
                  <CheckCircle className="w-3 h-3" />
                  <span>IA avancée</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Objectives Grid */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-3 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-green-600" />
              <h4 className="font-bold text-gray-800 text-sm">Fonctionnel</h4>
            </div>
            <p className="text-gray-700 text-xs mb-2">Centraliser l'information sur les formations marocaines</p>
            <div className="flex items-center gap-1 text-green-600">
              <ArrowRight className="w-2 h-2" />
              <span className="text-xs font-medium">Base de données exhaustive</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-3 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-blue-600" />
              <h4 className="font-bold text-gray-800 text-sm">Social</h4>
            </div>
            <p className="text-gray-700 text-xs mb-2">Améliorer la qualité des choix d'orientation des jeunes</p>
            <div className="flex items-center gap-1 text-blue-600">
              <ArrowRight className="w-2 h-2" />
              <span className="text-xs font-medium">Impact positif</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-3 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4 text-purple-600" />
              <h4 className="font-bold text-gray-800 text-sm">Innovation</h4>
            </div>
            <p className="text-gray-700 text-xs mb-2">Utiliser l'IA pour des recommandations personnalisées</p>
            <div className="flex items-center gap-1 text-purple-600">
              <ArrowRight className="w-2 h-2" />
              <span className="text-xs font-medium">Technologie de pointe</span>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-white rounded-xl p-4 shadow-lg">
          <h3 className="text-lg font-bold text-gray-800 mb-3 text-center">Fonctionnalités Clés</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Test orientation intelligente</h4>
                  <p className="text-gray-600 text-xs">Évaluation personnalisée</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Base de données 500+ établissements</h4>
                  <p className="text-gray-600 text-xs">Couverture complète</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Interface bilingue (FR/AR)</h4>
                  <p className="text-gray-600 text-xs">Accessibilité maximale</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-orange-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Recommandations IA</h4>
                  <p className="text-gray-600 text-xs">Suggestions intelligentes</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-red-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Interface intuitive</h4>
                  <p className="text-gray-600 text-xs">UX optimisée</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Accessibilité mobile</h4>
                  <p className="text-gray-600 text-xs">Android et iOS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Objectifs",
  order: 5,
  enterAnimation: { type: "slideLeft", duration: 600 },
})(ObjectifsSlide);

export default ObjectifsSlide;
