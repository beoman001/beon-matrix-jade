import React, { createContext, useContext, useState, useEffect } from 'react';

// Default Seed Data
const defaultCharacters = [
  {
    id: 'joyash',
    name: 'Joyash 090',
    faction: 'Project Rebirth',
    backstory: 'Left on the steps of St. Gregory\'s Orphanage 20 years ago, Joyash is Version 1 of a clone series meant to be the perfect vessel for R.A. Theesh\'s consciousness. Raised by Father Thomas and Bosco, he has a pure heart and terrifying abilities. At 20, his heart reaches apex compatibility. His blood burns with a neon green fire that grants him incredible, sometimes uncontrollable power.',
    stats: { strength: 95, intelligence: 80, neuralSync: 100, stamina: 90 },
    status: 'active',
    thumb: 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'zerah',
    name: 'Zerah',
    faction: 'Project Rebirth / The Orphanage',
    backstory: 'A genetic copy of Dr. Don\'s lost daughter, constructed using Joyash\'s blueprint. She is ageless, precise, and deeply devoted to Joyash. For 20 years she watched over him from the shadows of St. Gregory\'s, preserving his life until the day he was ready to face his origin.',
    stats: { strength: 80, intelligence: 95, neuralSync: 85, stamina: 85 },
    status: 'active',
    thumb: 'https://images.unsplash.com/photo-1542204637-e67bc7d41e48?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'beon',
    name: 'Beon',
    faction: 'Theesh\'s Army (Defected)',
    backstory: 'Once a combat cyborg built for Theesh\'s army, Beon died loyal to the wrong cause. Rebuilt by Dr. Don and given a conscience, he now protects Don\'s greatest mistake: Joyash. Ice-calm, calculating, and surgical with violence, he operates in perfect sync with his partner, Manu.',
    stats: { strength: 90, intelligence: 88, neuralSync: 75, stamina: 95 },
    status: 'active',
    thumb: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'manu',
    name: 'Manu',
    faction: 'Theesh\'s Army (Defected)',
    backstory: 'Built as a cyborg alongside Beon, Manu is the banked-fire aggression to Beon\'s ice. He is fiercely protective of his new found family, especially Father Bosco and Joyash. He speaks little, letting his actions and his weaponry do the talking.',
    stats: { strength: 95, intelligence: 70, neuralSync: 70, stamina: 98 },
    status: 'active',
    thumb: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'aadi',
    name: 'Aadi',
    faction: 'Temporal Integrity Command',
    backstory: 'A temporal integrity specialist sent from 2085 to 1970 to kill Project Rebirth. Trapped in the past by Theesh, Aadi survived by entering a cryo-pod in Arena X. He looks Joyash\'s age, but his eyes carry the weight of centuries. He is the ultimate hacker and strategist.',
    stats: { strength: 50, intelligence: 100, neuralSync: 95, stamina: 60 },
    status: 'active',
    thumb: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'bosco',
    name: 'Father Bosco John',
    faction: 'St. Gregory\'s Orphanage',
    backstory: 'Son of Father Thomas, Bosco is a priest who never fully left the battlefield. With a soldier\'s bearing beneath his cassock and a blade sewn into the hem, he raised Joyash and protected him until his last breath. "Go with God."',
    stats: { strength: 85, intelligence: 80, neuralSync: 40, stamina: 85 },
    status: 'kia',
    thumb: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 'alia',
    name: 'Alia',
    faction: 'Unknown',
    backstory: 'Joyash\'s neighbor and childhood friend, she seemed to live a perfectly ordinary life managing a small provisions store. Recently hired by a "multinational company," she is actually the secretary to Joshua at the Arctic Glacier Lab. Her true allegiance remains a mystery.',
    stats: { strength: 40, intelligence: 85, neuralSync: 50, stamina: 60 },
    status: 'active',
    thumb: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  }
];

const defaultWeapons = [
  {
    id: 'w1',
    name: 'Wrist-Gun Model 7',
    type: 'Cyborg Armament',
    image: 'https://images.unsplash.com/photo-1595590424283-b8f1784cb2c8?q=80&w=400&auto=format&fit=crop',
    ammo: 'Unlimited (Battery)',
    fireRate: 'High',
    damage: 65,
    recoil: 'Low',
    history: 'Standard issue integrated wrist-weaponry for Theesh\'s cyborg combatants, notably used by Reya during the assault on Arena X.',
    attachments: ['Laser Sight', 'Armor Piercing Rounds']
  },
  {
    id: 'w2',
    name: 'Bosco\'s Hidden Blade',
    type: 'Melee',
    image: 'https://images.unsplash.com/photo-1584844697920-562725514f08?q=80&w=400&auto=format&fit=crop',
    ammo: 'N/A',
    fireRate: 'Melee',
    damage: 90,
    recoil: 'None',
    history: 'A blade sewn into the hem of Father Bosco\'s cassock. Used in conjunction with Kalaripayattu martial arts, it is a deadly tool for a priest who never forgot how to fight.',
    attachments: ['Serrated Edge']
  },
  {
    id: 'w3',
    name: 'Trans Jacob\'s Long Rifle',
    type: 'Sniper / Heavy',
    image: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?q=80&w=400&auto=format&fit=crop',
    ammo: '10/30',
    fireRate: 'Bolt Action',
    damage: 100,
    recoil: 'Severe',
    history: 'The weapon that took Father Bosco\'s life. Fired from the back of a moving Hummer, it requires incredible cybernetic stability to use accurately.',
    attachments: ['Variable Zoom Scope', 'Stabilizer']
  },
  {
    id: 'w4',
    name: 'AK-47 (Tailored)',
    type: 'Assault Rifle',
    image: 'https://images.unsplash.com/photo-1550828553-626a45f958e9?q=80&w=400&auto=format&fit=crop',
    ammo: '30/120',
    fireRate: '600 RPM',
    damage: 55,
    recoil: 'Medium',
    history: 'Favored by Beon and Manu during the garage shootout. Held like an extension of their immaculate black suits, these rifles speak a language of pure, choreographed violence.',
    attachments: ['Suppressor', 'Extended Mag']
  }
];

