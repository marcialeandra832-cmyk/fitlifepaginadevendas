import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import FitLifeApp from './components/FitLifeApp';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'app'>('landing');

  return (
    <>
      {currentView === 'landing' ? (
        <LandingPage onEnterApp={() => setCurrentView('app')} />
      ) : (
        <FitLifeApp onBackToLanding={() => setCurrentView('landing')} />
      )}
    </>
  );
}
