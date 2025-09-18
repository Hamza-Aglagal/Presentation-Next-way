import React from "react";
import { useRef, useEffect, useState } from "react";
import { useSlideAnimation } from "@/hooks/useSlideAnimation";
import { useAppStore } from "@/store/useAppStore";
import { RegisterSlide } from "@/decorators/RegisterSlide";
import { 
  Code, 
  Smartphone, 
  Database, 
  Zap, 
  GitBranch,
  Monitor,
  Settings,
  Terminal
} from "lucide-react";

const OutilsSlide: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const [currentTool, setCurrentTool] = useState(0);

  const slideAnimation = useSlideAnimation();
  const initializedRef = useRef(false);

  const tools = [
    { name: "JavaScript", category: "Language", icon: Code, color: "yellow", description: "Langage de programmation principal" },
    { name: "TypeScript", category: "Language", icon: Code, color: "blue", description: "Typage statique pour JavaScript" },
    { name: "React Native", category: "Frontend", icon: Smartphone, color: "cyan", description: "Framework mobile cross-platform" },
    { name: "Node.js", category: "Backend", icon: Settings, color: "green", description: "Runtime JavaScript côté serveur" },
    { name: "Express.js", category: "Backend", icon: Settings, color: "gray", description: "Framework web pour Node.js" },
    { name: "MongoDB", category: "Database", icon: Database, color: "green", description: "Base de données NoSQL" },
    { name: "Gemini API", category: "IA", icon: Zap, color: "purple", description: "Intelligence artificielle Google" },
    { name: "Git", category: "Version Control", icon: GitBranch, color: "orange", description: "Contrôle de version" },
    { name: "Visual Studio Code", category: "IDE", icon: Monitor, color: "blue", description: "Éditeur de code" },
    { name: "Android Studio", category: "IDE", icon: Smartphone, color: "green", description: "IDE pour développement mobile" },
    { name: "Postman", category: "Testing", icon: Terminal, color: "orange", description: "Test et documentation API" }
  ];

  useEffect(() => {
    if (initializedRef.current) return;

    slideAnimation
      .addElement("title", titleRef, {
        enter: { type: "slideInDown", duration: 600 },
        group: 0,
      })
      .addElement("tools", toolsRef, {
        enter: { type: "fadeInUp", duration: 800, delay: 400 },
        group: 1,
      })
      .setMode("parallel")
      .startGrouped();

    // Auto-advance tools with creative animation
    const timer = setInterval(() => {
      setCurrentTool((prev) => (prev + 1) % tools.length);
    }, 1500);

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
      yellow: "bg-yellow-100 text-yellow-600 border-yellow-300",
      blue: "bg-blue-100 text-blue-600 border-blue-300",
      cyan: "bg-cyan-100 text-cyan-600 border-cyan-300",
      green: "bg-green-100 text-green-600 border-green-300",
      gray: "bg-gray-100 text-gray-600 border-gray-300",
      purple: "bg-purple-100 text-purple-600 border-purple-300",
      orange: "bg-orange-100 text-orange-600 border-orange-300"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getBgColor = (color: string) => {
    const colors = {
      yellow: "bg-yellow-500",
      blue: "bg-blue-500",
      cyan: "bg-cyan-500",
      green: "bg-green-500",
      gray: "bg-gray-500",
      purple: "bg-purple-500",
      orange: "bg-orange-500"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="flex h-full flex-col justify-start gap-4 px-4 py-4 bg-gradient-to-br from-slate-50 to-gray-100 min-h-screen">
      {/* Title */}
      <div ref={titleRef} className="text-center mb-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Les outils de développement
        </h1>
        <div className="w-16 h-1 bg-gradient-to-r from-slate-500 to-gray-500 mx-auto rounded-full"></div>
        <p className="text-base text-gray-600 mt-2">Stack technologique complet</p>
      </div>

      <div ref={toolsRef} className="max-w-7xl mx-auto w-full">
        {/* Featured Tool */}
        <div className="mb-6">
          <div className="bg-white rounded-xl p-4 shadow-lg border-l-4 border-blue-500">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getBgColor(tools[currentTool].color)} shadow-lg`}>
                {React.createElement(tools[currentTool].icon, { className: "w-5 h-5 text-white" })}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800 mb-1">{tools[currentTool].name}</h3>
                <p className="text-xs text-gray-600 mb-1">{tools[currentTool].category}</p>
                <p className="text-xs text-gray-500">{tools[currentTool].description}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-600">{currentTool + 1}</div>
                <div className="text-xs text-gray-500">/ {tools.length}</div>
              </div>
            </div>
          </div>
        </div>

        {/* All Tools Grid */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <div 
                key={index}
                className={`bg-white rounded-lg p-2 shadow-md transition-all duration-300 ${
                  currentTool === index 
                    ? 'scale-105 shadow-xl ring-2 ring-blue-500' 
                    : 'hover:scale-105 opacity-70'
                }`}
              >
                <div className="text-center">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center mx-auto mb-1 ${getBgColor(tool.color)}`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-800 text-[10px]">{tool.name}</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5">{tool.category}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Categories */}
        <div className="grid grid-cols-5 gap-2">
          <div className="bg-white rounded-xl p-3 shadow-lg border-t-4 border-yellow-500">
            <div className="text-center">
              <Code className="w-5 h-5 text-yellow-600 mx-auto mb-1.5" />
              <h4 className="font-bold text-gray-800 mb-1 text-sm">Languages</h4>
              <div className="space-y-0.5">
                <div className="text-xs text-gray-600">JavaScript</div>
                <div className="text-xs text-gray-600">TypeScript</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-3 shadow-lg border-t-4 border-cyan-500">
            <div className="text-center">
              <Smartphone className="w-5 h-5 text-cyan-600 mx-auto mb-1.5" />
              <h4 className="font-bold text-gray-800 mb-1 text-sm">Frontend</h4>
              <div className="space-y-0.5">
                <div className="text-xs text-gray-600">React Native</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-3 shadow-lg border-t-4 border-green-500">
            <div className="text-center">
              <Settings className="w-5 h-5 text-green-600 mx-auto mb-1.5" />
              <h4 className="font-bold text-gray-800 mb-1 text-sm">Backend</h4>
              <div className="space-y-0.5">
                <div className="text-xs text-gray-600">Node.js</div>
                <div className="text-xs text-gray-600">Express.js</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-3 shadow-lg border-t-4 border-purple-500">
            <div className="text-center">
              <Database className="w-5 h-5 text-purple-600 mx-auto mb-1.5" />
              <h4 className="font-bold text-gray-800 mb-1 text-sm">Data & IA</h4>
              <div className="space-y-0.5">
                <div className="text-xs text-gray-600">MongoDB</div>
                <div className="text-xs text-gray-600">Gemini API</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-3 shadow-lg border-t-4 border-orange-500">
            <div className="text-center">
              <Monitor className="w-5 h-5 text-orange-600 mx-auto mb-1.5" />
              <h4 className="font-bold text-gray-800 mb-1 text-sm">Outils</h4>
              <div className="space-y-0.5">
                <div className="text-xs text-gray-600">VS Code</div>
                <div className="text-xs text-gray-600">Android Studio</div>
                <div className="text-xs text-gray-600">Postman</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Summary */}
        <div className="mt-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-3 shadow-lg">
          <h4 className="text-base font-bold text-gray-800 mb-2 text-center">Stack Technologique Moderne</h4>
          <div className="flex justify-center items-center gap-2 text-xs">
            <span className="bg-white/70 rounded-full px-2 py-0.5">Cross-Platform Mobile</span>
            <span className="bg-white/70 rounded-full px-2 py-0.5">NoSQL Database</span>
            <span className="bg-white/70 rounded-full px-2 py-0.5">AI Integration</span>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mt-2">
        <div className="flex items-center gap-0.5">
          {tools.map((_, index) => (
            <div 
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                currentTool === index ? 'bg-blue-600 scale-125' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

RegisterSlide({
  title: "Les outils de développement",
  order: 14,
  enterAnimation: { type: "zoom", duration: 600 },
})(OutilsSlide);

export default OutilsSlide;