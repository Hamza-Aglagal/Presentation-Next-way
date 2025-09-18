import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { 
  Calendar,
  Target,
  TrendingUp,
  Globe,
  Brain,
  Users,
  ArrowRight,
  Star,
  Zap,
  Award
} from "lucide-react";

const PerspectiveContentSlide: React.FC = () => {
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
    <section className="h-screen flex flex-col px-8 bg-gradient-to-br from-blue-50 to-indigo-50" style={{ paddingTop: '1.5vh', paddingBottom: '1.5vh' }}>
      {/* Title */}
      <div ref={titleRef} className="text-center mb-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          Perspectives
        </h1>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
        <p className="text-lg text-gray-600 mt-3">Vision d'avenir et développements futurs</p>
      </div>

      {/* Content */}
      <div ref={contentRef} className="flex-1 flex flex-col justify-center max-w-6xl mx-auto w-full">
        {/* Timeline Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Court terme */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-green-500">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">Court terme</h3>
              <span className="text-sm text-gray-500">(6 mois)</span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Réalité augmentée</h4>
                  <p className="text-gray-600 text-xs">Visites virtuelles des établissements</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Chatbot multilingue</h4>
                  <p className="text-gray-600 text-xs">Assistant IA avancé</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Intégration sociale</h4>
                  <p className="text-gray-600 text-xs">Gamification et partage</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Extension BDD</h4>
                  <p className="text-gray-600 text-xs">Plus de formations</p>
                </div>
              </div>
            </div>
          </div>

          {/* Moyen terme */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-blue-500">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Moyen terme</h3>
              <span className="text-sm text-gray-500">(1-2 ans)</span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Plateforme web</h4>
                  <p className="text-gray-600 text-xs">Pour conseillers d'orientation</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Formations internationales</h4>
                  <p className="text-gray-600 text-xs">Extension géographique</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Système de bourses</h4>
                  <p className="text-gray-600 text-xs">Aides financières intégrées</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Analytics éducatives</h4>
                  <p className="text-gray-600 text-xs">Données et statistiques avancées</p>
                </div>
              </div>
            </div>
          </div>

          {/* Long terme */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-purple-500">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-800">Long terme</h3>
              <span className="text-sm text-gray-500">(3-5 ans)</span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Écosystème complet</h4>
                  <p className="text-gray-600 text-xs">Plateforme d'orientation globale</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Extension géographique</h4>
                  <p className="text-gray-600 text-xs">Maghreb, Afrique</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Matching emploi-formation</h4>
                  <p className="text-gray-600 text-xs">Connexion avec le marché du travail</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Impact politique</h4>
                  <p className="text-gray-600 text-xs">Influence sur les politiques éducatives</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Innovation Areas */}
        <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Domaines d'Innovation</h3>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Brain className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Intelligence Artificielle</h4>
                  <p className="text-gray-600 text-sm">Algorithmes prédictifs avancés</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Globe className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Expansion Géographique</h4>
                  <p className="text-gray-600 text-sm">Couverture régionale élargie</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Communauté</h4>
                  <p className="text-gray-600 text-sm">Réseau d'utilisateurs et experts</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Technologies Émergentes</h4>
                  <p className="text-gray-600 text-sm">AR, VR, Blockchain</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Reconnaissance</h4>
                  <p className="text-gray-600 text-sm">Certifications et partenariats</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Impact Mesurable</h4>
                  <p className="text-gray-600 text-sm">Métriques de succès</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision Statement */}
        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 shadow-lg">
          <div className="text-center">
            <h4 className="text-xl font-bold text-gray-800 mb-3">Vision d'Avenir</h4>
            <p className="text-gray-700 text-lg leading-relaxed">
              "L'avenir de l'orientation académique commence ici ! NextWay vise à devenir 
              la référence incontournable pour l'orientation intelligente des jeunes, 
              en combinant technologie de pointe et expertise éducative pour créer 
              un écosystème complet d'accompagnement vers la réussite académique."
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 text-indigo-600">
              <Star className="w-5 h-5" />
              <span className="font-medium">L'avenir de l'orientation commence ici !</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Perspectives",
  order: 19,
  enterAnimation: { type: "slideRight", duration: 600 },
})(PerspectiveContentSlide);

export default PerspectiveContentSlide;
