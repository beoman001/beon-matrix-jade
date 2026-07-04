import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Crosshair, Database, Zap } from 'lucide-react';

import SystemHUD from './SystemHUD';
import CharacterCodex from './CharacterCodex';
import VehicleLab from './VehicleLab';
import ArmoryGrid from './ArmoryGrid';
import ArchiveLore from './ArchiveLore';
import MastermindCredits from './MastermindCredits';
import CommunityPortal from './CommunityPortal';

const MainDashboard = () => {
  const [activeTab, setActiveTab] = useState('codex');

  const tabs = [
    { id: 'codex', label: 'Character Codex', icon: User },
    { id: 'vehicle', label: 'Vehicle Lab', icon: Zap },
    { id: 'armory', label: 'Armory Grid', icon: Crosshair },
    { id: 'archive', label: 'Archive & Lore', icon: Database },
    { id: 'mastermind', label: 'The Mastermind', icon: Shield },
  ];

  return (
    <div className="w-full h-screen flex flex-col overflow-hidden relative">
      
      {/* System HUD - Top bar with clock, threat level, network */}
      <SystemHUD />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Mobile/Desktop Navigation */}
        <nav className="w-full md:w-64 h-14 md:h-full glass-panel border-t md:border-t-0 border-r-0 md:border-r border-glass-white/10 flex flex-row md:flex-col py-0 md:py-8 z-50 shrink-0 order-last md:order-first absolute bottom-0 left-0 md:relative">
          <div className="hidden md:block px-8 mb-12">
            <h2 className="text-xl font-black tracking-widest text-glass-white uppercase">
              Eternal <span className="text-amber-gold">Key</span>
            </h2>
            <div className="h-0.5 w-12 bg-emerald-glow mt-4"></div>
          </div>

          <ul className="flex flex-row md:flex-col gap-1 md:gap-2 px-2 md:px-4 flex-1 items-center md:items-stretch justify-around md:justify-start h-full md:h-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id} className="w-full md:w-auto h-full md:h-auto flex items-center justify-center">
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full h-full md:h-auto flex flex-col md:flex-row items-center justify-center md:justify-start gap-0.5 md:gap-4 px-2 md:px-4 py-1 md:py-3 rounded-lg transition-all duration-300 ${
                      isActive 
                        ? 'bg-amber-gold/10 text-amber-gold shadow-[inset_0_-2px_0_#C88A2E] md:shadow-[inset_2px_0_0_#C88A2E]' 
                        : 'text-glass-white/60 hover:text-glass-white hover:bg-glass-white/5'
                    }`}
                    title={tab.label}
                  >
                    <Icon size={18} className={isActive ? 'animate-pulse' : ''} />
                    <span className="font-bold tracking-wider text-[8px] md:text-sm uppercase hidden sm:block md:block">
                      {tab.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:block px-8 mt-auto mb-4">
            <div className="text-xs text-glass-white/30 font-mono">
              v2.4.99 // CLASSIFIED
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 h-[calc(100vh-4rem-3.5rem)] md:h-full relative overflow-y-auto overflow-x-hidden bg-[#050505] custom-scrollbar">
          {/* Hacker Overlay */}
          <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,255,255,0.03)_0%,rgba(0,0,0,0)_80%)] z-0"></div>
          
          <div className="relative z-10 w-full min-h-full flex flex-col">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full flex-1"
            >
              {activeTab === 'codex' && <CharacterCodex />}
              {activeTab === 'vehicle' && <VehicleLab />}
              {activeTab === 'armory' && <ArmoryGrid />}
              {activeTab === 'archive' && <ArchiveLore />}
              {activeTab === 'mastermind' && <MastermindCredits />}
            </motion.div>
            
            {/* Community Section at the Bottom */}
            <div className="w-full mt-auto">
              <CommunityPortal />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainDashboard;