const defaultLore = [
  {
    id: 'l1',
    title: 'Project Rebirth',
    category: 'Technology',
    image: '',
    mediaType: 'image',
    content: 'Initiated by Dr. Don under duress from R.A. Theesh, Project Rebirth was designed to create the perfect biological vessel for Theesh\'s preserved consciousness. After many flawed copies, Joyash 090 (Version 1) was the miracle. The heart is the engine, reaching apex compatibility after exactly 20 years.'
  },
  {
    id: 'l2',
    title: 'The Cassette Tape',
    category: 'Artifact',
    image: '',
    mediaType: 'image',
    content: 'Left with Joyash on the orphanage steps, the cassette contains footage from 1970s Dubai. It reveals the origins of Project Rebirth, the young Rana, and a bearded, older version of Joyash holding the original vials and documents. The tape carries a chilling warning from the older Joyash: "If you are watching this... run."'
  },
  {
    id: 'l3',
    title: 'Arena X',
    category: 'Location',
    image: '',
    mediaType: 'image',
    content: 'A sterile, futuristic chamber hidden beneath the Periyar River. Accessible only by a secret elevator disguised as a houseboat, it served as Aadi\'s cryo-sanctuary for a century. It was breached and destroyed by Theesh\'s forces, triggering the "Neural Dome" protocol.'
  }
];

const defaultLocations = [
  { id: 'loc1', name: 'St. Gregory\'s Orphanage', sector: 'Kerala Countryside', status: 'COMPROMISED', description: 'The home where Joyash was raised by Father Thomas and Bosco. A place of peace, shattered by the truth.', coords: '10.8505° N, 76.2711° E', image: '', mapX: 45, mapY: 70 },
  { id: 'loc2', name: 'Arena X', sector: 'Periyar Riverbed', status: 'DESTROYED', description: 'Hidden cryo-facility where Aadi waited for a century. Destroyed during the cyborg siege.', coords: '9.4795° N, 77.0504° E', image: '', mapX: 48, mapY: 75 },
  { id: 'loc3', name: 'The Citadel', sector: 'Classified', status: 'SECURED', description: 'Theesh\'s stronghold and holding facility for the Jar. The site of Trans Jacob\'s defeat and Theesh\'s unmaking.', coords: 'CLASSIFIED', image: '', mapX: 55, mapY: 45 },
  { id: 'loc4', name: 'Arctic Glacier Lab', sector: 'The Ice', status: 'UNKNOWN', description: 'A minimalist lab carved from blue ice at the edge of every map. Currently occupied by Joshua and Alia.', coords: '82.8628° N, 135.0000° W', image: '', mapX: 20, mapY: 15 },
];

const defaultTimeline = [
  { id: 't1', year: '1970', title: 'The Arrival', description: 'Aadi, a temporal integrity specialist from 2085, arrives to kill Project Rebirth. His team is slaughtered by R.A. Theesh.' },
  { id: 't2', year: '1975', title: 'The Jar', description: 'A rival faction assassinates Theesh. Dr. Don is forced to preserve Theesh\'s severed consciousness in amber fluid.' },
  { id: 't3', year: '2006', title: 'The Orphanage Steps', description: 'Joyash is left at St. Gregory\'s Orphanage by the Woman with the Green Eyes.' },
  { id: 't4', year: '2026', title: 'The Reckoning', description: 'Joyash reaches his 20th year. Trans Jacob attacks. Bosco falls. Theesh is unmade.' },
];

const defaultMastermind = {
  image: '',
  name: 'R.A. Theesh / Joshua',
  identity: 'Project Rebirth / Unknown',
  status: 'Unmade / Active'
};

