import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingPage from './components/LandingPage';
import RealmWisdom from './components/realms/RealmWisdom';
import RealmRhythm from './components/realms/RealmRhythm';
import RealmPower from './components/realms/RealmPower';
import RealmVoice from './components/realms/RealmVoice';
import MasterUnlock from './components/MasterUnlock';

const App = () => {
  const [progress, setProgress] = useState({
    wisdom: false,
    rhythm: false,
    power: false,
    voice: false,
    favoriteSpeaker: null
  });

  const [activeRealm, setActiveRealm] = useState(null);
  const [showMasterUnlock, setShowMasterUnlock] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('elysium_progress');
    if (saved) setProgress(JSON.parse(saved));
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('elysium_progress', JSON.stringify(progress));

    // Check Master Unlock
    const allUnlocked = progress.wisdom && progress.rhythm && progress.power && progress.voice;
    if (allUnlocked && !activeRealm) {
      // Only show master unlock if user is on home screen (not currently in a realm)
      setShowMasterUnlock(true);
    }
  }, [progress, activeRealm]);

  const handleRealmSelect = (realmId) => {
    setActiveRealm(realmId);
  };

  const handleRealmComplete = (realmId, data = {}) => {
    setProgress(prev => {
      const newProgress = { ...prev, [realmId]: true, ...data };
      return newProgress;
    });
    // Optional: Add delay before closing realm
    // setTimeout(() => setActiveRealm(null), 2000); // Removed auto-close at user request
  };

  const handleBack = () => setActiveRealm(null);

  // Render Active Realm
  const renderRealm = () => {
    switch (activeRealm) {
      case 'wisdom': return <RealmWisdom onComplete={(data) => handleRealmComplete('wisdom', data)} onBack={handleBack} />;
      case 'rhythm': return <RealmRhythm onComplete={(data) => handleRealmComplete('rhythm', data)} onBack={handleBack} />;
      case 'power': return <RealmPower onComplete={(data) => handleRealmComplete('power', data)} onBack={handleBack} />;
      case 'voice': return <RealmVoice onComplete={(data) => handleRealmComplete('voice', data)} onBack={handleBack} />;
      default: return null;
    }
  };

  if (activeRealm) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="realm-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="min-h-screen w-full bg-background relative overflow-hidden"
        >
          {renderRealm()}
        </motion.div>
      </AnimatePresence>
    );
  }

  if (showMasterUnlock) {
    return <MasterUnlock progress={progress} />;
  }

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-black">
      <LandingPage progress={progress} onSelectRealm={handleRealmSelect} />
    </div>
  );
};

export default App;
