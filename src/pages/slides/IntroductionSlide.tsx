import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { Target, Users, Building, Clock, Code, Heart } from "lucide-react";

const IntroductionSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const presentationRef = useRef<HTMLDivElement>(null);
  const contexteRef = useRef<HTMLDivElement>(null);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;

    slideAnimation
      .addElement("title", titleRef, {
        enter: { type: "slideInDown", duration: 600 },
        group: 0,
      })
      .addElement("presentation", presentationRef, {
        enter: { type: "slideInLeft", duration: 800, delay: 300 },
        group: 1,
      })
      .addElement("contexte", contexteRef, {
        enter: { type: "slideInRight", duration: 800, delay: 600 },
        group: 2,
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
      <div ref={titleRef} className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-1">
          Introduction
        </h1>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
        <p className="text-lg text-gray-600 mt-1">Présentation du projet NextWay</p>
      </div>

      <div className="grid grid-cols-2 gap-6 flex-1 items-start max-w-6xl mx-auto w-full" style={{ paddingTop: '1vh' }}>
        {/* Présentation du projet */}
        <div ref={presentationRef} className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Présentation du projet</h3>
          </div>
          
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Target className="w-4 h-4 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-800">NextWay</h4>
              </div>
              <p className="text-gray-600 text-sm">Application mobile d'orientation académique innovante</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-green-600" />
                </div>
                <h4 className="font-bold text-gray-800">Cible</h4>
              </div>
              <p className="text-gray-600 text-sm">Lycéens marocains en phase de choix d'orientation</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Heart className="w-4 h-4 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-800">Mission</h4>
              </div>
              <p className="text-gray-600 text-sm">Accompagner les jeunes dans leurs décisions d'études supérieures</p>
            </div>
          </div>
        </div>

        {/* Contexte de réalisation */}
        <div ref={contexteRef} className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <Building className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Contexte de réalisation</h3>
          </div>

          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Building className="w-4 h-4 text-orange-600" />
                </div>
                <h4 className="font-bold text-gray-800">Entreprise d'accueil</h4>
              </div>
              <p className="text-gray-600 text-sm">IRNAM SARL - Solutions informatiques et transformation digitale</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-800">Durée</h4>
              </div>
              <p className="text-gray-600 text-sm">Stage de fin d'études de 8 semaines</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Code className="w-4 h-4 text-green-600" />
                </div>
                <h4 className="font-bold text-gray-800">Approche</h4>
              </div>
              <p className="text-gray-600 text-sm">Développement d'une solution technologique à impact social</p>
            </div>
          </div>

          {/* Key Highlights */}
          <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-4 shadow-lg">
            <h4 className="font-bold text-gray-800 mb-3 text-center">Points Clés</h4>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-white/70 rounded-lg p-2">
                <div className="text-lg font-bold text-blue-600">IA</div>
                <div className="text-xs text-gray-600">Intelligence Artificielle</div>
              </div>
              <div className="bg-white/70 rounded-lg p-2">
                <div className="text-lg font-bold text-green-600">Mobile</div>
                <div className="text-xs text-gray-600">Cross-platform</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Introduction",
  order: 3,
  enterAnimation: { type: "slideLeft", duration: 600 },
})(IntroductionSlide);

export default IntroductionSlide;