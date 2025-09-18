import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { 
  CheckCircle, 
  Target,
  TrendingUp,
  Users,
  Award,
  Star,
  BarChart3,
  Globe
} from "lucide-react";

const ConclusionContentSlide: React.FC = () => {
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
    <section className="h-screen flex flex-col px-8 bg-gradient-to-br from-green-50 to-emerald-50" style={{ paddingTop: '1.5vh', paddingBottom: '1.5vh' }}>
      {/* Title */}
      <div ref={titleRef} className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Conclusion
        </h1>
        <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
        <p className="text-sm text-gray-600 mt-1">Bilan des objectifs atteints et résultats obtenus</p>
      </div>

      {/* Content */}
      <div ref={contentRef} className="flex-1 flex flex-col justify-start max-w-6xl mx-auto w-full">
        {/* Objectives Achieved */}
        <div className="bg-white rounded-xl p-4 shadow-lg mb-10 mt-10">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-bold text-gray-800">Objectifs Atteints</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Application mobile cross-platform</h4>
                  <p className="text-gray-600 text-xs">Développement réussi avec React Native</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Intégration IA réussie</h4>
                  <p className="text-gray-600 text-xs">87% de précision des recommandations</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Base de données exhaustive</h4>
                  <p className="text-gray-600 text-xs">524 formations en 11 catégories</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Interface multilingue complète</h4>
                  <p className="text-gray-600 text-xs">Support français/arabe avec RTL</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Tests utilisateurs positifs</h4>
                  <p className="text-gray-600 text-xs">Satisfaction de 4.3/5</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Support Android/iOS</h4>
                  <p className="text-gray-600 text-xs">Accessibilité maximale</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quantitative Results */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-4 shadow-lg">
            <h4 className="font-bold text-gray-800 mb-3 text-sm">Résultats Quantitatifs</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 text-xs">Précision IA</span>
                <div className="flex items-center gap-1">
                  <BarChart3 className="w-3 h-3 text-green-600" />
                  <span className="font-bold text-green-600 text-sm">87%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 text-xs">Couverture</span>
                <div className="flex items-center gap-1">
                  <Globe className="w-3 h-3 text-emerald-600" />
                  <span className="font-bold text-emerald-600 text-sm">11 catégories</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 text-xs">Accessibilité</span>
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3 text-blue-600" />
                  <span className="font-bold text-blue-600 text-sm">Android/iOS</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded-xl p-4 shadow-lg">
            <h4 className="font-bold text-gray-800 mb-3 text-sm">Impact Social</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-green-600" />
                <span className="text-gray-700 text-xs">Démocratisation de l'orientation</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-emerald-600" />
                <span className="text-gray-700 text-xs">Réduction des inégalités</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-teal-600" />
                <span className="text-gray-700 text-xs">Modernisation des pratiques</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span className="text-gray-700 text-xs">Amélioration des choix</span>
              </div>
            </div>
          </div>
        </div>

    
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Conclusion",
  order: 18,
  enterAnimation: { type: "slideLeft", duration: 600 },
})(ConclusionContentSlide);

export default ConclusionContentSlide;
