import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Database, UserPlus, FileText, LogOut, Save, Plus, X, Upload, Download, Terminal, Volume2, Shield, Activity, Zap } from 'lucide-react';
import { useData } from '../context/DataContext';

const AdminGateway = () => {
  const { 
    characters, setCharacters, 
    weapons, setWeapons, 
    vehicles, setVehicles, 
    lore, setLore, 
    locations, setLocations, 
    timeline, setTimeline,
    mastermind, setMastermind,
    communityMembers,
    globalAudioUrl, setGlobalAudioUrl,
    biblePdf, setBiblePdf,
    mapBg, setMapBg,
    thanksNotes, setThanksNotes 
  } = useData();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const audioRef = useRef(null);

  // Tab State
  const [activeTab, setActiveTab] = useState('characters');
  
  // Edit State
  const [editingItem, setEditingItem] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'mastermind') {
      setIsAuthenticated(true);
      setLoginError(false);
      // Play Access Granted Audio
      const audio = new Audio('https://www.soundjay.com/misc/sounds/success-1.mp3');
      audio.volume = 0.5;
      audio.play().catch(e => console.log("Audio blocked by browser."));
    } else {
      setLoginError(true);
      setPassword('');
    }
  };

  // Helper to compress and read uploaded images as Base64
  const handleImageUpload = (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 600;
        const scaleSize = MAX_WIDTH / img.width;
        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scaleSize;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        // Compress to JPEG to save space in localStorage
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        setEditingItem(prev => ({ ...prev, [field]: dataUrl }));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!editingItem) return;

    if (activeTab === 'characters') {
      if (characters.find(c => c.id === editingItem.id)) {
        setCharacters(characters.map(c => c.id === editingItem.id ? editingItem : c));
      } else {
        if (characters.length >= 21) {
          alert('Maximum character limit (21) reached. Please delete an existing character first.');
          return;
        }
        setCharacters([...characters, editingItem]);
      }
    } else if (activeTab === 'weapons') {
      if (weapons.find(w => w.id === editingItem.id)) {
        setWeapons(weapons.map(w => w.id === editingItem.id ? editingItem : w));
      } else {
        setWeapons([...weapons, editingItem]);
      }
    } else if (activeTab === 'vehicles') {
      if (vehicles.find(v => v.id === editingItem.id)) {
        setVehicles(vehicles.map(v => v.id === editingItem.id ? editingItem : v));
      } else {
        setVehicles([...vehicles, editingItem]);
      }
    } else if (activeTab === 'lore') {
      if (lore.find(l => l.id === editingItem.id)) {
        setLore(lore.map(l => l.id === editingItem.id ? editingItem : l));
      } else {
        setLore([...lore, editingItem]);
      }
    } else if (activeTab === 'locations') {
      if (locations.find(l => l.id === editingItem.id)) {
        setLocations(locations.map(l => l.id === editingItem.id ? editingItem : l));
      } else {
        setLocations([...locations, editingItem]);
      }
    } else if (activeTab === 'timeline') {
      if (timeline.find(t => t.id === editingItem.id)) {
        setTimeline(timeline.map(t => t.id === editingItem.id ? editingItem : t));
      } else {
        setTimeline([...timeline, editingItem]);
      }
    } else if (activeTab === 'thanks') {
      if (thanksNotes.find(t => t.id === editingItem.id)) {
        setThanksNotes(thanksNotes.map(t => t.id === editingItem.id ? editingItem : t));
      } else {
        setThanksNotes([...thanksNotes, editingItem]);
      }
    } else if (activeTab === 'mastermind') {
      setMastermind(editingItem);
    }
    
    setEditingItem(null);
  };

  const handleDelete = (id) => {
    if (activeTab === 'characters') setCharacters(characters.filter(c => c.id !== id));
    else if (activeTab === 'weapons') setWeapons(weapons.filter(w => w.id !== id));
    else if (activeTab === 'vehicles') setVehicles(vehicles.filter(v => v.id !== id));
    else if (activeTab === 'lore') setLore(lore.filter(l => l.id !== id));
    else if (activeTab === 'locations') setLocations(locations.filter(l => l.id !== id));
    else if (activeTab === 'timeline') setTimeline(timeline.filter(t => t.id !== id));
    else if (activeTab === 'thanks') setThanksNotes(thanksNotes.filter(t => t.id !== id));
    setEditingItem(null);
  };

  const handleAddNew = () => {
    if (activeTab === 'characters' && characters.length >= 21) {
      alert('Maximum 21 character slots allowed.');
      return;
    }
    
    if (activeTab === 'characters') {
      setEditingItem({ id: `c_${Date.now()}`, name: '', faction: '', backstory: '', thumb: '', stats: { strength: 50, intelligence: 50, neuralSync: 50, stamina: 50 }, status: 'active' });
    } else if (activeTab === 'weapons') {
      setEditingItem({ id: `w_${Date.now()}`, name: '', type: '', image: '', ammo: '', fireRate: '', recoil: '', history: '', damage: 50, attachments: [] });
    } else if (activeTab === 'vehicles') {
      setEditingItem({ id: `v_${Date.now()}`, name: '', class: '', topSpeed: 100, description: '', engineImg: '', shieldImg: '', shieldDesc: '' });
    } else if (activeTab === 'lore') {
      setEditingItem({ id: `l_${Date.now()}`, title: '', category: '', image: '', content: '' });
    } else if (activeTab === 'locations') {
      setEditingItem({ id: `loc_${Date.now()}`, name: '', sector: '', status: '', description: '', coords: '', image: '' });
    } else if (activeTab === 'timeline') {
      setEditingItem({ id: `t_${Date.now()}`, year: '', title: '', description: '' });
    } else if (activeTab === 'thanks') {
      setEditingItem({ id: `th_${Date.now()}`, name: '', message: '', image: '' });
    }
  };

  const downloadCSV = () => {
    const header = "Codename,Name,Email,Timestamp";
    const rows = communityMembers.map(m => `${m.codename},${m.name},${m.email},${m.timestamp || ''}`).join("\n");
    const csvContent = "data:text/csv;charset=utf-8," + header + "\n" + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "bmj_community_members.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Attachments toggle for weapons
  const toggleAttachment = (attachment) => {
    const current = editingItem.attachments || [];
    if (current.includes(attachment)) {
      setEditingItem({ ...editingItem, attachments: current.filter(a => a !== attachment) });
    } else {
      setEditingItem({ ...editingItem, attachments: [...current, attachment] });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="w-full h-screen bg-[#050505] flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-[#0a0a0a]/80 backdrop-blur-xl p-8 md:p-12 border border-fuchsia-500/30 shadow-[0_0_50px_rgba(255,0,255,0.1)] relative z-10"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500 to-cyan-500"></div>
          
          <div className="flex flex-col items-center mb-8">
            <Shield size={48} className="text-cyan-500 mb-4 drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]" />
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-widest text-white text-center">Sys_Admin</h2>
            <p className="text-xs font-mono text-fuchsia-500 uppercase tracking-widest mt-2 text-center">Terminal Uplink Required</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-6">
            <div>
              <input 
                type="password" 
                placeholder="ENTER_PASSPHRASE_"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-[#111] border ${loginError ? 'border-red-500 text-red-500 focus:border-red-500' : 'border-cyan-500/30 text-cyan-400 focus:border-fuchsia-500'} rounded p-4 font-mono text-sm focus:outline-none transition-colors tracking-widest`}
              />
              {loginError && (
                <p className="text-red-500 text-[10px] md:text-xs font-mono mt-2 animate-pulse">ACCESS DENIED. INVALID CREDENTIALS.</p>
              )}
            </div>
            
            <button 
              type="submit"
              className="w-full bg-fuchsia-500/10 hover:bg-fuchsia-500 text-fuchsia-500 hover:text-black border border-fuchsia-500 py-4 font-bold uppercase tracking-widest text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,0,255,0.2)]"
            >
              Initiate Handshake
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const renderSidebar = () => {
    const tabs = [
      { id: 'characters', icon: <UserPlus size={18} />, label: `Characters (${characters.length}/21)` },
      { id: 'weapons', icon: <Database size={18} />, label: 'Armory' },
      { id: 'vehicles', icon: <Zap size={18} />, label: 'Vehicles' },
      { id: 'lore', icon: <FileText size={18} />, label: 'Lore Archive' },
      { id: 'locations', icon: <Activity size={18} />, label: 'Locations' },
      { id: 'timeline', icon: <Activity size={18} />, label: 'Timeline' },
      { id: 'mastermind', icon: <Lock size={18} />, label: 'Mastermind' },
      { id: 'thanks', icon: <UserPlus size={18} />, label: 'Special Thanks' },
      { id: 'community', icon: <Terminal size={18} />, label: 'Community' },
      { id: 'settings', icon: <Volume2 size={18} />, label: 'System Audio / Files' },
    ];

    return (
      <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-cyan-500/20 bg-[#0a0a0a]/80 backdrop-blur-xl p-4 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible shrink-0 z-10">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setEditingItem(null); }}
            className={`flex items-center gap-3 w-auto md:w-full p-3 rounded shrink-0 ${activeTab === tab.id ? 'bg-fuchsia-500/20 text-fuchsia-500 border border-fuchsia-500/50 shadow-[0_0_15px_rgba(255,0,255,0.1)]' : 'text-cyan-500/50 hover:bg-cyan-500/5 hover:text-cyan-400'} transition-all`}
          >
            {tab.icon}
            <span className="text-xs md:text-sm uppercase tracking-wider font-bold whitespace-nowrap">{tab.label}</span>
          </button>
        ))}

        <div className="mt-auto pt-8">
          <button 
            onClick={() => {
              if (window.confirm("WARNING: This will wipe all uploaded images, edits, and custom data, returning the system to its default seed data. Proceed?")) {
                localStorage.clear();
                window.location.reload();
              }
            }}
            className="flex items-center gap-3 w-full p-3 rounded text-red-500 hover:bg-red-500/10 hover:text-red-400 border border-red-500/30 hover:border-red-500/80 transition-all uppercase tracking-widest text-xs font-bold"
          >
            <Zap size={18} />
            <span>Factory Reset</span>
          </button>
        </div>
      </div>
    );
  };

  const renderItemList = () => {
    if (activeTab === 'community' || activeTab === 'settings') return null;

    let items = [];
    if (activeTab === 'characters') items = characters;
    else if (activeTab === 'weapons') items = weapons;
    else if (activeTab === 'vehicles') items = vehicles;
    else if (activeTab === 'lore') items = lore;
    else if (activeTab === 'locations') items = locations;
    else if (activeTab === 'timeline') items = timeline;
    else if (activeTab === 'thanks') items = thanksNotes;

    if (activeTab === 'mastermind') {
      return (
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => setEditingItem(mastermind)}
            className="p-4 bg-[#111] border border-cyan-500/30 rounded hover:border-fuchsia-500 transition-colors text-left group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-fuchsia-500/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            <h3 className="text-cyan-400 font-bold tracking-widest uppercase relative z-10">{mastermind.name}</h3>
            <p className="text-fuchsia-500/70 text-xs font-mono mt-1 relative z-10">Status: {mastermind.status}</p>
          </button>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-4 h-full relative z-10">
        {activeTab === 'locations' && (
          <div className="bg-[#111] border border-cyan-500/30 p-4 rounded mb-2">
            <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500 mb-2 block">Global Map Background Image</label>
            <input 
              type="file" 
              accept="image/jpeg, image/png"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => setMapBg(reader.result);
                  reader.readAsDataURL(file);
                }
              }}
              className="w-full text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
            />
          </div>
        )}

        <button 
          onClick={handleAddNew}
          className="flex items-center justify-center gap-2 w-full p-4 border border-dashed border-cyan-500/30 rounded text-cyan-500/70 hover:text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/5 transition-all"
        >
          <Plus size={18} />
          <span className="text-sm font-bold uppercase tracking-widest">Deploy New {activeTab.slice(0,-1)}</span>
        </button>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-2">
          {items.map(item => (
            <button 
              key={item.id}
              onClick={() => setEditingItem(item)}
              className={`w-full p-4 bg-[#111] border ${editingItem?.id === item.id ? 'border-fuchsia-500 shadow-[0_0_15px_rgba(255,0,255,0.15)]' : 'border-cyan-500/10'} rounded hover:border-fuchsia-500/50 transition-all text-left flex justify-between items-center group relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-fuchsia-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <h3 className="text-white font-bold tracking-widest uppercase text-sm md:text-base group-hover:text-cyan-400 transition-colors">{item.name || item.title || 'Unnamed'}</h3>
                <p className="text-fuchsia-500/70 text-[10px] md:text-xs font-mono mt-1">{item.faction || item.type || item.class || item.category || 'Unknown'}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderFormFields = () => {
    if (activeTab === 'community') {
      return (
        <div className="space-y-6 relative z-10 h-full flex flex-col">
          <div className="flex justify-between items-center mb-6 border-b border-cyan-500/20 pb-4">
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-500">
              Community Uplink Data
            </h2>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#111] border border-cyan-500/20 p-4 rounded font-mono text-sm text-cyan-400">
            {communityMembers.length === 0 ? (
              <span className="text-white/30">NO_DATA_FOUND</span>
            ) : (
              communityMembers.map((member, idx) => (
                <div key={idx} className="border-b border-cyan-500/10 py-3 hover:bg-cyan-500/5 px-2 flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
                  <span className="text-amber-gold font-bold min-w-[180px]">{member.codename}</span>
                  <span className="text-white">{member.name}</span>
                  <span className="text-cyan-500/60 ml-auto">{member.email}</span>
                </div>
              ))
            )}
          </div>

          <button 
            onClick={downloadCSV}
            className="w-full py-4 bg-fuchsia-500/10 border border-fuchsia-500 text-fuchsia-500 font-bold uppercase tracking-widest hover:bg-fuchsia-500 hover:text-black transition-all flex items-center justify-center gap-2"
          >
            <Download size={18} /> Export Data Archive (.CSV)
          </button>
        </div>
      );
    }

    if (activeTab === 'settings') {
      return (
        <div className="space-y-6 relative z-10 h-full flex flex-col">
          <div className="flex justify-between items-center mb-6 border-b border-cyan-500/20 pb-4">
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-500">
              System Audio Control
            </h2>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Global Audio Broadcast URL (.mp3)</label>
            <input 
              type="text" 
              value={globalAudioUrl} 
              onChange={(e) => setGlobalAudioUrl(e.target.value)} 
              className="bg-[#111] border border-cyan-500/30 rounded p-4 text-cyan-400 font-mono focus:border-fuchsia-500 focus:outline-none text-sm w-full" 
            />
            <p className="text-white/30 font-mono text-xs mt-2">Paste a direct link to an MP3 file to change the background music for all users.</p>
            
            <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500 mt-4 block">Or Upload Local MP3 File</label>
            <input 
              type="file" 
              accept="audio/mp3, audio/mpeg, audio/wav"
              onChange={(e) => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (event) => setGlobalAudioUrl(event.target.result);
                reader.readAsDataURL(file);
              }}
              className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
            />
            {globalAudioUrl && globalAudioUrl.startsWith('data:audio') && (
              <div className="mt-2 p-3 border border-emerald-glow/30 bg-emerald-glow/5 rounded">
                <p className="text-emerald-glow text-xs uppercase tracking-widest font-bold">✓ Local Audio Loaded in Memory</p>
              </div>
            )}

            <div className="mt-8 pt-8 border-t border-cyan-500/20">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500 mb-2 block">Upload Character Bible (PDF)</label>
              <input 
                type="file" 
                accept="application/pdf"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (event) => setBiblePdf(event.target.result);
                  reader.readAsDataURL(file);
                }}
                className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
              />
              <p className="text-white/30 font-mono text-xs mt-2">Upload a PDF for operatives to download.</p>
              {biblePdf && (
                <div className="mt-4 p-4 border border-emerald-glow/30 bg-emerald-glow/5 rounded">
                  <p className="text-emerald-glow text-xs uppercase tracking-widest font-bold">✓ PDF Loaded in Memory</p>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (!editingItem) return null;

    const handleChange = (e, field) => {
      setEditingItem({ ...editingItem, [field]: e.target.value });
    };

    const handleStatChange = (e, statField) => {
      setEditingItem({ 
        ...editingItem, 
        stats: { ...editingItem.stats, [statField]: parseInt(e.target.value) || 0 } 
      });
    };

    return (
      <div className="space-y-6 relative z-10">
        <div className="flex justify-between items-center mb-6 border-b border-cyan-500/20 pb-4">
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-500">
            Edit: {editingItem.name || editingItem.title || 'Unknown'}
          </h2>
          <button onClick={() => setEditingItem(null)} className="text-cyan-500/50 hover:text-fuchsia-500 transition-colors p-2">
            <X size={24} />
          </button>
        </div>

        {activeTab === 'characters' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Full Name</label>
                <input type="text" value={editingItem.name} onChange={(e) => handleChange(e, 'name')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Faction</label>
                <input type="text" value={editingItem.faction} onChange={(e) => handleChange(e, 'faction')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Status</label>
              <div className="flex gap-4">
                <button 
                  onClick={() => setEditingItem({...editingItem, status: 'active'})}
                  className={`flex-1 py-2 font-bold uppercase tracking-widest text-xs border ${editingItem.status === 'active' ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'border-white/10 text-white/40'} rounded transition-colors`}
                >
                  Active
                </button>
                <button 
                  onClick={() => setEditingItem({...editingItem, status: 'classified'})}
                  className={`flex-1 py-2 font-bold uppercase tracking-widest text-xs border ${editingItem.status === 'classified' ? 'bg-fuchsia-500/20 border-fuchsia-500 text-fuchsia-400' : 'border-white/10 text-white/40'} rounded transition-colors`}
                >
                  Classified
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Backstory / Lore</label>
              <textarea rows={4} value={editingItem.backstory} onChange={(e) => handleChange(e, 'backstory')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm font-sans"></textarea>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500 flex items-center justify-between">
                <span>Upload Cover Image (.JPG/.PNG)</span>
              </label>
              <div className="flex relative">
                <input 
                  type="file" 
                  accept="image/jpeg, image/png"
                  onChange={(e) => handleImageUpload(e, 'thumb')}
                  className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
                />
              </div>
              {editingItem.thumb && editingItem.thumb.startsWith('data:') && (
                <div className="mt-2 text-[10px] font-mono text-cyan-500">Image successfully loaded into local databank.</div>
              )}
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-cyan-500/20 mt-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500 flex items-center justify-between">
                <span>Upload Character Bible (.PDF) [OPTIONAL]</span>
              </label>
              <div className="flex relative">
                <input 
                  type="file" 
                  accept="application/pdf"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (event) => handleChange({ target: { value: event.target.result } }, 'bibleUrl');
                    reader.readAsDataURL(file);
                  }}
                  className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
                />
              </div>
              {editingItem.bibleUrl && (
                <div className="mt-2 text-[10px] font-mono text-fuchsia-500">Character Bible uploaded successfully.</div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-[10px] md:text-xs uppercase font-bold tracking-widest">
                  <span className="text-cyan-500">Strength Level</span>
                  <span className="text-fuchsia-500">{editingItem.stats?.strength || 0}%</span>
                </div>
                <input type="range" min="0" max="100" value={editingItem.stats?.strength || 0} onChange={(e) => handleStatChange(e, 'strength')} className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-fuchsia-500" />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-[10px] md:text-xs uppercase font-bold tracking-widest">
                  <span className="text-cyan-500">IQ Level</span>
                  <span className="text-fuchsia-500">{editingItem.stats?.intelligence || 0}%</span>
                </div>
                <input type="range" min="0" max="100" value={editingItem.stats?.intelligence || 0} onChange={(e) => handleStatChange(e, 'intelligence')} className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-fuchsia-500" />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-[10px] md:text-xs uppercase font-bold tracking-widest">
                  <span className="text-cyan-500">Neural Sync</span>
                  <span className="text-fuchsia-500">{editingItem.stats?.neuralSync || 0}%</span>
                </div>
                <input type="range" min="0" max="100" value={editingItem.stats?.neuralSync || 0} onChange={(e) => handleStatChange(e, 'neuralSync')} className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-fuchsia-500" />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-[10px] md:text-xs uppercase font-bold tracking-widest">
                  <span className="text-cyan-500">Stamina</span>
                  <span className="text-fuchsia-500">{editingItem.stats?.stamina || 0}%</span>
                </div>
                <input type="range" min="0" max="100" value={editingItem.stats?.stamina || 0} onChange={(e) => handleStatChange(e, 'stamina')} className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-fuchsia-500" />
              </div>
            </div>
          </>
        )}

        {activeTab === 'weapons' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Weapon Name</label>
                <input type="text" value={editingItem.name} onChange={(e) => handleChange(e, 'name')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Type</label>
                <input type="text" value={editingItem.type} onChange={(e) => handleChange(e, 'type')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
            </div>

            <div className="flex flex-col gap-3 my-6">
              <div className="flex justify-between items-center text-[10px] md:text-xs uppercase font-bold tracking-widest">
                <span className="text-cyan-500">Damage Level</span>
                <span className="text-fuchsia-500">{editingItem.damage || 0}%</span>
              </div>
              <input type="range" min="0" max="100" value={editingItem.damage || 0} onChange={(e) => handleChange(e, 'damage')} className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-red-600" />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Ammo</label>
                <input type="text" value={editingItem.ammo} onChange={(e) => handleChange(e, 'ammo')} className="bg-[#111] border border-cyan-500/30 rounded p-2 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Fire Rate</label>
                <input type="text" value={editingItem.fireRate} onChange={(e) => handleChange(e, 'fireRate')} className="bg-[#111] border border-cyan-500/30 rounded p-2 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Recoil</label>
                <input type="text" value={editingItem.recoil} onChange={(e) => handleChange(e, 'recoil')} className="bg-[#111] border border-cyan-500/30 rounded p-2 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Available Attachments</label>
              <div className="flex flex-wrap gap-2">
                {['Suppressor', 'Extended Mag', 'Thermal Scope', 'Red Dot Sight', 'Incendiary Rounds', 'Cooling Shroud'].map(att => (
                  <button 
                    key={att}
                    onClick={() => toggleAttachment(att)}
                    className={`px-3 py-1 border text-xs font-mono rounded ${editingItem.attachments?.includes(att) ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'border-white/10 text-white/30'} transition-colors`}
                  >
                    {att}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">History</label>
              <textarea rows={3} value={editingItem.history} onChange={(e) => handleChange(e, 'history')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm font-sans"></textarea>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Upload Image (.JPG/.PNG)</label>
              <input 
                type="file" 
                accept="image/jpeg, image/png"
                onChange={(e) => handleImageUpload(e, 'image')}
                className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
              />
            </div>
          </>
        )}

        {activeTab === 'vehicles' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Vehicle Name</label>
                <input type="text" value={editingItem.name} onChange={(e) => handleChange(e, 'name')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Class</label>
                <input type="text" value={editingItem.class} onChange={(e) => handleChange(e, 'class')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Top Speed (km/h)</label>
              <input type="number" value={editingItem.topSpeed || 0} onChange={(e) => handleChange(e, 'topSpeed')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white font-mono focus:border-fuchsia-500 focus:outline-none text-sm" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Technology Description (Engine)</label>
              <textarea rows={3} value={editingItem.description} onChange={(e) => handleChange(e, 'description')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm font-sans"></textarea>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Upload Engine Image (.JPG/.PNG)</label>
               <input 
                type="file" 
                accept="image/jpeg, image/png"
                onChange={(e) => handleImageUpload(e, 'engineImg')}
                className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Shield Technology Description</label>
              <textarea rows={3} value={editingItem.shieldDesc} onChange={(e) => handleChange(e, 'shieldDesc')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm font-sans"></textarea>
            </div>

             <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Upload Shield Image (.JPG/.PNG)</label>
              <input 
                type="file" 
                accept="image/jpeg, image/png"
                onChange={(e) => handleImageUpload(e, 'shieldImg')}
                className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
              />
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-cyan-500/20 mt-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Upload 3D Model (.GLB / .GLTF) [OPTIONAL]</label>
              <input 
                type="file" 
                accept=".glb, .gltf, model/gltf-binary, model/gltf+json"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (event) => handleChange({ target: { value: event.target.result } }, 'modelUrl');
                  reader.readAsDataURL(file);
                }}
                className="w-full bg-[#111] border border-emerald-glow/30 rounded p-3 text-white focus:border-emerald-glow focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-emerald-glow/20 file:text-emerald-glow hover:file:bg-emerald-glow/30" 
              />
              <p className="text-white/40 font-mono text-xs">If a 3D model is provided, it will render interactively instead of using flat images.</p>
              {editingItem.modelUrl && (
                <div className="p-3 border border-emerald-glow/30 bg-emerald-glow/5 rounded">
                  <p className="text-emerald-glow text-xs uppercase tracking-widest font-bold">✓ 3D Model Configured</p>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'lore' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Title</label>
                <input type="text" value={editingItem.title} onChange={(e) => handleChange(e, 'title')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Category</label>
                <input type="text" value={editingItem.category} onChange={(e) => handleChange(e, 'category')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Content</label>
              <textarea rows={6} value={editingItem.content} onChange={(e) => handleChange(e, 'content')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm font-sans whitespace-pre-wrap"></textarea>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Upload Cover Image (.JPG/.PNG)</label>
              <input 
                type="file" 
                accept="image/jpeg, image/png"
                onChange={(e) => handleImageUpload(e, 'image')}
                className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
              />
            </div>
          </>
        )}

        {activeTab === 'mastermind' && (
          <>
             <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Name</label>
                <input type="text" value={editingItem.name} onChange={(e) => handleChange(e, 'name')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Identity</label>
                <input type="text" value={editingItem.identity} onChange={(e) => handleChange(e, 'identity')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Status</label>
                <input type="text" value={editingItem.status} onChange={(e) => handleChange(e, 'status')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Upload Image (.JPG/.PNG)</label>
               <input 
                type="file" 
                accept="image/jpeg, image/png"
                onChange={(e) => handleImageUpload(e, 'image')}
                className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
              />
            </div>
          </>
        )}

        {activeTab === 'locations' && (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Location Name</label>
              <input type="text" value={editingItem.name} onChange={(e) => handleChange(e, 'name')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Sector</label>
                <input type="text" value={editingItem.sector} onChange={(e) => handleChange(e, 'sector')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Status</label>
                <input type="text" value={editingItem.status} onChange={(e) => handleChange(e, 'status')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Coordinates</label>
                <input type="text" value={editingItem.coords} onChange={(e) => handleChange(e, 'coords')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Description</label>
              <textarea rows={4} value={editingItem.description} onChange={(e) => handleChange(e, 'description')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm font-sans"></textarea>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Upload Cover Image (.JPG/.PNG)</label>
              <input 
                type="file" 
                accept="image/jpeg, image/png"
                onChange={(e) => handleImageUpload(e, 'image')}
                className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-6 mt-4 p-4 border border-cyan-500/20 bg-[#111]/50 rounded">
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-[10px] md:text-xs uppercase font-bold tracking-widest">
                  <span className="text-cyan-500">Map Position X</span>
                  <span className="text-fuchsia-500">{editingItem.mapX || 50}%</span>
                </div>
                <input type="range" min="0" max="100" value={editingItem.mapX || 50} onChange={(e) => handleChange(e, 'mapX')} className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-cyan-500" />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-[10px] md:text-xs uppercase font-bold tracking-widest">
                  <span className="text-cyan-500">Map Position Y</span>
                  <span className="text-fuchsia-500">{editingItem.mapY || 50}%</span>
                </div>
                <input type="range" min="0" max="100" value={editingItem.mapY || 50} onChange={(e) => handleChange(e, 'mapY')} className="w-full h-2 bg-[#222] rounded-lg appearance-none cursor-pointer accent-cyan-500" />
              </div>
              <p className="col-span-2 text-white/40 font-mono text-[10px] uppercase">Use these sliders to position the CCTV node on the global map.</p>
            </div>
          </>
        )}

        {activeTab === 'timeline' && (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Year / Era</label>
              <input type="text" value={editingItem.year} onChange={(e) => handleChange(e, 'year')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Event Title</label>
              <input type="text" value={editingItem.title} onChange={(e) => handleChange(e, 'title')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Event Description</label>
              <textarea rows={4} value={editingItem.description} onChange={(e) => handleChange(e, 'description')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm font-sans"></textarea>
            </div>
          </>
        )}

        {activeTab === 'thanks' && (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Name</label>
              <input type="text" value={editingItem.name} onChange={(e) => handleChange(e, 'name')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm" />
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Note / Message</label>
              <textarea rows={4} value={editingItem.message} onChange={(e) => handleChange(e, 'message')} className="bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm font-sans"></textarea>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-cyan-500">Upload Image (.JPG/.PNG)</label>
              <input 
                type="file" 
                accept="image/jpeg, image/png"
                onChange={(e) => handleImageUpload(e, 'image')}
                className="w-full bg-[#111] border border-cyan-500/30 rounded p-3 text-white focus:border-fuchsia-500 focus:outline-none text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30" 
              />
            </div>
          </>
        )}

        {/* Form Actions */}
        <div className="pt-6 mt-6 border-t border-cyan-500/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex-1 w-full text-center md:text-left">
            {activeTab !== 'mastermind' && editingItem && !String(editingItem.id).startsWith(activeTab.charAt(0) + '_') && (
              <button 
                onClick={() => handleDelete(editingItem.id)}
                className="text-red-500/50 hover:text-red-500 font-bold uppercase tracking-widest text-xs transition-colors"
              >
                [ DELETE RECORD ]
              </button>
            )}
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button 
              onClick={() => setEditingItem(null)} 
              className="flex-1 md:flex-none px-6 py-3 rounded text-xs md:text-sm font-bold uppercase tracking-widest text-cyan-500/50 hover:text-cyan-400 transition-colors bg-transparent border border-cyan-500/30"
            >
              Abort
            </button>
            <button 
              onClick={handleSave} 
              className="flex-1 md:flex-none px-6 py-3 bg-fuchsia-500 hover:bg-fuchsia-400 text-black rounded text-xs md:text-sm font-black uppercase tracking-widest transition-colors shadow-[0_0_20px_rgba(255,0,255,0.4)] flex items-center justify-center gap-2"
            >
              <Save size={16} /> Override Data
            </button>
          </div>
        </div>

      </div>
    );
  };

  return (
    <div className="w-full h-screen bg-[#050505] text-white flex flex-col font-sans relative overflow-hidden">
      {/* Hacker Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

      {/* CMS Header */}
      <header className="w-full h-16 shrink-0 border-b border-cyan-500/20 flex items-center justify-between px-4 md:px-8 bg-[#0a0a0a]/80 backdrop-blur-xl relative z-20">
        <div className="flex items-center gap-2 md:gap-4">
          <Activity size={20} className="text-fuchsia-500 animate-pulse" />
          <h1 className="text-lg md:text-xl font-black tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-500">
            SYNDICATE_CMS
          </h1>
        </div>
        <div className="flex items-center gap-4 md:gap-6">
          <span className="hidden md:inline font-mono text-xs text-cyan-500/40">SYS_ADMIN // ROOT ACCESS</span>
          <button onClick={() => setIsAuthenticated(false)} className="text-cyan-500/50 hover:text-fuchsia-500 transition-colors flex items-center gap-2">
            <LogOut size={16} />
            <span className="hidden md:inline text-xs uppercase font-bold tracking-widest">Terminate Session</span>
          </button>
        </div>
      </header>

      {/* CMS Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative z-10">
        
        {renderSidebar()}

        {/* CMS Main Area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative bg-[#050505]/50 backdrop-blur-md">
          
          {/* List Area */}
          {activeTab !== 'community' && activeTab !== 'settings' && (
            <div className={`w-full md:w-1/3 h-1/2 md:h-full border-b md:border-b-0 md:border-r border-cyan-500/20 bg-[#0a0a0a]/50 p-4 md:p-6 overflow-hidden flex flex-col ${editingItem && 'hidden md:flex'}`}>
              <h2 className="text-lg md:text-xl font-black uppercase tracking-widest mb-4 text-cyan-400">Database: <span className="text-fuchsia-500">{activeTab}</span></h2>
              {renderItemList()}
            </div>
          )}

          {/* Edit Form Area */}
          <div className={`flex-1 p-4 md:p-12 overflow-y-auto custom-scrollbar relative ${!editingItem && activeTab !== 'community' && activeTab !== 'settings' && 'hidden md:block'}`}>
            <div className="max-w-3xl mx-auto h-full">
              {activeTab === 'community' || activeTab === 'settings' ? (
                renderFormFields()
              ) : editingItem ? (
                renderFormFields()
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-cyan-500/30 font-mono text-xs md:text-sm uppercase tracking-widest text-center px-8 border border-dashed border-cyan-500/20 rounded">
                  <Terminal size={48} className="mb-4 text-cyan-500/20" />
                  Select an entry from the database to edit or create a new one.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminGateway;
