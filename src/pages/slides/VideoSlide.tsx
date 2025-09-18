import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { Play, Video, Upload, FileVideo } from "lucide-react";

const VideoSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const videoAreaRef = useRef<HTMLDivElement>(null);
  const instructionsRef = useRef<HTMLDivElement>(null);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;

    slideAnimation
      .addElement("title", titleRef, {
        enter: { type: "slideInDown", duration: 600 },
        group: 0,
      })
      .addElement("videoArea", videoAreaRef, {
        enter: { type: "zoomIn", duration: 800, delay: 400 },
        group: 1,
      })
      .addElement("instructions", instructionsRef, {
        enter: { type: "fadeInUp", duration: 600, delay: 800 },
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
    <section className="flex h-full flex-col justify-center gap-8 px-12 py-8 bg-gradient-to-br from-gray-50 to-slate-100 min-h-screen">
      {/* Title */}
      <div ref={titleRef} className="text-center mb-8">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Démonstration Vidéo
        </h1>
        <div className="w-24 h-1 bg-gradient-to-r from-gray-500 to-slate-500 mx-auto rounded-full"></div>
        <p className="text-xl text-gray-600 mt-4">NextWay en action</p>
      </div>

      <div className="max-w-6xl mx-auto w-full">
        {/* Video Area */}
        <div ref={videoAreaRef} className="mb-8">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            {/* Video Placeholder */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg aspect-video flex items-center justify-center border-2 border-dashed border-gray-300 mb-6">
              <div className="text-center">
                <Video className="w-24 h-24 text-gray-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-600 mb-2">Zone de démonstration vidéo</h3>
                <p className="text-gray-500 mb-4">Emplacement pour la vidéo de démonstration de NextWay</p>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                    <Play className="w-6 h-6 text-white ml-1" />
                  </div>
                  <span className="text-gray-600">Cliquez pour lancer la démonstration</span>
                </div>
              </div>
            </div>

            {/* Video Controls Placeholder */}
            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-4">
                <Play className="w-6 h-6 text-gray-600" />
                <div className="text-sm text-gray-600">00:00 / 05:30</div>
              </div>
              <div className="flex-1 mx-4">
                <div className="w-full bg-gray-300 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full w-0"></div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm text-gray-600">Volume</div>
                <div className="w-16 bg-gray-300 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions and Info */}
        <div ref={instructionsRef} className="grid grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Upload className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Instructions</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-bold text-blue-600">1</div>
                <div>
                  <h4 className="font-semibold text-gray-800">Préparer la vidéo</h4>
                  <p className="text-gray-600 text-sm">Enregistrez une démonstration de l'application NextWay</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-xs font-bold text-green-600">2</div>
                <div>
                  <h4 className="font-semibold text-gray-800">Intégrer la vidéo</h4>
                  <p className="text-gray-600 text-sm">Remplacez cette zone par votre vidéo de démonstration</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center text-xs font-bold text-purple-600">3</div>
                <div>
                  <h4 className="font-semibold text-gray-800">Présenter</h4>
                  <p className="text-gray-600 text-sm">Lancez la vidéo pendant votre présentation</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <FileVideo className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">Contenu suggéré</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">Interface d'accueil et navigation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Processus d'inscription</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-700">Test d'orientation intelligente</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">Recommandations IA</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-700">Recherche d'établissements</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                <span className="text-gray-700">Interface bilingue</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-2">Durée recommandée</h4>
              <p className="text-gray-600 text-sm">3-5 minutes pour une démonstration complète et engageante</p>
            </div>
          </div>
        </div>

        {/* Technical Specs */}
        <div className="mt-8 bg-gradient-to-r from-gray-100 to-slate-100 rounded-xl p-6 shadow-lg">
          <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">Spécifications techniques</h4>
          <div className="grid grid-cols-4 gap-6 text-center">
            <div className="bg-white/70 rounded-lg p-3">
              <div className="text-lg font-bold text-gray-800">1920x1080</div>
              <div className="text-sm text-gray-600">Résolution Full HD</div>
            </div>
            <div className="bg-white/70 rounded-lg p-3">
              <div className="text-lg font-bold text-gray-800">MP4</div>
              <div className="text-sm text-gray-600">Format recommandé</div>
            </div>
            <div className="bg-white/70 rounded-lg p-3">
              <div className="text-lg font-bold text-gray-800">30 FPS</div>
              <div className="text-sm text-gray-600">Fluidité optimale</div>
            </div>
            <div className="bg-white/70 rounded-lg p-3">
              <div className="text-lg font-bold text-gray-800">&lt;50MB</div>
              <div className="text-sm text-gray-600">Taille fichier</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Démonstration Vidéo",
  order: 15,
  enterAnimation: { type: "fadeIn", duration: 800 },
})(VideoSlide);

export default VideoSlide;