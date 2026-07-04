import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Search, Clock, Camera, Radio, Video, Eye, Image as ImageIcon } from 'lucide-react';
import { useData } from '../context/DataContext';

// CCTV Camera overlay
const CCTVOverlay = ({ label }) => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {/* Corner brackets */}
      <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-emerald-glow/60"></div>
      <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-emerald-glow/60"></div>
      <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-emerald-glow/60"></div>
      <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-emerald-glow/60"></div>
      
      {/* Top bar */}
      <div className="absolute top-3 left-8 right-8 flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <Camera size={10} className="text-red-500" />
          <span className="text-[8px] md:text-[9px] font-mono text-emerald-glow/80 uppercase">{label}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-[8px] md:text-[9px] font-mono text-red-500/80">REC</span>
        </div>
      </div>
      
      {/* Bottom bar */}
      <div className="absolute bottom-3 left-8 right-8 flex justify-between">
        <span className="text-[8px] font-mono text-emerald-glow/50">{time.toLocaleTimeString('en-US', { hour12: false })}</span>
        <span className="text-[8px] font-mono text-emerald-glow/50">BMJ_SURVEILLANCE</span>
      </div>

      {/* Scanline */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="w-full h-[2px] bg-emerald-glow/60 cctv-scanline"></div>
      </div>
    </div>
  );
};

// Media display with CCTV overlay
const MediaDisplay = ({ item, className }) => {
  const hasMedia = item.image && (item.image.startsWith('data:') || item.image.startsWith('http'));
  
  if (!hasMedia) {
    return (
      <div className={`bg-[#0a0a0a] flex items-center justify-center relative ${className}`}>
        <CCTVOverlay label={`CAM_${item.id?.toUpperCase()}`} />
        <div className="text-center z-10">
          <ImageIcon size={32} className="text-glass-white/10 mx-auto mb-2" />
          <span className="text-[10px] font-mono text-glass-white/20 uppercase">No Feed Available</span>
        </div>
      </div>
    );
  }
  
  if (item.mediaType === 'video' && item.image) {
    return (
      <div className={`bg-[#0a0a0a] relative ${className}`}>
        <CCTVOverlay label={`CAM_${item.id?.toUpperCase()}`} />
        <video src={item.image} className="w-full h-full object-cover opacity-70" controls muted loop />
      </div>
    );
  }
  
  return (
    <div className={`bg-[#0a0a0a] relative overflow-hidden group ${className}`}>
      <CCTVOverlay label={`CAM_${item.id?.toUpperCase()}`} />
      <img 
        src={item.image} alt={item.title || item.name} 
        className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-500" 
      />
      <div className="absolute inset-0 bg-emerald-glow/5 mix-blend-overlay pointer-events-none"></div>
    </div>
  );
};

