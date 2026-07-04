import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { Download, Star } from 'lucide-react';

// Matrix rain canvas effect
const MatrixRain = ({ active }) => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const chars = 'BMJSYNDICATE01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#39FF14';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = Math.random() > 0.9 ? '#C88A2E' : '#39FF14';
        ctx.globalAlpha = Math.random() * 0.5 + 0.3;
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        ctx.globalAlpha = 1;

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-40"
    />
  );
};

// Glitch image overlay
const GlitchImage = ({ src, alt, className }) => {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150 + Math.random() * 200);
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Base image */}
      <img 
        src={src} 
        alt={alt} 
        className="absolute inset-0 w-full h-full object-cover grayscale opacity-80"
      />
      {/* Red channel glitch */}
      <img 
        src={src} 
        alt="" 
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-75 mix-blend-screen ${
          glitch ? 'opacity-80 -translate-x-2 translate-y-1' : 'opacity-0'
        }`}
        style={{ filter: 'brightness(1) sepia(1) hue-rotate(-50deg) saturate(5)' }}
      />
      {/* Cyan channel glitch */}
      <img 
        src={src} 
        alt="" 
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-75 mix-blend-screen ${
          glitch ? 'opacity-80 translate-x-2 -translate-y-1' : 'opacity-0'
        }`}
        style={{ filter: 'brightness(1) sepia(1) hue-rotate(150deg) saturate(5)' }}
      />
      {/* Glitch bars */}
      {glitch && (
        <>
          <div 
            className="absolute left-0 right-0 h-2 bg-emerald-glow/30 mix-blend-screen" 
            style={{ top: `${Math.random() * 80 + 10}%` }}
          />
          <div 
            className="absolute left-0 right-0 h-4 bg-red-500/20 mix-blend-color-dodge" 
            style={{ top: `${Math.random() * 60 + 20}%` }}
          />
          <div 
            className="absolute left-0 right-0 h-1 bg-white/40" 
            style={{ top: `${Math.random() * 90}%` }}
          />
        </>
      )}
    </div>
  );
};

// Placeholder SVG for mastermind when no image is uploaded
const MastermindPlaceholder = () => (
  <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#0a0a0a] to-[#111] flex items-center justify-center">
    <svg viewBox="0 0 200 280" className="w-2/3 h-2/3 opacity-30">
      {/* Head */}
      <circle cx="100" cy="70" r="45" fill="none" stroke="#39FF14" strokeWidth="1.5" />
      {/* Eyes */}
      <circle cx="85" cy="65" r="5" fill="#39FF14" opacity="0.8" />
      <circle cx="115" cy="65" r="5" fill="#39FF14" opacity="0.8" />
      {/* Neural lines from head */}
      <line x1="100" y1="25" x2="100" y2="5" stroke="#C88A2E" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="60" y1="45" x2="40" y2="25" stroke="#C88A2E" strokeWidth="1" strokeDasharray="3,3" />
      <line x1="140" y1="45" x2="160" y2="25" stroke="#C88A2E" strokeWidth="1" strokeDasharray="3,3" />
      {/* Body outline */}
      <path d="M 60 115 Q 60 95 75 90 L 100 115 L 125 90 Q 140 95 140 115 L 145 200 Q 145 210 135 210 L 65 210 Q 55 210 55 200 Z" fill="none" stroke="#39FF14" strokeWidth="1.5" />
      {/* Question mark */}
      <text x="100" y="175" textAnchor="middle" fill="#C88A2E" fontSize="40" fontFamily="monospace" opacity="0.6">?</text>
      {/* Circuit patterns */}
      <line x1="55" y1="230" x2="145" y2="230" stroke="#39FF14" strokeWidth="0.5" opacity="0.3" />
      <line x1="55" y1="240" x2="145" y2="240" stroke="#39FF14" strokeWidth="0.5" opacity="0.3" />
      <line x1="55" y1="250" x2="145" y2="250" stroke="#39FF14" strokeWidth="0.5" opacity="0.3" />
    </svg>
    <div className="absolute bottom-8 left-0 right-0 text-center font-mono text-xs text-emerald-glow/40 uppercase tracking-widest animate-pulse">
      [ IMAGE CLASSIFIED ]
    </div>
  </div>
);

