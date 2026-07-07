import { useState } from 'react';
import { LandingPage } from './components/landing/LandingPage';
import { AppInterface } from './components/app/AppInterface';

export function App() {
  // Start on the high-conversion Web Marketing Landing Page funnel
  const [currentView, setCurrentView] = useState<'landing' | 'app'>('landing');

  if (currentView === 'app') {
    return (
      <AppInterface
        onBackToLanding={() => {
          setCurrentView('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <LandingPage
      onLaunchApp={() => {
        setCurrentView('app');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    />
  );
}

export default App;
