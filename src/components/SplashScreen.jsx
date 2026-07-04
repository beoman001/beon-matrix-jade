import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, Shield, Radio } from 'lucide-react';

const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';

const GlitchText = ({ text, className }) => {
  const [displayed, setDisplayed] = useState('');
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    let iteration = 0;
    const maxIterations = 3;
    
    const interval = setInterval(() => {
      setDisplayed(
        text.split('').map((char, idx) => {
          if (idx < i) return char;
          return glitchChars[Math.floor(Math.random() * glitchChars.length)];
        }).join('')
      );

      if (iteration >= maxIterations) {
        i++;
        iteration = 0;
      }
      iteration++;

      if (i > text.length) {
        clearInterval(interval);
        setDisplayed(text);
        setComplete(true);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return <span className={`${className} ${complete ? '' : 'text-emerald-glow'}`}>{displayed}</span>;
};

const SplashScreen = ({ onComplete }) => {
  const [phase, setPhase] = useState(0); // 0=boot, 1=scan, 2=granted, 3=exit
  const [bootLines, setBootLines] = useState([]);

  const bootSequence = [
    '> INITIATING BMJ (BEON MATRIX JADE) SYNDICATE MAINFRAME...',
    '> BYPASSING SECURITY PROTOCOLS...',
    '> SCANNING BIOMETRIC SIGNATURES...',
    '> ESTABLISHING ENCRYPTED UPLINK...',
    '> DECRYPTING CLASSIFIED ARCHIVES...',
    '> FIREWALL STATUS: [████████████] ACTIVE',
    '> THREAT MATRIX: CALIBRATING...',
    '> QUANTUM ENTANGLEMENT: STABLE',
    '> STATUS: ALL SYSTEMS NOMINAL',
  ];

  useEffect(() => {
    let lineIdx = 0;
    const lineTimer = setInterval(() => {
      if (lineIdx < bootSequence.length) {
        setBootLines(prev => [...prev, bootSequence[lineIdx]]);
        lineIdx++;
      } else {
        clearInterval(lineTimer);
        setTimeout(() => setPhase(1), 400);
      }
    }, 250);

    return () => clearInterval(lineTimer);
  }, []);

  useEffect(() => {
    if (phase === 1) {
      setTimeout(() => setPhase(2), 1200);
    }
    if (phase === 2) {
      setTimeout(() => setPhase(3), 1800);
    }
    if (phase === 3) {
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 800);
    }
  }, [phase, onComplete]);

  return (
    <motion.div
      className="w-full h-screen flex flex-col items-center justify-center bg-[#020202] relative overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-30 opacity-30"></div>

      {/* Neural grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.04)_1px,transparent_1px)] bg-[size:30px_30px]"></div>

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.06)_0%,transparent_60%)]"></div>

      {/* Boot sequence terminal */}
      {phase < 2 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-8 left-8 md:top-12 md:left-12 z-20 max-w-lg"
        >
          <div className="font-mono text-[10px] md:text-xs text-emerald-glow/80 space-y-1">
            {bootLines.map((line, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
              >
                {line}
              </motion.div>
            ))}
            {phase === 0 && (
              <span className="inline-block w-2 h-4 bg-emerald-glow animate-pulse ml-1"></span>
            )}
          </div>
        </motion.div>
      )}

      {/* Center content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="flex flex-col items-center gap-6 md:gap-8 relative z-10"
      >
        {/* Animated logo */}
        <div className="relative">
          <motion.div 
            animate={phase >= 1 ? { 
              boxShadow: ['0 0 30px rgba(57,255,20,0.2)', '0 0 80px rgba(57,255,20,0.6)', '0 0 30px rgba(57,255,20,0.2)'],
              borderColor: ['rgba(57,255,20,0.3)', 'rgba(57,255,20,0.8)', 'rgba(57,255,20,0.3)']
            } : {}}
            transition={{ duration: 1.5, repeat: phase === 1 ? Infinity : 0 }}
            className="w-36 h-36 md:w-48 md:h-48 rounded-full border-2 border-dark-graphite flex items-center justify-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-glow/20 opacity-50"></div>
            
            {phase < 2 ? (
              <Fingerprint size={70} className="text-emerald-glow animate-pulse" strokeWidth={1} />
            ) : (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 10 }}
              >
                <Shield size={70} className="text-amber-gold drop-shadow-[0_0_20px_rgba(200,138,46,0.8)]" strokeWidth={1.5} />
              </motion.div>
            )}
          </motion.div>

          {/* Orbiting ring */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[-12px] border border-dashed border-emerald-glow/20 rounded-full pointer-events-none"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-emerald-glow rounded-full shadow-[0_0_10px_rgba(57,255,20,0.8)]"></div>
          </motion.div>
        </div>
        
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-black tracking-[0.2em] md:tracking-[0.3em] text-glass-white uppercase">
            <GlitchText text="BMJ" className="text-amber-gold" />{' '}
            <GlitchText text="Systems" className="text-glass-white" />
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="font-mono text-[10px] md:text-xs text-emerald-glow/60 uppercase tracking-[0.3em] mt-3"
          >
            The Eternal Key Project // v2.4.99
          </motion.p>
        </div>

        {/* Loading bar */}
        <div className="w-64 md:w-80 h-1 bg-dark-graphite rounded-full overflow-hidden mt-4 md:mt-8 relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 3.5, ease: "anticipate" }}
            className="h-full bg-emerald-glow shadow-[0_0_10px_rgba(57,255,20,0.8)]"
          />
        </div>

        {/* Status text */}
        <motion.div
          className="text-center"
        >
          {phase === 0 && (
            <p className="text-sm font-mono text-glass-white/60 uppercase tracking-widest h-6 flex items-center gap-2 justify-center">
              <Radio size={12} className="animate-pulse" /> BOOTING SUBSYSTEMS...
            </p>
          )}
          {phase === 1 && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.5, 1] }}
              transition={{ duration: 0.5 }}
              className="text-sm font-mono text-amber-gold uppercase tracking-widest h-6"
            >
              BIOMETRIC SCAN IN PROGRESS...
            </motion.p>
          )}
          {phase >= 2 && (
            <motion.p 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-lg md:text-xl font-black text-emerald-glow uppercase tracking-widest h-6 drop-shadow-[0_0_15px_rgba(57,255,20,0.8)]"
            >
              ✓ ACCESS GRANTED
            </motion.p>
          )}
        </motion.div>
      </motion.div>

      {/* Bottom decorative elements */}
      <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 font-mono text-[9px] md:text-[10px] text-glass-white/20 z-20">
        <p>MAINFRAME: OMEGA-7</p>
        <p>ENCRYPTION: AES-512 QUANTUM</p>
        <p>NODE: {Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
      </div>
      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 font-mono text-[9px] md:text-[10px] text-glass-white/20 z-20 text-right">
        <p>LAT: 28.6139° N</p>
        <p>LON: 77.2090° E</p>
        <p>ALT: CLASSIFIED</p>
      </div>
    </motion.div>
  );
};

export default SplashScreen;
