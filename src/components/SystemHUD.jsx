import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle, Wifi, Activity, Shield, Radio, Eye } from 'lucide-react';

const SystemHUD = () => {
  const [time, setTime] = useState(new Date());
  const [threatLevel, setThreatLevel] = useState('MODERATE');
  const [networkPulse, setNetworkPulse] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const levels = ['LOW', 'MODERATE', 'ELEVATED', 'HIGH', 'CRITICAL'];
    const interval = setInterval(() => {
      setThreatLevel(levels[Math.floor(Math.random() * levels.length)]);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const pulse = setInterval(() => {
      setNetworkPulse(prev => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(pulse);
  }, []);

  const threatColor = {
    'LOW': 'text-emerald-glow',
    'MODERATE': 'text-amber-gold',
    'ELEVATED': 'text-orange-500',
    'HIGH': 'text-red-500',
    'CRITICAL': 'text-red-600 animate-pulse',
  };

  const formatTime = (d) => {
    return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (d) => {
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }).toUpperCase();
  };

  // Simple sine wave for network activity
  const wavePoints = Array.from({ length: 40 }, (_, i) => {
    const x = (i / 39) * 120;
    const y = 12 + Math.sin((i + networkPulse) * 0.3) * 8 + Math.sin((i + networkPulse) * 0.7) * 3;
    return `${x},${y}`;
  }).join(' ');

  return (
    <motion.div 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="w-full h-10 md:h-12 bg-[#080808]/90 backdrop-blur-xl border-b border-emerald-glow/10 flex items-center justify-between px-3 md:px-6 gap-2 md:gap-6 shrink-0 z-50 relative overflow-hidden"
    >
      {/* Subtle scanline */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[length:100%_2px] pointer-events-none"></div>

      {/* Left: Clock */}
      <div className="flex items-center gap-2 md:gap-3 shrink-0 relative z-10">
        <Clock size={14} className="text-emerald-glow hidden md:block" />
        <div className="font-mono text-[10px] md:text-xs">
          <span className="text-emerald-glow font-bold">{formatTime(time)}</span>
          <span className="text-glass-white/30 ml-2 hidden md:inline">{formatDate(time)}</span>
        </div>
      </div>

      {/* Center: Threat Level */}
      <div className="flex items-center gap-2 md:gap-3 relative z-10">
        <AlertTriangle size={12} className={threatColor[threatLevel]} />
        <span className={`font-mono text-[9px] md:text-[11px] font-bold uppercase tracking-widest ${threatColor[threatLevel]}`}>
          <span className="hidden md:inline">THREAT: </span>{threatLevel}
        </span>
      </div>

      {/* Right: Network Activity */}
      <div className="flex items-center gap-2 md:gap-4 relative z-10">
        {/* Mini waveform */}
        <div className="hidden md:block">
          <svg width="120" height="24" className="opacity-60">
            <polyline
              fill="none"
              stroke="#39FF14"
              strokeWidth="1.5"
              points={wavePoints}
            />
          </svg>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <Wifi size={12} className="text-emerald-glow" />
          <span className="font-mono text-[9px] md:text-[10px] text-glass-white/40 hidden md:inline">ENCRYPTED</span>
        </div>

        <div className="flex items-center gap-1">
          <Eye size={12} className="text-amber-gold/60" />
          <span className="font-mono text-[9px] md:text-[10px] text-glass-white/40 hidden lg:inline">SURVEILLANCE ACTIVE</span>
        </div>
      </div>
    </motion.div>
  );
};

export default SystemHUD;
