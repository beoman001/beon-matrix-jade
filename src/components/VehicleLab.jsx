import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '@google/model-viewer';
import { Settings, Zap, ShieldAlert, Cpu, ChevronLeft, ChevronRight } from 'lucide-react';
import { useData } from '../context/DataContext';

const VehicleLab = () => {
  const { vehicles } = useData();
  const [activeIdx, setActiveIdx] = useState(0);

  if (!vehicles || vehicles.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-glass-white/40 font-mono text-sm uppercase tracking-widest">
        No vehicles in registry. Admin must upload vehicle data.
      </div>
    );
  }

  const activeVehicle = vehicles[activeIdx] || vehicles[0];
  const hasMultiple = vehicles.length > 1;

  const prev = () => setActiveIdx(i => (i - 1 + vehicles.length) % vehicles.length);
  const next = () => setActiveIdx(i => (i + 1) % vehicles.length);

  const nameParts = (activeVehicle.name || 'Unknown Vehicle').split(' ');

  return (
    <div className="w-full h-full p-4 md:p-8 flex flex-col md:flex-row gap-4 md:gap-8 overflow-y-auto md:overflow-hidden">

      {/* Left Panel: Specs & Tech */}
      <div className="w-full md:w-96 flex flex-col gap-4 md:overflow-y-auto pr-0 md:pr-2 custom-scrollbar order-last md:order-first shrink-0 pb-8 md:pb-0">

        {/* Vehicle Selector */}
        {hasMultiple && (
          <div className="flex items-center justify-between bg-black/40 border border-emerald-glow/20 rounded-lg px-4 py-2">
            <button onClick={prev} className="text-emerald-glow hover:text-amber-gold transition-colors p-1">
              <ChevronLeft size={20} />
            </button>
            <span className="font-mono text-xs text-emerald-glow/70 uppercase tracking-widest">
              {activeIdx + 1} / {vehicles.length} — VEHICLES
            </span>
            <button onClick={next} className="text-emerald-glow hover:text-amber-gold transition-colors p-1">
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* Dot indicators */}
        {hasMultiple && (
          <div className="flex items-center justify-center gap-2">
            {vehicles.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === activeIdx ? 'bg-amber-gold shadow-[0_0_8px_rgba(200,138,46,0.8)] scale-125' : 'bg-glass-white/20 hover:bg-glass-white/40'}`}
              />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeVehicle.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-4"
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-widest text-glass-white">
                {nameParts[0]} <span className="text-emerald-glow">{nameParts.slice(1).join(' ')}</span>
              </h2>
              <p className="text-[10px] md:text-xs font-mono text-amber-gold uppercase tracking-widest border-b border-glass-white/10 pb-4 mt-2">
                {`// CLASS: ${activeVehicle.class || 'UNCLASSIFIED'}`}
              </p>
            </div>

            <div className="glass-panel p-4 md:p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <Cpu className="text-emerald-glow shrink-0" size={20} />
                <h3 className="font-bold tracking-widest uppercase text-xs md:text-sm">Quantum Core Drive</h3>
              </div>
              <p className="text-xs md:text-sm text-glass-white/70 leading-relaxed font-sans mb-4">
                {activeVehicle.description || 'No data available.'}
              </p>
              {activeVehicle.engineImg && (
                <div className="w-full h-20 md:h-24 bg-dark-graphite rounded border border-glass-white/5 relative overflow-hidden group">
                  <img src={activeVehicle.engineImg} alt="Engine Part" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity mix-blend-luminosity group-hover:mix-blend-normal" />
                  <div className="absolute inset-0 bg-emerald-glow/10 mix-blend-overlay group-hover:bg-transparent transition-colors"></div>
                </div>
              )}
            </div>

            <div className="glass-panel p-4 md:p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <ShieldAlert className="text-amber-gold shrink-0" size={20} />
                <h3 className="font-bold tracking-widest uppercase text-xs md:text-sm">Aegis Deflector Grid</h3>
              </div>
              <p className="text-xs md:text-sm text-glass-white/70 leading-relaxed font-sans mb-4">
                {activeVehicle.shieldDesc || 'No data available.'}
              </p>
              {activeVehicle.shieldImg && (
                <div className="w-full h-20 md:h-24 bg-dark-graphite rounded border border-glass-white/5 relative overflow-hidden group">
                  <img src={activeVehicle.shieldImg} alt="Shield Generator" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity mix-blend-luminosity group-hover:mix-blend-normal" />
                  <div className="absolute inset-0 bg-amber-gold/10 mix-blend-overlay group-hover:bg-transparent transition-colors"></div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Center Stage: Wireframe Holographic Display */}
      <div className="w-full h-64 md:h-auto md:flex-1 glass-panel rounded-xl flex items-center justify-center relative overflow-hidden border border-emerald-glow/20 shrink-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeVehicle.id + '_vis'}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            {activeVehicle.modelUrl ? (
              /* 3D Model Viewer */
              <div className="relative w-full h-full min-h-[300px]">
                <model-viewer
                  src={activeVehicle.modelUrl}
                  alt={activeVehicle.name}
                  auto-rotate
                  camera-controls
                  style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
                  exposure="1"
                ></model-viewer>
                {/* Holographic scanlines overlay */}
                <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(57,255,20,0.05)_2px,rgba(57,255,20,0.05)_4px)] pointer-events-none"></div>
              </div>
            ) : activeVehicle.image ? (
              /* Holographic 2D if an image is available */
              <div className="relative w-72 h-48 md:w-96 md:h-64">
                <img
                  src={activeVehicle.image}
                  alt={activeVehicle.name}
                  className="w-full h-full object-contain"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(57,255,20,0.6)) saturate(0.6) brightness(1.2)' }}
                />
                {/* Holographic scanlines */}
                <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(57,255,20,0.05)_2px,rgba(57,255,20,0.05)_4px)] pointer-events-none"></div>
              </div>
            ) : (
              /* CSS 3D Wireframe Box */
              <motion.div
                animate={{ rotateY: 360, rotateX: 15 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="relative w-32 h-32 md:w-64 md:h-64 transform-gpu"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="absolute inset-0 border border-emerald-glow shadow-[0_0_15px_rgba(57,255,20,0.5)] flex items-center justify-center bg-dark-graphite/20 backdrop-blur-sm text-xs md:text-sm font-mono" style={{ transform: 'translateZ(64px)' }}>FRONT</div>
                <div className="absolute inset-0 border border-emerald-glow shadow-[0_0_15px_rgba(57,255,20,0.5)] flex items-center justify-center bg-dark-graphite/20 backdrop-blur-sm text-xs md:text-sm font-mono" style={{ transform: 'translateZ(-64px) rotateY(180deg)' }}>BACK</div>
                <div className="absolute inset-0 border border-emerald-glow shadow-[0_0_15px_rgba(57,255,20,0.5)] flex items-center justify-center bg-dark-graphite/20 backdrop-blur-sm text-xs md:text-sm font-mono" style={{ transform: 'translateX(64px) rotateY(90deg)' }}>RIGHT</div>
                <div className="absolute inset-0 border border-emerald-glow shadow-[0_0_15px_rgba(57,255,20,0.5)] flex items-center justify-center bg-dark-graphite/20 backdrop-blur-sm text-xs md:text-sm font-mono" style={{ transform: 'translateX(-64px) rotateY(-90deg)' }}>LEFT</div>
                <div className="absolute inset-0 border border-emerald-glow shadow-[0_0_15px_rgba(57,255,20,0.5)] flex items-center justify-center bg-dark-graphite/20 backdrop-blur-sm text-xs md:text-sm font-mono" style={{ transform: 'translateY(-64px) rotateX(90deg)' }}>TOP</div>
                <div className="absolute inset-0 border border-emerald-glow shadow-[0_0_15px_rgba(57,255,20,0.5)] flex items-center justify-center bg-dark-graphite/20 backdrop-blur-sm text-xs md:text-sm font-mono" style={{ transform: 'translateY(64px) rotateX(-90deg)' }}>BOTTOM</div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* HUD Overlays */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 text-emerald-glow font-mono text-[10px] md:text-xs animate-pulse pointer-events-none z-20">
          SIMULATION ACTIVE<br />
          RENDER: WIREFRAME_V2<br />
          {hasMultiple && <span className="text-amber-gold/70">UNIT: {activeIdx + 1}/{vehicles.length}</span>}
        </div>

        <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 flex gap-2 z-20">
          <button className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-glass-white/20 flex items-center justify-center hover:bg-glass-white/10 transition-colors">
            <Settings size={14} />
          </button>
          <button className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-glass-white/20 flex items-center justify-center hover:bg-glass-white/10 transition-colors">
            <Zap size={14} />
          </button>
        </div>

        {/* Navigation arrows on viewer (mobile-friendly) */}
        {hasMultiple && (
          <>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 border border-emerald-glow/30 flex items-center justify-center text-emerald-glow hover:border-amber-gold hover:text-amber-gold transition-all">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 border border-emerald-glow/30 flex items-center justify-center text-emerald-glow hover:border-amber-gold hover:text-amber-gold transition-all">
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default VehicleLab;
