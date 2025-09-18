import React from "react";
import { useRef, useEffect } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { Calendar } from "lucide-react";

const GanttSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const ganttRef = useRef<HTMLDivElement>(null);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;

    slideAnimation
      .addElement("title", titleRef, {
        enter: { type: "slideInDown", duration: 600 },
        group: 0,
      })
      .addElement("gantt", ganttRef, {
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
      <div ref={titleRef} className="text-center mb-2">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Diagramme de Gantt
        </h1>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
        <p className="text-sm text-gray-600 mt-1">Planning du projet (8 semaines)</p>
      </div>

      {/* Gantt Chart */}
      <div ref={ganttRef} className="bg-white rounded-xl p-4 shadow-lg flex-1 max-w-6xl mx-auto w-full" style={{ marginTop: '1vh' }}>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-bold text-gray-800">Planification détaillée</h3>
        </div>
        
        {/* Gantt Chart Visualization */}
        <div className="space-y-3">
          {/* Header */}
          <div className="grid grid-cols-10 gap-1 text-xs font-bold text-gray-700 mb-3 pb-2 border-b-2 border-gray-200">
            <div className="text-left">Phase</div>
            <div className="text-center">S1</div>
            <div className="text-center">S2</div>
            <div className="text-center">S3</div>
            <div className="text-center">S4</div>
            <div className="text-center">S5</div>
            <div className="text-center">S6</div>
            <div className="text-center">S7</div>
            <div className="text-center">S8</div>
            <div className="text-center">Durée</div>
          </div>
          
          {/* Phase 1: Analyse et Conception */}
          <div className="grid grid-cols-10 gap-1 items-center py-1 hover:bg-gray-50 rounded-lg">
            <div className="font-semibold text-gray-800 text-sm">Analyse & Conception</div>
            <div className="h-6 bg-gradient-to-r from-red-500 to-red-400 rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-red-400 to-red-300 rounded shadow-sm"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="text-center font-medium text-red-600 text-xs">2 sem</div>
          </div>

          {/* Phase 2: Développement Frontend */}
          <div className="grid grid-cols-10 gap-1 items-center py-1 hover:bg-gray-50 rounded-lg">
            <div className="font-semibold text-gray-800 text-sm">Développement Frontend</div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gradient-to-r from-green-500 to-green-400 rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-green-400 to-green-300 rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-green-300 to-green-200 rounded shadow-sm"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="text-center font-medium text-green-600 text-xs">3 sem</div>
          </div>

          {/* Phase 3: Développement Backend */}
          <div className="grid grid-cols-10 gap-1 items-center py-1 hover:bg-gray-50 rounded-lg">
            <div className="font-semibold text-gray-800 text-sm">Développement Backend</div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gradient-to-r from-blue-500 to-blue-400 rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-blue-400 to-blue-300 rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-blue-300 to-blue-200 rounded shadow-sm"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="text-center font-medium text-blue-600 text-xs">3 sem</div>
          </div>

          {/* Phase 4: Intégration IA */}
          <div className="grid grid-cols-10 gap-1 items-center py-1 hover:bg-gray-50 rounded-lg">
            <div className="font-semibold text-gray-800 text-sm">Intégration IA</div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gradient-to-r from-purple-500 to-purple-400 rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-purple-400 to-purple-300 rounded shadow-sm"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="text-center font-medium text-purple-600 text-xs">2 sem</div>
          </div>

          {/* Phase 5: Tests et Déploiement */}
          <div className="grid grid-cols-10 gap-1 items-center py-1 hover:bg-gray-50 rounded-lg">
            <div className="font-semibold text-gray-800 text-sm">Tests & Déploiement</div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gradient-to-r from-orange-500 to-orange-400 rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-orange-400 to-orange-300 rounded shadow-sm"></div>
            <div className="h-6 bg-gradient-to-r from-orange-300 to-orange-200 rounded shadow-sm"></div>
            <div className="text-center font-medium text-orange-600 text-xs">3 sem</div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 pt-3 border-t border-gray-200">
          <h4 className="font-bold text-gray-800 mb-3 text-sm">Légende des phases</h4>
          <div className="grid grid-cols-5 gap-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-xs text-gray-700">Analyse</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-xs text-gray-700">Frontend</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-xs text-gray-700">Backend</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-purple-500 rounded"></div>
              <span className="text-xs text-gray-700">IA</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span className="text-xs text-gray-700">Tests</span>
            </div>
          </div>
        </div>

        {/* Key Milestones */}
        <div className="mt-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3">
          <h4 className="font-bold text-gray-800 mb-3 text-sm">Jalons importants</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
              <span>S2: Spécifications finalisées</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span>S4: Interface complète</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
              <span>S6: API opérationnelle</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
              <span>S8: Application déployée</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Diagramme de Gantt",
  order: 6,
  enterAnimation: { type: "slideLeft", duration: 600 },
})(GanttSlide);

export default GanttSlide;