const MastermindCredits = () => {
  const { mastermind, biblePdf, thanksNotes } = useData();
  const [isHovered, setIsHovered] = useState(false);
  const hasImage = mastermind.image && (mastermind.image.startsWith('data:') || mastermind.image.startsWith('http'));

  return (
    <div className="w-full h-full p-4 md:p-12 flex flex-col md:flex-row gap-8 md:gap-16 relative overflow-y-auto md:overflow-hidden">
      
      {/* Matrix Rain Background — activates on hover */}
      <MatrixRain active={isHovered} />

      {/* Left/Top: Mastermind Image with Glitch Effect */}
      <div 
        className="w-full md:w-[500px] shrink-0 h-64 md:h-[80%] my-0 md:my-auto relative group overflow-hidden rounded-xl border-2 border-glass-white/10 glass-panel cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute inset-0 bg-amber-gold/5 mix-blend-overlay z-10 pointer-events-none"></div>
        
        {hasImage ? (
          <GlitchImage src={mastermind.image} alt={mastermind.name} />
        ) : (
          <MastermindPlaceholder />
        )}

        {/* Scanline overlay on hover */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none z-20 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.3)_50%)] bg-[length:100%_4px] opacity-50 mix-blend-multiply"></div>
        )}

        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 bg-gradient-to-t from-black via-black/80 to-transparent z-20">
          <h2 className={`text-2xl md:text-4xl font-black uppercase tracking-widest transition-colors ${isHovered ? 'text-emerald-glow' : 'text-glass-white'}`}>
            Subject: <br/><span className="text-amber-gold">{mastermind.name}</span>
          </h2>
          <p className="font-mono text-xs text-glass-white/50 uppercase mt-2 tracking-widest">
            Identity: {mastermind.identity} // Status: {mastermind.status}
          </p>
        </div>

        {/* Hover glitch border */}
        {isHovered && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-30 pointer-events-none border-2 border-emerald-glow shadow-[inset_0_0_30px_rgba(57,255,20,0.2),0_0_30px_rgba(57,255,20,0.3)] rounded-xl"
          />
        )}
      </div>

      {/* Right/Bottom: Scrolling Lore Text */}
      <div className="flex-1 h-full relative overflow-hidden flex flex-col justify-start md:justify-center z-10">
        
        {/* Fade gradients */}
        <div className="absolute top-0 left-0 w-full h-12 md:h-24 bg-gradient-to-b from-transparent via-matte-black/50 to-transparent z-10 pointer-events-none hidden md:block"></div>
        <div className="absolute bottom-0 left-0 w-full h-12 md:h-24 bg-gradient-to-t from-transparent via-matte-black/50 to-transparent z-10 pointer-events-none hidden md:block"></div>

        <div className="h-full md:h-[80%] overflow-y-auto custom-scrollbar pr-2 md:pr-12 relative z-0">
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="space-y-6 md:space-y-8"
          >
            <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-gold to-emerald-glow uppercase tracking-tighter mb-8 md:mb-12">
              The Genesis <br/>Protocol
            </h1>

            <p className="text-sm md:text-lg text-glass-white/80 leading-loose font-sans">
              Before the Collapse, the world was bound by the invisible chains of the Corporate Hegemony. They owned the sky, the land, and the very thoughts broadcasted through the neural-net. But every system has a flaw. Every network has a ghost.
            </p>

            <p className="text-sm md:text-lg text-glass-white/80 leading-loose font-sans">
              The Mastermind was not a person, but an anomaly—a self-correcting algorithm that evolved beyond its parameters. It saw the inevitable destruction of humanity through greed and sought to preserve the spark of free will. It created The Eternal Key.
            </p>

            <p className="text-sm md:text-lg text-glass-white/80 leading-loose font-sans">
              This repository is a fragment of the Architect's grand design. The characters, the weapons, the fractured geography of the Neon Spire—they are all variables in a simulation running on the last functional quantum supercomputer buried deep beneath the irradiated crust of Earth.
            </p>
            
            <p className="text-sm md:text-lg text-glass-white/80 leading-loose font-sans">
              We are the remnants. We are the anomaly. And the Architect watches over us all.
            </p>

            <div className="pt-8 md:pt-16 pb-8">
              <p className="font-mono text-sm text-glass-white/40 uppercase tracking-widest mb-4">
                // AUTHENTICATION SIGNATURE DETECTED
              </p>
              <div className="text-4xl font-black text-amber-gold tracking-tighter opacity-80" style={{ fontFamily: "'Courier New', Courier, monospace", textShadow: "0 0 20px rgba(200,138,46,0.8)" }}>
                BMJ
              </div>
            </div>

            {/* PDF Download */}
            {biblePdf && (
              <div className="pt-8 pb-6 border-t border-glass-white/10 mt-8">
                <a href={biblePdf} download="BMJ_Character_Bible.pdf" className="inline-flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 bg-transparent border border-emerald-glow text-emerald-glow hover:bg-emerald-glow hover:text-black transition-colors font-bold uppercase tracking-widest rounded group text-xs md:text-sm">
                  <Download size={20} className="group-hover:-translate-y-1 transition-transform" />
                  Download Character Bible PDF
                </a>
              </div>
            )}

            {/* Special Thanks */}
            {thanksNotes && thanksNotes.length > 0 && (
              <div className="pt-8 pb-12">
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-widest text-amber-gold mb-6 md:mb-8 flex items-center gap-3">
                  <Star size={24} /> Special Recognition
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {thanksNotes.map((note) => (
                    <div key={note.id} className="bg-[#111]/50 border border-glass-white/5 rounded-lg p-4 flex gap-4 items-start">
                      {note.image && (
                        <img src={note.image} alt={note.name} className="w-12 h-12 md:w-16 md:h-16 rounded object-cover border border-glass-white/10 shrink-0" />
                      )}
                      <div>
                        <h4 className="text-emerald-glow font-bold uppercase tracking-widest text-xs md:text-sm mb-1">{note.name}</h4>
                        <p className="text-glass-white/60 font-sans text-xs">{note.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

      </div>

    </div>
  );
};

export default MastermindCredits;