const defaultVehicles = [
  {
    id: 'v1',
    name: 'The Hanuman',
    class: 'Armored SUV',
    topSpeed: 220,
    description: 'A heavily armored SUV outfitted with a plow wedge, kept under camouflage netting. Driven by Beon during the escape from Arena X, capable of smashing through barricades and surviving 100-foot cliff jumps.',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=600&auto=format&fit=crop',
    engineImg: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop',
    shieldImg: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=400&auto=format&fit=crop',
    shieldDesc: 'Thick ballistic plating and a reinforced chassis designed for pure kinetic survival.',
    modelUrl: ''
  },
  {
    id: 'v2',
    name: 'Vintage Muscle (Challenger)',
    class: 'Pursuit Interceptor',
    topSpeed: 260,
    description: 'A blood-red 67 Challenger and a black 67 Mustang GT. Utilized by Beon and Manu in perfect tandem during the brutal highway chase against Govindan\'s D-Max truck.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=600&auto=format&fit=crop',
    engineImg: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=400&auto=format&fit=crop',
    shieldImg: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=400&auto=format&fit=crop',
    shieldDesc: 'No shielding. Just raw speed, precise drifting, and the overwhelming firepower of their drivers.',
    modelUrl: ''
  }
];




const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [characters, setCharacters] = useState(() => {
    const saved = localStorage.getItem('ek_characters');
    return saved ? JSON.parse(saved) : defaultCharacters;
  });

  const [weapons, setWeapons] = useState(() => {
    const saved = localStorage.getItem('ek_weapons');
    return saved ? JSON.parse(saved) : defaultWeapons;
  });

  const [lore, setLore] = useState(() => {
    const saved = localStorage.getItem('ek_lore');
    return saved ? JSON.parse(saved) : defaultLore;
  });

  const [mastermind, setMastermind] = useState(() => {
    const saved = localStorage.getItem('ek_mastermind');
    return saved ? JSON.parse(saved) : defaultMastermind;
  });

  const [vehicles, setVehicles] = useState(() => {
    const saved = localStorage.getItem('ek_vehicles');
    return saved ? JSON.parse(saved) : defaultVehicles;
  });

  const [locations, setLocations] = useState(() => {
    const saved = localStorage.getItem('ek_locations');
    return saved ? JSON.parse(saved) : defaultLocations;
  });

  const [timeline, setTimeline] = useState(() => {
    const saved = localStorage.getItem('ek_timeline');
    return saved ? JSON.parse(saved) : defaultTimeline;
  });

  // Community members: array of { name, email, codename }
  // Migrates old string[] format automatically
  const [communityMembers, setCommunityMembers] = useState(() => {
    const saved = localStorage.getItem('ek_community_members');
    if (saved) return JSON.parse(saved);
    const oldEmails = localStorage.getItem('ek_community_emails');
    if (oldEmails) {
      const emails = JSON.parse(oldEmails);
      return emails.map((item, idx) => {
        if (typeof item === 'string') {
          return { name: 'Unknown', email: item, codename: `BMJCOMMANDO-${21 + idx}` };
        }
        return item;
      });
    }
    return [];
  });

  const [globalAudioUrl, setGlobalAudioUrl] = useState(() => {
    const saved = localStorage.getItem('ek_global_audio');
    return saved || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'; 
  });

  const [biblePdf, setBiblePdf] = useState(() => {
    return localStorage.getItem('ek_bible_pdf') || '';
  });

  const [mapBg, setMapBg] = useState(() => {
    return localStorage.getItem('ek_map_bg') || '';
  });

  const [thanksNotes, setThanksNotes] = useState(() => {
    const saved = localStorage.getItem('ek_thanks_notes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Sync to local storage
  useEffect(() => { localStorage.setItem('ek_characters', JSON.stringify(characters)); }, [characters]);
  useEffect(() => { localStorage.setItem('ek_weapons', JSON.stringify(weapons)); }, [weapons]);
  useEffect(() => { localStorage.setItem('ek_lore', JSON.stringify(lore)); }, [lore]);
  useEffect(() => { localStorage.setItem('ek_mastermind', JSON.stringify(mastermind)); }, [mastermind]);
  useEffect(() => { localStorage.setItem('ek_vehicles', JSON.stringify(vehicles)); }, [vehicles]);
  useEffect(() => { localStorage.setItem('ek_locations', JSON.stringify(locations)); }, [locations]);
  useEffect(() => { localStorage.setItem('ek_timeline', JSON.stringify(timeline)); }, [timeline]);
  useEffect(() => { localStorage.setItem('ek_community_members', JSON.stringify(communityMembers)); }, [communityMembers]);
  useEffect(() => { localStorage.setItem('ek_global_audio', globalAudioUrl); }, [globalAudioUrl]);
  useEffect(() => { localStorage.setItem('ek_bible_pdf', biblePdf); }, [biblePdf]);
  useEffect(() => { localStorage.setItem('ek_map_bg', mapBg); }, [mapBg]);
  useEffect(() => { localStorage.setItem('ek_thanks_notes', JSON.stringify(thanksNotes)); }, [thanksNotes]);

  const value = {
    characters, setCharacters,
    weapons, setWeapons,
    lore, setLore,
    mastermind, setMastermind,
    vehicles, setVehicles,
    locations, setLocations,
    timeline, setTimeline,
    communityMembers, setCommunityMembers,
    globalAudioUrl, setGlobalAudioUrl,
    biblePdf, setBiblePdf,
    mapBg, setMapBg,
    thanksNotes, setThanksNotes
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
