import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import { useData } from '../context/DataContext';

const ArmoryGrid = () => {
  const { weapons } = useData();
  const [selectedWeapon, setSelectedWeapon] = useState(null);
  const [viewMode, setViewMode] = useState('attachments'); // 'attachments' | 'variants'

  return (
    <div className="w-full h-full p-8 relative">
      <h2 className="text-3xl font-black uppercase tracking-widest text-glass-white mb-8">
        Armory <span className="text-amber-gold">Grid</span>
      </h2>

      {/* Masonry-style Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-max">
        {weapons.map((w, i) => (
          <motion.div
            key={w.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedWeapon(w)}
            className="glass-panel group cursor-pointer overflow-hidden rounded-xl h-64 relative border border-glass-white/5 hover:border-emerald-glow/50 transition-colors"
          >
            <img 
              src={w.image} 
              alt={w.name} 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity grayscale group-hover:grayscale-0 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-graphite via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <p className="text-xs font-mono text-emerald-glow tracking-widest uppercase mb-1">
                {'// '}{w.type}
              </p>
              <h3 className="text-xl font-black text-glass-white uppercase tracking-wide group-hover:text-amber-gold transition-colors">
                {w.name}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {selectedWeapon && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-matte-black/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-5xl h-[85vh] md:h-[80vh] glass-panel rounded-2xl flex flex-col md:flex-row overflow-hidden border border-amber-gold/20 shadow-[0_0_50px_rgba(200,138,46,0.1)] relative mt-8 md:mt-0"
            >
              <button 
                onClick={() => setSelectedWeapon(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 text-glass-white hover:text-emerald-glow transition-colors z-20 bg-dark-graphite/50 md:bg-transparent rounded-full p-1 md:p-0"
              >
                <X size={24} className="md:w-8 md:h-8" />
              </button>

              {/* Top/Left: Weapon Image */}
              <div className="w-full md:w-1/2 h-1/3 md:h-full relative bg-dark-graphite/50 border-b md:border-b-0 md:border-r border-glass-white/10 shrink-0">
                <img 
                  src={selectedWeapon.image} 
                  alt={selectedWeapon.name} 
                  className="w-full h-full object-cover opacity-70 mix-blend-screen"
                />
                <div className="absolute inset-0 bg-neural-grid opacity-20"></div>
              </div>

              {/* Bottom/Right: Stats & History */}
              <div className="w-full md:w-1/2 h-2/3 md:h-full p-6 md:p-12 flex flex-col overflow-y-auto custom-scrollbar relative">
                
                <h2 className="text-2xl md:text-4xl font-black uppercase tracking-widest text-glass-white mb-1 md:mb-2 mt-2 md:mt-0 pr-8">
                  {selectedWeapon.name}
                </h2>
                <div className="text-emerald-glow font-mono text-xs md:text-sm tracking-widest uppercase mb-4 md:mb-8 pb-4 border-b border-glass-white/10">
                  {selectedWeapon.type}
                </div>

                <div className="grid grid-cols-2 gap-4 md:gap-8 mb-6 md:mb-8">
                  <div>
                    <p className="text-[10px] md:text-xs text-glass-white/50 uppercase tracking-widest font-bold mb-1">Ammunition</p>
                    <p className="text-lg md:text-xl font-mono text-amber-gold">{selectedWeapon.ammo}</p>
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs text-glass-white/50 uppercase tracking-widest font-bold mb-1">Fire Rate</p>
                    <p className="text-lg md:text-xl font-mono text-amber-gold">{selectedWeapon.fireRate}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-[10px] md:text-xs text-glass-white/50 uppercase tracking-widest font-bold mb-1">Recoil Pattern</p>
                    <p className="text-base md:text-lg font-mono text-glass-white">{selectedWeapon.recoil}</p>
                  </div>
                </div>

                <div className="mb-8 flex-1">
                  <p className="text-xs text-glass-white/50 uppercase tracking-widest font-bold mb-2">Weapon History</p>
                  <p className="text-glass-white/80 leading-relaxed font-sans text-sm">
                    {selectedWeapon.history}
                  </p>
                </div>

                {/* Toggles for Attachments / Variants */}
                <div>
                  <div className="flex gap-4 mb-4 border-b border-glass-white/10 pb-2">
                    <button 
                      onClick={() => setViewMode('attachments')}
                      className={`text-sm uppercase tracking-widest font-bold ${viewMode === 'attachments' ? 'text-emerald-glow' : 'text-glass-white/40 hover:text-glass-white'}`}
                    >
                      Attachments
                    </button>
                    <button 
                      onClick={() => setViewMode('variants')}
                      className={`text-sm uppercase tracking-widest font-bold ${viewMode === 'variants' ? 'text-emerald-glow' : 'text-glass-white/40 hover:text-glass-white'}`}
                    >
                      Variants
                    </button>
                  </div>
                  <ul className="list-square list-inside text-sm font-mono text-glass-white/70">
                    {viewMode === 'attachments' 
                      ? selectedWeapon.attachments.map(att => <li key={att} className="mb-2">{att}</li>)
                      : <li className="text-amber-gold/70 italic">No variants currently unclassified.</li>
                    }
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ArmoryGrid;