const MapNodeView = ({ locations, statusColor }) => {
  const { mapBg } = useData();
  const [selectedLoc, setSelectedLoc] = useState(null);

  // Generate deterministic but scattered positions for nodes based on index
  const getNodeStyle = (loc, index, total) => {
    if (loc.mapX !== undefined && loc.mapY !== undefined) {
      return { left: `${loc.mapX}%`, top: `${loc.mapY}%` };
    }
    // Fallback: Basic ring layout
    const angle = (index / total) * Math.PI * 2;
    const radius = 30 + (index % 3) * 10;
    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle);
    return { left: `${x}%`, top: `${y}%` };
  };

  return (
    <div className="w-full h-[60vh] md:h-full relative overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        {mapBg ? (
          <img src={mapBg} alt="Map Background" className="w-full h-full object-cover" />
        ) : (
          <div 
            className="w-full h-full" 
            style={{ 
              backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'invert(1) sepia(1) hue-rotate(80deg) saturate(3) brightness(0.5)'
            }}
          />
        )}
      </div>

      {/* SVG connecting lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" style={{ filter: 'drop-shadow(0 0 4px rgba(57,255,20,0.5))' }}>
        {locations.map((loc, i) => {
          if (i === 0) return null; // Connect to previous node to form a web
          const prev = getNodeStyle(locations[i - 1], i - 1, locations.length);
          const curr = getNodeStyle(loc, i, locations.length);
          return (
            <line 
              key={`line-${i}`}
              x1={prev.left} y1={prev.top} 
              x2={curr.left} y2={curr.top} 
              stroke="#39FF14" strokeWidth="1" strokeDasharray="4 4"
            />
          );
        })}
        {/* Connect last to first */}
        {locations.length > 2 && (
          <line 
            x1={getNodeStyle(locations[locations.length - 1], locations.length - 1, locations.length).left} 
            y1={getNodeStyle(locations[locations.length - 1], locations.length - 1, locations.length).top} 
            x2={getNodeStyle(locations[0], 0, locations.length).left} 
            y2={getNodeStyle(locations[0], 0, locations.length).top} 
            stroke="#39FF14" strokeWidth="1" strokeDasharray="4 4"
          />
        )}
      </svg>

      {/* Render Nodes */}
      {locations.map((loc, i) => {
        const pos = getNodeStyle(loc, i, locations.length);
        const isSelected = selectedLoc?.id === loc.id;
        return (
          <motion.button
            key={loc.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedLoc(loc)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group z-10"
            style={pos}
          >
            <div className={`p-1.5 md:p-2 rounded-full border-2 bg-[#050505] flex items-center justify-center transition-all ${isSelected ? 'border-amber-gold shadow-[0_0_15px_rgba(200,138,46,0.8)] scale-125' : 'border-emerald-glow hover:border-amber-gold hover:shadow-[0_0_15px_rgba(57,255,20,0.5)]'}`}>
              <Camera size={14} className={`transition-colors ${isSelected ? 'text-amber-gold' : 'text-emerald-glow group-hover:text-amber-gold'}`} />
            </div>
            
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-max pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-black/80 border border-emerald-glow/30 px-2 py-1 rounded text-[9px] md:text-[10px] font-mono text-emerald-glow uppercase backdrop-blur shadow-lg">
                {loc.name}
              </div>
            </div>
          </motion.button>
        );
      })}

      {/* Side Panel for Selected Location */}
      <AnimatePresence>
        {selectedLoc && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="absolute top-0 right-0 bottom-0 w-full md:w-80 bg-black/90 backdrop-blur-xl border-l border-emerald-glow/30 z-20 flex flex-col p-4 shadow-[-20px_0_50px_rgba(0,0,0,0.8)]"
          >
            <button 
              onClick={() => setSelectedLoc(null)}
              className="absolute top-4 right-4 text-emerald-glow/50 hover:text-amber-gold font-mono text-xs uppercase tracking-widest"
            >
              [ CLOSE ]
            </button>
            
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-widest text-glass-white mt-8 mb-1">
              {selectedLoc.name}
            </h3>
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-glass-white/10">
              <span className="text-[10px] font-mono text-amber-gold/70">{selectedLoc.sector}</span>
              <span className={`px-2 py-0.5 text-[9px] md:text-[10px] font-mono font-bold uppercase border rounded ${statusColor[selectedLoc.status] || statusColor['UNKNOWN']}`}>
                {selectedLoc.status}
              </span>
            </div>

            <div className="w-full h-40 md:h-48 relative border border-emerald-glow/20 rounded overflow-hidden shrink-0 mb-4">
              <MediaDisplay item={selectedLoc} className="w-full h-full" />
            </div>

            <p className="text-xs text-glass-white/70 leading-relaxed font-sans mb-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
              {selectedLoc.description}
            </p>

            <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-glow/50 border-t border-glass-white/10 pt-4 shrink-0">
              <MapPin size={10} />
              <span>COORDS: {selectedLoc.coords}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- INDRUS Satellite Tracker Component ---
const IndrusTracker = () => {
  return (
    <div className="w-full min-h-screen md:min-h-0 md:h-full relative overflow-hidden flex items-center justify-center bg-[#020202] pb-24 md:pb-0 pt-16 md:pt-0">
      {/* CCTV Overlay for the whole tracker */}
      <CCTVOverlay label="INDRUS_ORBITAL_CAM" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-10" />

      <div className="flex flex-col md:flex-row items-center gap-12 z-20 w-full max-w-5xl px-4 md:px-12">
        {/* Left: Data Readouts */}
        <div className="w-full md:w-1/3 space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-widest text-amber-gold mb-1">INDRUS</h2>
            <p className="text-[9px] md:text-[10px] font-mono text-emerald-glow tracking-[0.2em]">JOINT INDO-RUSSIAN ORBITAL PLATFORM</p>
          </div>
          <div className="space-y-4 font-mono text-xs text-glass-white/70">
            <div className="flex justify-between border-b border-glass-white/10 pb-1">
              <span className="text-emerald-glow/50 uppercase">Altitude</span>
              <span className="text-amber-gold">408.5 km (LEO)</span>
            </div>
            <div className="flex justify-between border-b border-glass-white/10 pb-1">
              <span className="text-emerald-glow/50 uppercase">Velocity</span>
              <span className="text-amber-gold">27,580 km/h</span>
            </div>
            <div className="flex justify-between border-b border-glass-white/10 pb-1">
              <span className="text-emerald-glow/50 uppercase">Primary Payload</span>
              <span className="text-amber-gold">Classified [BMJ-001]</span>
            </div>
            <div className="flex justify-between border-b border-glass-white/10 pb-1">
              <span className="text-emerald-glow/50 uppercase">Signal Uplink</span>
              <span className="text-emerald-glow animate-pulse">ESTABLISHED</span>
            </div>
          </div>
          <p className="text-[10px] text-glass-white/40 leading-relaxed uppercase tracking-wider text-justify border border-emerald-glow/10 p-3 bg-[#0a0a0a]/50 rounded">
            Constructed in secrecy by allied factions before the Great Collapse. INDRUS provides the syndicate with vital geospacial intelligence and impenetrable communication relays, immune to Aegis Core jamming protocols.
          </p>
        </div>

        {/* Right: CSS Spinning Globe & Radar */}
        <div className="w-full md:w-2/3 flex items-center justify-center relative">
          
          {/* Radar Sweep Background */}
          <div className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] border border-emerald-glow/20 rounded-full flex items-center justify-center opacity-30">
            <div className="absolute inset-0 rounded-full border border-emerald-glow/10 scale-75"></div>
            <div className="absolute inset-0 rounded-full border border-emerald-glow/5 scale-50"></div>
            {/* Radar scanner line */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 w-1/2 h-0.5 bg-gradient-to-r from-emerald-glow/80 to-transparent origin-left"
            />
          </div>

          {/* The CSS Globe */}
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full shadow-[0_0_50px_rgba(57,255,20,0.2),inset_0_0_30px_rgba(0,0,0,0.9)] overflow-hidden bg-[#001100]">
            {/* Realistic Earth Map overlay */}
            <motion.div 
              animate={{ backgroundPositionX: ['0%', '200%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 opacity-80"
              style={{
                backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")',
                backgroundSize: '200% 100%',
                backgroundRepeat: 'repeat-x',
                filter: 'invert(1) sepia(1) hue-rotate(80deg) saturate(5) brightness(0.8)'
              }}
            />
            {/* Globe lighting / shadow curve */}
            <div className="absolute inset-0 rounded-full shadow-[inset_-30px_-30px_40px_rgba(0,0,0,0.9)]" />
          </div>

          {/* Target Reticle Overlay */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="w-64 h-64 border border-amber-gold/20 rounded-full" />
            <div className="absolute w-8 h-8 border-t border-l border-amber-gold top-1/2 left-1/2 -translate-x-[140px] -translate-y-[140px]" />
            <div className="absolute w-8 h-8 border-t border-r border-amber-gold top-1/2 left-1/2 translate-x-[108px] -translate-y-[140px]" />
            <div className="absolute w-8 h-8 border-b border-l border-amber-gold top-1/2 left-1/2 -translate-x-[140px] translate-y-[108px]" />
            <div className="absolute w-8 h-8 border-b border-r border-amber-gold top-1/2 left-1/2 translate-x-[108px] translate-y-[108px]" />
            {/* Satellite marker */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute w-[300px] h-[300px]"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_10px_rgba(255,0,0,0.8)]" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ArchiveLore = () => {
  const { lore, locations, timeline } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('timeline');

  const filteredLore = lore.filter(entry => 
    entry.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    entry.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusColor = {
    'CONTESTED': 'text-amber-gold border-amber-gold/30',
    'HOSTILE': 'text-red-500 border-red-500/30',
    'SECURED': 'text-emerald-glow border-emerald-glow/30',
    'UNKNOWN': 'text-glass-white/50 border-glass-white/20',
  };

  return (
    <div className="w-full h-full flex flex-col p-4 md:p-8 overflow-hidden">
      
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 md:gap-4 mb-4 md:mb-6 border-b border-glass-white/10 pb-4 shrink-0">
        <div className="flex items-center gap-3">
          <Eye size={24} className="text-emerald-glow" />
          <h2 className="text-xl md:text-3xl font-black uppercase tracking-widest text-glass-white">
            Archive <span className="text-amber-gold">& Lore</span>
          </h2>
        </div>
        
        <div className="flex gap-1 md:gap-2 w-full md:w-auto overflow-x-auto pr-20 md:pr-24 pb-2 md:pb-0 hide-scrollbar">
          {[
            { id: 'timeline', label: 'Timeline', icon: Clock },
            { id: 'database', label: 'Database', icon: Search },
            { id: 'map', label: 'Global Map', icon: MapPin },
            { id: 'indrus', label: 'Indrus Tracker', icon: Radio },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 md:px-5 py-2 rounded font-bold uppercase tracking-widest text-[10px] md:text-xs transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-emerald-glow text-matte-black shadow-[0_0_15px_rgba(57,255,20,0.3)]' 
                    : 'text-glass-white/50 hover:bg-glass-white/5 hover:text-glass-white'
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* GRAND TIMELINE VIEW */}
      {activeTab === 'timeline' && (
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
          <div className="relative py-8 pl-8 md:pl-16">
            <div className="absolute left-3 md:left-7 top-0 bottom-0 w-[2px] timeline-connector"></div>

            {timeline.map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.15 }}
                className="relative mb-8 md:mb-12 group"
              >
                <div className="absolute -left-5 md:-left-9 top-1 w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#0a0a0a] border-2 border-emerald-glow flex items-center justify-center group-hover:border-amber-gold group-hover:shadow-[0_0_15px_rgba(200,138,46,0.5)] transition-all z-10">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-glow group-hover:bg-amber-gold transition-colors"></div>
                </div>

                <div className="inline-block px-3 py-1 bg-emerald-glow/10 border border-emerald-glow/30 rounded font-mono text-emerald-glow text-xs md:text-sm font-bold mb-3 group-hover:bg-emerald-glow/20 transition-colors">
                  {event.year}
                </div>

                <div className="glass-panel p-4 md:p-6 rounded-xl border-l-4 border-l-amber-gold/50 group-hover:border-l-amber-gold transition-colors">
                  <h3 className="text-lg md:text-xl font-black uppercase tracking-widest text-glass-white mb-2 group-hover:text-amber-gold transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs md:text-sm text-glass-white/70 leading-relaxed font-sans">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))}

            <div className="absolute -left-5 md:-left-9 bottom-0 w-4 h-4 md:w-5 md:h-5 rounded-full bg-amber-gold/20 border-2 border-amber-gold flex items-center justify-center">
              <Radio size={8} className="text-amber-gold" />
            </div>
          </div>
        </div>
      )}

      {/* Map View */}
      <AnimatePresence mode="wait">
        {activeTab === 'map' && (
          <motion.div
            key="map"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full relative bg-[#050505] rounded-xl border border-glass-white/10 flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />
            <MapNodeView locations={locations} statusColor={statusColor} />
          </motion.div>
        )}
        
        {/* Indrus Tracker View */}
        {activeTab === 'indrus' && (
          <motion.div
            key="indrus"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full"
          >
            <IndrusTracker />
          </motion.div>
        )}
      </AnimatePresence>

      {/* DATABASE / INTEL VIEW */}
      {activeTab === 'database' && (
        <div className="flex flex-col h-full overflow-hidden">
          <div className="relative mb-4 md:mb-6 shrink-0 w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-glass-white/40" size={18} />
            <input 
              type="text" 
              placeholder="Query Classified Database..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-dark-graphite border border-glass-white/20 rounded pl-11 pr-4 py-3 text-glass-white font-mono text-sm focus:outline-none focus:border-amber-gold transition-colors"
            />
          </div>

          {/* Results List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-4 md:gap-6 pr-2 md:pr-4">
            {filteredLore.map((entry, idx) => (
              <motion.div 
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-4 md:p-6 rounded-xl flex flex-col md:flex-row gap-4 md:gap-6 border-l-4 border-l-amber-gold group"
              >
                {/* Media with CCTV */}
                <div className="w-full md:w-64 h-40 md:h-48 shrink-0 rounded overflow-hidden relative border border-glass-white/10">
                  <MediaDisplay item={entry} className="w-full h-full" />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col min-w-0">
                  <div className="flex flex-col md:flex-row justify-between items-start mb-3 gap-2">
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-widest text-glass-white">
                      {entry.title}
                    </h3>
                    <span className="px-3 py-1 bg-dark-graphite text-[10px] md:text-xs font-mono text-emerald-glow rounded border border-emerald-glow/20 uppercase tracking-widest shrink-0">
                      {entry.category}
                    </span>
                  </div>
                  
                  <div className="text-glass-white/70 font-sans text-xs md:text-sm leading-loose whitespace-pre-wrap flex-1">
                    {entry.content}
                  </div>

                  {/* Media type badge */}
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-glass-white/5">
                    {entry.mediaType === 'video' ? (
                      <Video size={12} className="text-amber-gold" />
                    ) : (
                      <Camera size={12} className="text-emerald-glow" />
                    )}
                    <span className="text-[10px] font-mono text-glass-white/30 uppercase">
                      {entry.mediaType === 'video' ? 'Video Intel' : 'Photo Intel'} &mdash; {entry.id?.toUpperCase()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ArchiveLore;
