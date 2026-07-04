import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import MainDashboard from './components/MainDashboard';
import AdminGateway from './components/AdminGateway';
import { Volume2, VolumeX } from 'lucide-react';
import { DataProvider, useData } from './context/DataContext';

function AppContent() {
  const [view, setView] = useState('splash');
  const [isGlitching, setIsGlitching] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const { globalAudioUrl } = useData();
  const audioRef = useRef(null);

  // Setup Global Audio — use a ref so the same element persists
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
    }
    const audio = new Audio(globalAudioUrl);
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;

    // If audio is currently enabled, start playing
    if (audioEnabled) {
      audio.play().catch(() => {
        // Browser blocks autoplay — we'll start on first click
        const unlock = () => {
          if (audioRef.current && audioEnabled) {
            audioRef.current.play().catch(() => {});
          }
          document.removeEventListener('click', unlock);
        };
        document.addEventListener('click', unlock);
      });
    }

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [globalAudioUrl]);

  // Toggle mute/unmute — this is the core fix
  const toggleAudio = useCallback(() => {
    setAudioEnabled(prev => {
      const next = !prev;
      if (audioRef.current) {
        if (next) {
          audioRef.current.play().catch(() => {});
        } else {
          audioRef.current.pause();
        }
      }
      return next;
    });
  }, []);

  // Access Granted sound when splash finishes
  useEffect(() => {
    if (view === 'main') {
      const sfx = new Audio('https://www.soundjay.com/misc/sounds/success-1.mp3');
      sfx.volume = 0.5;
      sfx.play().catch(() => {});
    }
  }, [view]);

  // Global keystroke listener for "859051"
  useEffect(() => {
    let keyBuffer = '';
    const secretCode = '859051';

    const handleKeyDown = (e) => {
      if (e.key.length === 1) {
        keyBuffer += e.key;
        if (keyBuffer.length > secretCode.length) {
          keyBuffer = keyBuffer.slice(-secretCode.length);
        }
        if (keyBuffer === secretCode && view !== 'admin') {
          triggerAdminGlitch();
          keyBuffer = '';
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [view]);

  const triggerAdminGlitch = () => {
    setIsGlitching(true);
    setTimeout(() => {
      setView('admin');
      setIsGlitching(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-matte-black text-glass-white font-sans overflow-hidden bg-neural-grid selection:bg-emerald-glow selection:text-matte-black">
      
      {/* Audio Toggle — rendered directly, NOT as a sub-component */}
      {view !== 'admin' && (
        <button 
          onClick={toggleAudio}
          className="fixed top-20 right-6 z-[999] text-amber-gold hover:text-emerald-glow transition-colors duration-300 flex items-center gap-2 group bg-[#050505]/80 p-2 rounded-full border border-amber-gold/30 hover:border-emerald-glow/50 backdrop-blur-md"
        >
          <div className="relative">
            {audioEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            {audioEnabled && (
              <span className="absolute -inset-2 rounded-full border border-emerald-glow animate-ping opacity-75"></span>
            )}
          </div>
          <span className="uppercase tracking-widest text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap overflow-hidden">
            {audioEnabled ? 'SYS_AUDIO_ON' : 'SYS_AUDIO_OFF'}
          </span>
        </button>
      )}

      <AnimatePresence mode="wait">
        {view === 'splash' && (
          <SplashScreen key="splash" onComplete={() => setView('main')} />
        )}
        
        {view === 'main' && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
            className="w-full h-screen"
          >
            <MainDashboard />
          </motion.div>
        )}

        {view === 'admin' && (
          <motion.div
            key="admin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full h-screen"
          >
            <AdminGateway />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Glitch Overlay */}
      <AnimatePresence>
        {isGlitching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 1, 0.8, 1, 0],
              x: [0, -10, 10, -5, 5, 0],
              filter: [
                'hue-rotate(0deg)',
                'hue-rotate(90deg) contrast(200%)',
                'hue-rotate(180deg) saturate(300%)',
                'hue-rotate(270deg)',
                'hue-rotate(0deg)'
              ]
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 1.5, 
              ease: "easeInOut",
              times: [0, 0.2, 0.5, 0.8, 1]
            }}
            className="fixed inset-0 z-[100] bg-red-900/40 mix-blend-color-burn pointer-events-none flex items-center justify-center"
          >
            <div className="w-full h-2 bg-glass-white/50 animate-pulse absolute top-1/3"></div>
            <div className="w-full h-8 bg-black/80 absolute bottom-1/4 translate-x-1/2"></div>
            <h1 className="text-9xl font-black text-red-600 tracking-tighter mix-blend-overlay uppercase animate-bounce">
              FATAL ERROR
            </h1>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}

export default App;
