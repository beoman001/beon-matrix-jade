import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download } from 'lucide-react';

import { useData } from '../context/DataContext';

const StatBar = ({ label, value }) => (
  <div className="mb-4">
    <div className="flex justify-between text-xs font-mono mb-1 text-glass-white/70 uppercase">
      <span>{label}</span>
      <span className="text-emerald-glow">{value}%</span>
    </div>
    <div className="h-1.5 w-full bg-black/50 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="h-full bg-emerald-glow shadow-[0_0_8px_rgba(57,255,20,0.6)]"
      />
    </div>
  </div>
);

const CharacterCodex = () => {
  const { characters } = useData();
  const [activeId, setActiveId] = useState(characters.length > 0 ? characters[0].id : null);
  const activeChar = characters.find(c => c.id === activeId);

  if (!activeChar) return <div className="text-glass-white p-8">No characters available.</div>;

  return (
    <div className="flex flex-col md:flex-row h-full w-full relative">
      
      {/* Mobile/Desktop Thumbnail Carousel */}
      <div className="w-full md:w-32 h-24 md:h-full border-b md:border-b-0 md:border-r border-glass-white/10 flex flex-row md:flex-col items-center justify-start md:py-12 gap-4 md:gap-6 z-20 glass-panel shrink-0 overflow-x-auto md:overflow-y-auto custom-scrollbar px-4 md:px-0">
        {characters.map(char => (
          <button
            key={char.id}
            onClick={() => setActiveId(char.id)}
            className={`relative w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-md overflow-hidden transition-all duration-300 ${
              activeId === char.id 
                ? 'ring-2 ring-amber-gold shadow-[0_0_15px_rgba(200,138,46,0.5)] scale-110' 
                : 'opacity-50 hover:opacity-100 grayscale hover:grayscale-0'
            }`}
          >
            <img src={char.thumb} alt={char.name} className="w-full h-full object-cover" />
            {activeId === char.id && (
              <div className="absolute inset-0 bg-amber-gold/20 mix-blend-overlay"></div>
            )}
          </button>
        ))}
      </div>

      {/* Right/Bottom Content Area */}
      <div className="flex-1 h-full relative flex flex-col justify-end md:justify-center overflow-y-auto md:overflow-hidden">
        
        {/* Massive Transparent PNG Placeholder */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeId}
            initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 md:inset-0 top-0 h-[60vh] md:h-full z-0 flex items-center justify-center pointer-events-none overflow-hidden"
          >
            {activeChar.thumb ? (
              <>
                <img 
                  src={activeChar.thumb} 
                  alt={activeChar.name} 
                  className="w-full h-full object-cover opacity-30 md:opacity-40 mix-blend-screen scale-105"
                  style={{ filter: 'grayscale(100%) contrast(1.2)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-l from-transparent to-dark-graphite opacity-90"></div>
                <div className="absolute inset-0 flex items-center justify-center text-glass-white/5 text-6xl md:text-9xl font-black uppercase tracking-tighter mix-blend-overlay -rotate-90 md:rotate-0">
                  {activeChar.name.split(' ')[0]}
                </div>
              </>
            ) : (
              <div className="w-full md:w-2/3 h-full md:h-5/6 bg-gradient-to-t from-dark-graphite to-transparent border border-glass-white/5 rounded-none md:rounded-3xl relative overflow-hidden">
                <div className="absolute inset-0 bg-emerald-glow/5 mix-blend-screen md:rounded-3xl group-hover:shadow-[0_0_50px_rgba(57,255,20,0.3)] transition-all duration-700"></div>
                <div className="absolute inset-0 flex items-center justify-center text-glass-white/10 text-6xl md:text-9xl font-black uppercase tracking-tighter mix-blend-overlay -rotate-90 md:rotate-0">
                  {activeChar.name.split(' ')[0]}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Floating Glassmorphic Info Panel */}
        <div className="z-10 w-full md:w-auto h-auto md:h-full p-4 md:p-12 flex justify-end items-end md:items-center mt-[45vh] md:mt-0 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full md:w-[450px] glass-panel rounded-xl p-6 md:p-8 pointer-events-auto"
            >
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-widest text-glass-white mb-2">
                {activeChar.name}
              </h1>
              <div className="text-amber-gold font-mono text-xs md:text-sm tracking-widest uppercase mb-4 md:mb-8 pb-4 border-b border-glass-white/10">
                {'// FACTION:'} {activeChar.faction}
              </div>

              <div className="max-h-32 md:max-h-48 overflow-y-auto pr-4 mb-6 md:mb-8 text-xs md:text-sm leading-relaxed text-glass-white/80 font-sans">
                {activeChar.backstory}
              </div>

              <div className="space-y-2">
                <h3 className="text-[10px] md:text-xs font-bold text-glass-white/50 tracking-widest uppercase mb-4">Combat Analytics</h3>
                <StatBar label="Strength" value={activeChar.stats.strength} />
                <StatBar label="Intelligence" value={activeChar.stats.intelligence} />
                <StatBar label="Neural Sync" value={activeChar.stats.neuralSync} />
                <StatBar label="Stamina" value={activeChar.stats.stamina} />
              </div>

              {activeChar.bibleUrl && (
                <div className="mt-6 pt-6 border-t border-glass-white/10">
                  <a 
                    href={activeChar.bibleUrl}
                    download={`${activeChar.name.replace(/\s+/g, '_')}_Bible.pdf`}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded font-mono text-xs uppercase tracking-widest transition-colors shadow-[0_0_10px_rgba(0,255,255,0.1)] hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] pointer-events-auto"
                  >
                    <Download size={16} />
                    Download Character Bible
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default CharacterCodex;
