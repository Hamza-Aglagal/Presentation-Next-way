import React from "react";
import { useRef, useEffect, useState } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { GitBranch, Image, Play, ArrowRight } from "lucide-react";

const DiagrammeSequenceSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const sequencesRef = useRef<HTMLDivElement>(null);
  const [currentSequence, setCurrentSequence] = useState(0);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  const sequences = [
    { 
      name: "Authentification", 
      steps: [
        "Utilisateur saisit identifiants",
        "Système valide les données",
        "Base de données vérifie",
        "Token JWT généré",
        "Accès accordé"
      ],
      color: "blue" 
    },
    { 
      name: "Test d'orientation", 
      steps: [
        "Utilisateur démarre le test",
        "Système charge les questions",
        "Utilisateur répond aux questions",
        "Système enregistre les réponses",
        "Calcul du score test"
      ],
      color: "green" 
    },
    { 
      name: "Recommandations IA", 
      steps: [
        "Système envoie données à l'IA",
        "API Gemini traite les données",
        "IA génère recommandations",
        "Système reçoit les résultats",
        "Affichage des recommandations"
      ],
      color: "purple" 
    },
    { 
      name: "Consultation établissements", 
      steps: [
        "Utilisateur recherche",
        "Système filtre les données",
        "Base de données retourne résultats",
        "Système formate les données",
        "Affichage des établissements"
      ],
      color: "orange" 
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
      .addElement("sequences", sequencesRef, {
        enter: { type: "slideInRight", duration: 800, delay: 800 },
        group: 2,
      })
      .setMode("parallel")
      .startGrouped();

    // Auto-advance sequences
    const timer = setInterval(() => {
      setCurrentSequence((prev) => (prev + 1) % sequences.length);
    }, 4000);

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
      orange: "bg-orange-100 text-orange-600 border-orange-300"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="h-screen flex flex-col px-8 bg-gradient-to-br from-purple-50 to-indigo-50" style={{ paddingTop: '1.5vh', paddingBottom: '1.5vh' }}>
      {/* Title */}
      <div ref={titleRef} className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Diagramme de séquence
        </h1>
        <div className="w-16 h-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full"></div>
        <p className="text-sm text-gray-600 mt-1">Flux d'interactions temporelles</p>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1 items-start max-w-6xl mx-auto w-full">
        {/* Diagram - Full height and 70% width */}
        <div ref={diagramRef} className="h-full flex flex-col">
       
            
            {/* Diagram image - Full height and 70% width */}
              <img 
                src="/src/data/conception/diagram_sequence.png" 
                alt="Diagramme de séquence" 
                className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
              />

        </div>

        {/* Sequences Animation */}
        <div ref={sequencesRef} className="h-full flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
              <GitBranch className="w-4 h-4 text-indigo-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Séquences d'interaction</h3>
          </div>

          <div className="flex-1 flex flex-col space-y-3 overflow-y-auto">
            {/* Current Sequence Highlight */}
            <div className="bg-white rounded-xl p-3 shadow-lg border-l-4 border-purple-500">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getColorClasses(sequences[currentSequence].color)}`}>
                  <GitBranch className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-800">{sequences[currentSequence].name}</h4>
                  <p className="text-gray-600 text-xs">Séquence d'interaction détaillée</p>
                </div>
              </div>
              
              {/* Sequence Steps */}
              <div className="space-y-1">
                {sequences[currentSequence].steps.map((step, index) => (
                  <div key={index} className="flex items-center gap-2 p-1.5 bg-gray-50 rounded-lg">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                      sequences[currentSequence].color === 'blue' ? 'bg-blue-500' :
                      sequences[currentSequence].color === 'green' ? 'bg-green-500' :
                      sequences[currentSequence].color === 'purple' ? 'bg-purple-500' : 'bg-orange-500'
                    }`}>
                      {index + 1}
                    </div>
                    <span className="text-xs text-gray-700">{step}</span>
                    {index < sequences[currentSequence].steps.length - 1 && (
                      <ArrowRight className="w-2.5 h-2.5 text-gray-400 ml-auto" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* All Sequences List */}
            <div className="space-y-2 flex-1">
              {sequences.map((sequence, index) => (
                <div 
                  key={index}
                  className={`bg-white rounded-lg p-2 shadow-md transition-all duration-300 ${
                    currentSequence === index ? 'scale-105 shadow-lg' : 'opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-lg flex items-center justify-center ${getColorClasses(sequence.color)}`}>
                      <GitBranch className="w-2.5 h-2.5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 text-xs">{sequence.name}</h5>
                      <p className="text-xs text-gray-600">{sequence.steps.length} étapes</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Actors */}
            <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-xl p-3 shadow-lg">
              <h4 className="font-bold text-gray-800 mb-2 text-sm">Acteurs impliqués</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span>Utilisateur (Client mobile)</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  <span>Système NextWay (Serveur)</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                  <span>API Gemini (Service IA)</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  <span>Base de données (MongoDB)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mt-2">
        <div className="flex items-center gap-1">
          {sequences.map((_, index) => (
            <div 
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                currentSequence === index ? 'bg-purple-600 scale-125' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Add static properties for diagram detection
(DiagrammeSequenceSlide as any).isDiagramSlide = true;
(DiagrammeSequenceSlide as any).diagramImage = '/src/data/conception/diagram_sequence.png';

RegisterSlide({
  title: "Diagramme de séquence",
  order: 12,
  enterAnimation: { type: "slideUp", duration: 600 },
})(DiagrammeSequenceSlide);

export default DiagrammeSequenceSlide;