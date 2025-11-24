import React, { useState } from 'react';
import WeeklyPlanner from './components/WeeklyPlanner';
import MetricsWidget from './components/MetricsWidget';
import NutritionWidget from './components/NutritionWidget';
import ExerciseWidget from './components/ExerciseWidget';
import MindfulnessWidget from './components/MindfulnessWidget';
import ChecklistWidget from './components/ChecklistWidget';
import { WeeklyPlanData } from './types';
import { DEFAULT_PLAN } from './services/geminiService';
import { LayoutDashboard, CalendarDays, UtensilsCrossed, Settings, Bell, Search } from 'lucide-react';

const App: React.FC = () => {
  const [planData, setPlanData] = useState<WeeklyPlanData>(DEFAULT_PLAN);
  const [currentFiber, setCurrentFiber] = useState(12);

  const handlePlanGenerated = (data: WeeklyPlanData) => {
    setPlanData(data);
  };

  const handleFiberAdd = (amount: number) => {
    setCurrentFiber(prev => prev + amount);
  };

  return (
    <div className="flex h-screen bg-[#f2f0ed] overflow-hidden text-stone-900 font-sans">
      
      {/* Sidebar Navigation - Gives the "App" Structure */}
      <aside className="w-20 lg:w-64 bg-white border-r border-stone-200 flex-col justify-between hidden md:flex z-20">
        <div className="p-6">
            <div className="flex items-center gap-3 mb-10">
                <div className="w-8 h-8 bg-stone-900 rounded-xl flex items-center justify-center text-white font-bold">L</div>
                <span className="font-semibold text-lg tracking-tight hidden lg:block">Lumina</span>
            </div>
            
            <nav className="space-y-2">
                <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
                <NavItem icon={<CalendarDays size={20} />} label="Journal" />
                <NavItem icon={<UtensilsCrossed size={20} />} label="Nutrition" />
            </nav>
        </div>
        <div className="p-6">
            <NavItem icon={<Settings size={20} />} label="Settings" />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Top Header */}
        <header className="h-16 border-b border-stone-200/50 bg-white/50 backdrop-blur-sm flex items-center justify-between px-6 z-10 shrink-0">
            <div className="flex items-center gap-4">
                 <h2 className="text-sm font-semibold text-stone-500 uppercase tracking-wider hidden md:block">Daily Overview</h2>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 cursor-pointer transition-colors">
                    <Search size={16} />
                </div>
                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 cursor-pointer transition-colors relative">
                    <Bell size={16} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-orange-400 rounded-full border border-white"></span>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-200 to-purple-200 border border-stone-200"></div>
            </div>
        </header>

        {/* Scrollable Dashboard Content */}
        <main className="flex-1 overflow-y-auto no-scrollbar p-4 lg:p-8">
            <div className="max-w-6xl mx-auto space-y-6">
                
                {/* Section 1: Hero / Context */}
                <WeeklyPlanner onPlanGenerated={handlePlanGenerated} currentFocus={planData.primaryFocus} />

                {/* Section 2: Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Left Column (Main Stats) - Spans 8 cols */}
                    <div className="col-span-1 md:col-span-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <MetricsWidget planData={planData} fiberCurrent={currentFiber} />
                             <ExerciseWidget planData={planData} />
                        </div>
                        <NutritionWidget onFiberAdd={handleFiberAdd} dietContext={`Goal: ${planData.fiberGoal}g fiber`} />
                    </div>

                    {/* Right Column (Lists & Quotes) - Spans 4 cols */}
                    <div className="col-span-1 md:col-span-4 space-y-6 flex flex-col h-full">
                        <ChecklistWidget />
                        <MindfulnessWidget context={planData.affirmationContext} />
                    </div>
                </div>
            </div>
        </main>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
    <div className={`
        flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 group
        ${active ? 'bg-stone-100 text-stone-900 font-medium' : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'}
    `}>
        <span className={`group-hover:scale-110 transition-transform ${active ? 'text-stone-800' : 'text-stone-400'}`}>{icon}</span>
        <span className="hidden lg:block">{label}</span>
    </div>
);

export default App;