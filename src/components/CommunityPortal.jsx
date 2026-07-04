import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send, CheckCircle, ShieldAlert, Terminal,
  User, Mail, Hash, Lock, Shield, Download, RefreshCw
} from 'lucide-react';
import html2canvas from 'html2canvas';
import { useData } from '../context/DataContext';

/* ─── Encryption Animation ───────────────────────────────── */
const EncryptionAnimation = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const [phase, setPhase] = useState(0);

  const steps = [
    '> INITIATING SECURE HANDSHAKE PROTOCOL...',
    '> GENERATING RSA-4096 KEYPAIR...',
    '> ENCRYPTING PAYLOAD WITH AES-256-GCM...',
    '> ESTABLISHING QUANTUM-SAFE TUNNEL...',
    '> HASHING CREDENTIALS: SHA-512...',
    '> WRITING TO SYNDICATE LEDGER...',
    '> ASSIGNING OPERATIVE DESIGNATION...',
    '> [OK] TRANSMISSION COMPLETE. WELCOME TO BMJ.',
  ];

  useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < steps.length) {
        setLines(prev => [...prev, steps[idx]]);
        idx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setPhase(1);
          setTimeout(onComplete, 800);
        }, 600);
      }
    }, 340);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hexStream = Array.from({ length: 80 }, () =>
    Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()
  ).join(' ');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-[#020202]/96 backdrop-blur-xl z-30 flex flex-col items-center justify-center p-6"
    >
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_3px] opacity-30" />
      <div className="absolute top-4 left-4 right-4 font-mono text-[8px] text-emerald-glow/10 leading-relaxed break-all overflow-hidden max-h-16 pointer-events-none">
        {hexStream}
      </div>

      <div className="w-full max-w-lg relative z-10">
        <motion.div
          animate={{ rotate: phase === 1 ? 0 : [0, -5, 5, -3, 3, 0] }}
          transition={{ duration: 0.5, repeat: phase === 1 ? 0 : Infinity, repeatDelay: 1 }}
          className="flex justify-center mb-6"
        >
          {phase === 0
            ? <Lock size={42} className="text-emerald-glow drop-shadow-[0_0_15px_rgba(57,255,20,0.6)]" />
            : <Shield size={42} className="text-amber-gold drop-shadow-[0_0_15px_rgba(200,138,46,0.6)]" />}
        </motion.div>

        <div className="bg-[#0a0a0a] border border-emerald-glow/20 rounded p-4 font-mono text-xs space-y-1 max-h-56 overflow-y-auto">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={i === lines.length - 1 && line.includes('[OK]') ? 'text-amber-gold font-bold' : 'text-emerald-glow/80'}
            >
              {line}
            </motion.div>
          ))}
          {phase === 0 && <span className="inline-block w-2 h-3 bg-emerald-glow animate-pulse" />}
        </div>

        <div className="mt-4 h-1 bg-[#111] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: phase === 1 ? '100%' : `${(lines.length / steps.length) * 100}%` }}
            className="h-full bg-gradient-to-r from-emerald-glow to-amber-gold shadow-[0_0_10px_rgba(57,255,20,0.5)]"
          />
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Certificate Card ───────────────────────────────────── */
const CertificateCard = ({ certRef, name, email, codename }) => {
  // stable verification code per codename
  const verif = `BMJ-${(codename + 'X').split('').reduce((a, c) => a + c.charCodeAt(0), 0).toString(16).toUpperCase().slice(-6)}`;

  return (
    <div
      ref={certRef}
      className="relative rounded-xl overflow-hidden border border-amber-gold/30 bg-[#0a0a0a] shadow-[0_0_40px_rgba(200,138,46,0.08)]"
    >
      {/* Scanlines */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.18)_50%)] bg-[length:100%_4px] opacity-40 z-10" />
      {/* Top accent */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-glow via-amber-gold to-emerald-glow" />

      <div className="p-6 md:p-8 relative z-20">
        {/* Corner brackets */}
        <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-amber-gold/40" />
        <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-amber-gold/40" />
        <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-amber-gold/40" />
        <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-amber-gold/40" />

        {/* Header */}
        <div className="text-center mb-6">
          <p className="text-[9px] font-mono text-emerald-glow/50 uppercase tracking-[0.3em] mb-1">
            BEON MATRIX JADE — SYNDICATE
          </p>
          <h3 className="text-xl md:text-2xl font-black uppercase tracking-widest text-white">
            Certificate of Induction
          </h3>
          <p className="text-[10px] font-mono text-amber-gold/60 tracking-widest mt-1">
            OFFICIAL DOCUMENT // CLASSIFIED
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-gold/30 to-transparent mb-6" />

        {/* Details */}
        <div className="grid grid-cols-1 gap-3 font-mono text-[11px] mb-6">
          {[
            { label: 'Operative Name', value: name, cls: 'text-white font-bold' },
            { label: 'Registered Uplink', value: email, cls: 'text-emerald-glow/80' },
            { label: 'Clearance Level', value: 'INITIATE', cls: 'text-emerald-glow' },
            { label: 'Date Issued', value: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }), cls: 'text-glass-white/60' },
          ].map(({ label, value, cls }) => (
            <div key={label} className="flex gap-3 items-baseline flex-wrap">
              <span className="text-glass-white/30 uppercase tracking-widest shrink-0 w-36">{label}</span>
              <span className={`break-all ${cls}`}>{value}</span>
            </div>
          ))}
        </div>

        {/* Big codename */}
        <div className="bg-black/60 border border-amber-gold/20 rounded-lg p-4 text-center mb-6">
          <p className="text-[8px] font-mono text-glass-white/25 uppercase tracking-[0.4em] mb-2">Syndicate Designation</p>
          <motion.p
            animate={{ textShadow: ['0 0 10px rgba(200,138,46,0.3)', '0 0 28px rgba(200,138,46,0.9)', '0 0 10px rgba(200,138,46,0.3)'] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl md:text-4xl font-black text-amber-gold tracking-widest"
          >
            {codename}
          </motion.p>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[8px] font-mono text-glass-white/20 uppercase tracking-widest">Issued by</p>
            <p className="text-[10px] font-mono text-amber-gold/50 font-bold uppercase">The Architect — BMJ</p>
          </div>
          <div className="text-right">
            <p className="text-[8px] font-mono text-glass-white/20 uppercase tracking-widest">Verification</p>
            <p className="text-[9px] font-mono text-emerald-glow/40">{verif}</p>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-emerald-glow/40 to-transparent" />
    </div>
  );
};

