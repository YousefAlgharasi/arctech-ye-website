import { useEffect, useState } from 'react';
import type { Language, StationId } from './content/siteContent';
import { ambientAudio } from './audio/ambientAudio';
import { LoadingScreen } from './components/LoadingScreen';
import { Scene25D } from './components/Scene25D';
import { HudOverlay } from './components/HudOverlay';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [activeStation, setActiveStation] = useState<StationId>('hub');
  const [hasOpenedWebsiteOnce, setHasOpenedWebsiteOnce] = useState(false);
  const [lastWebsiteSection, setLastWebsiteSection] =
    useState<Exclude<StationId, 'hub'>>('services');
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeStation !== 'hub') {
        ambientAudio.playTransitionChime();
        setActiveStation('hub');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeStation]);

  useEffect(() => {
    return () => {
      ambientAudio.dispose();
    };
  }, []);

  const handleEnterStudio = () => {
    setHasEntered(true);
    // Audio stays muted by default until the user clicks the Sound button
  };

  const handleSelectStation = (id: StationId) => {
    if (id !== activeStation && !isMuted) {
      ambientAudio.playTransitionChime();
    }
    if (id !== 'hub') {
      setHasOpenedWebsiteOnce(true);
      setLastWebsiteSection(id);
    }
    setActiveStation(id);
  };

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleToggleMute = () => {
    const muted = ambientAudio.toggleMute();
    setIsMuted(muted);
  };

  return (
    <main style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative', background: '#070B12' }}>
      <Scene25D
        activeStation={activeStation}
        hasOpenedWebsiteOnce={hasOpenedWebsiteOnce}
        lastWebsiteSection={lastWebsiteSection}
        onSelectStation={handleSelectStation}
        language={language}
        onToggleLanguage={handleToggleLanguage}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Show floating HUD only in Room View; when inside the full-width website, the website navbar handles everything */}
      {hasEntered && activeStation === 'hub' && (
        <HudOverlay
          onSelectStation={handleSelectStation}
          language={language}
          onToggleLanguage={handleToggleLanguage}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      )}

      {!hasEntered && (
        <LoadingScreen
          language={language}
          onToggleLanguage={handleToggleLanguage}
          onEnter={handleEnterStudio}
        />
      )}
    </main>
  );
}

export default App;