/* ─── Main Portal ───────────────────────────────────────── */
const CommunityPortal = () => {
  const { communityMembers, setCommunityMembers } = useData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [encrypting, setEncrypting] = useState(false);
  const [assignedCodename, setAssignedCodename] = useState('');
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);
  const certRef = useRef(null);

  const previewCodename = `BMJCOMMANDO-${21 + communityMembers.length}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) { setError('PROTOCOL VIOLATION: Operative name is required.'); return; }
    if (!email.trim().includes('@')) { setError('INVALID FORMAT: Requires valid email address.'); return; }
    if (communityMembers.some(m => m.email === email.trim())) {
      setError('CONFLICT: Email already registered in BEON MATRIX JADE network.');
      return;
    }
    setError('');
    const codename = previewCodename;
    setCommunityMembers([...communityMembers, {
      name: name.trim(), email: email.trim(), codename, timestamp: new Date().toISOString()
    }]);
    setAssignedCodename(codename);
    setEncrypting(true);
  };

  const onEncryptionComplete = () => {
    setEncrypting(false);
    setSubmitted(true);
  };

  const downloadCertificate = async () => {
    if (!certRef.current || downloading) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(certRef.current, { backgroundColor: '#0a0a0a', scale: 3, useCORS: true });
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `BMJ_CERT_${assignedCodename}.png`;
      link.click();
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setAssignedCodename('');
    setError('');
  };

  return (
    <div className="w-full bg-[#050505]/90 border-t border-emerald-glow/20 p-5 md:p-10 mt-12 relative overflow-hidden backdrop-blur-xl">
      {/* Grid bg */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />

      {/* Encryption overlay */}
      <AnimatePresence>
        {encrypting && <EncryptionAnimation onComplete={onEncryptionComplete} />}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <Terminal className="text-emerald-glow shrink-0" size={22} />
          <h2 className="text-base md:text-2xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-emerald-glow to-amber-gold">
            BEON MATRIX JADE — Community Uplink
          </h2>
        </div>
        <p className="text-emerald-glow/40 font-mono text-[10px] mb-8 max-w-2xl leading-relaxed uppercase tracking-wider">
          Initiate secure handshake. Register your credentials. Receive your unique syndicate designation and official certificate.
        </p>

        {/* Two-column */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">

          {/* LEFT — Form */}
          <div className="w-full lg:w-96 shrink-0">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  {/* Name */}
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-glow/20 to-amber-gold/20 rounded blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
                    <div className="relative flex items-center">
                      <User size={14} className="absolute left-4 text-emerald-glow/40 pointer-events-none" />
                      <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="OPERATIVE_NAME..."
                        maxLength={60}
                        className="w-full bg-[#0a0a0a] border border-emerald-glow/20 text-emerald-glow font-mono text-sm p-3.5 pl-10 rounded focus:outline-none focus:border-amber-gold transition-colors placeholder:text-emerald-glow/20"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-gold/20 to-emerald-glow/20 rounded blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
                    <div className="relative flex items-center">
                      <Mail size={14} className="absolute left-4 text-emerald-glow/40 pointer-events-none" />
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="UPLINK_EMAIL..."
                        className="w-full bg-[#0a0a0a] border border-emerald-glow/20 text-emerald-glow font-mono text-sm p-3.5 pl-10 rounded focus:outline-none focus:border-amber-gold transition-colors placeholder:text-emerald-glow/20"
                      />
                    </div>
                  </div>

                  {/* Codename preview */}
                  <div className="flex items-center gap-2 text-[10px] font-mono text-glass-white/30 px-1">
                    <Hash size={10} className="shrink-0 text-amber-gold/40" />
                    <span>Your designation will be: <span className="text-amber-gold font-bold">{previewCodename}</span></span>
                  </div>

                  {/* Error */}
                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-red-400 text-[10px] font-mono bg-red-500/10 border border-red-500/20 rounded px-3 py-2"
                      >
                        <ShieldAlert size={12} className="shrink-0" /> {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="relative px-8 py-4 border border-emerald-glow/50 text-emerald-glow font-bold uppercase tracking-widest text-xs hover:text-black transition-all flex items-center justify-center gap-2 group overflow-hidden rounded"
                  >
                    <div className="absolute inset-0 bg-emerald-glow translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    <span className="relative z-10 flex items-center gap-2">
                      Establish Encrypted Link <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col gap-3"
                >
                  <div className="flex items-center gap-2 text-emerald-glow font-mono text-xs">
                    <CheckCircle size={16} /> UPLINK ESTABLISHED SUCCESSFULLY
                  </div>
                  <button
                    onClick={resetForm}
                    className="flex items-center gap-2 text-glass-white/40 hover:text-amber-gold font-mono text-[10px] uppercase tracking-widest transition-colors"
                  >
                    <RefreshCw size={11} /> Register another operative
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT — Certificate (locked until submitted) */}
          <div className="flex-1 w-full min-w-0">
            <AnimatePresence mode="wait">
              {!submitted ? (
                /* Locked state */
                <motion.div
                  key="locked"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative rounded-xl overflow-hidden border border-glass-white/10 bg-[#0a0a0a] h-64 md:h-72 flex flex-col items-center justify-center gap-4"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
                  {/* Blurred ghost certificate */}
                  <div className="absolute inset-0 opacity-[0.07] blur-sm select-none pointer-events-none flex flex-col items-center justify-center gap-3 font-mono text-glass-white">
                    <div className="text-xl font-black tracking-widest">CERTIFICATE OF INDUCTION</div>
                    <div className="text-sm uppercase tracking-widest">Operative Name</div>
                    <div className="text-2xl font-black text-amber-gold">BMJCOMMANDO-XX</div>
                  </div>
                  {/* Lock */}
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                    >
                      <Lock size={40} className="text-emerald-glow/40 drop-shadow-[0_0_14px_rgba(57,255,20,0.3)]" />
                    </motion.div>
                    <p className="text-emerald-glow/40 font-mono text-[10px] uppercase tracking-[0.3em] text-center leading-relaxed">
                      Certificate unlocks after<br />establishing encrypted link
                    </p>
                  </div>
                  {/* Pulse dots */}
                  <div className="absolute bottom-5 flex gap-1.5">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.1, 0.7, 0.1] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.18 }}
                        className="w-1 h-1 rounded-full bg-emerald-glow"
                      />
                    ))}
                  </div>
                </motion.div>
              ) : (
                /* Real certificate */
                <motion.div
                  key="cert"
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="flex flex-col gap-4"
                >
                  <p className="text-[9px] font-mono text-amber-gold/40 uppercase tracking-widest">
                    {'// Certificate issued — ready for download'}
                  </p>

                  <CertificateCard
                    certRef={certRef}
                    name={name}
                    email={email}
                    codename={assignedCodename}
                  />

                  {/* Download */}
                  <motion.button
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    onClick={downloadCertificate}
                    disabled={downloading}
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-amber-gold/10 border border-amber-gold/50 text-amber-gold font-bold uppercase tracking-widest text-xs hover:bg-amber-gold hover:text-black transition-all rounded disabled:opacity-50"
                  >
                    {downloading
                      ? <><RefreshCw size={14} className="animate-spin" /> Generating...</>
                      : <><Download size={14} /> Download Official Certificate</>}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CommunityPortal;
