import { useState } from 'react';
import { DarkModeProvider, useDarkMode } from './context/DarkModeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ImpactCalculator from './components/ImpactCalculator';
import ChallengeList from './components/ChallengeList';
import ChallengeDetails from './components/ChallengeDetails';
import Rewards from './components/Rewards';
import StatsSection from './components/StatsSection';
import Footer from './components/Footer';
import './App.css';

function AppContent() {
  const { darkMode } = useDarkMode();
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState(null);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
      }`}
    >
      <Navbar onCalculatorOpen={() => setCalculatorOpen(true)} />
      
      <Hero
        onGetStarted={() => {
          document.getElementById('challenges')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onCalculateImpact={() => setCalculatorOpen(true)}
      />

      <Features />

      <ChallengeList onViewDetails={(challenge) => setSelectedChallenge(challenge)} />

      <StatsSection />

      <Rewards />

      <Footer />

      {/* Modals */}
      <ImpactCalculator
        isOpen={calculatorOpen}
        onClose={() => setCalculatorOpen(false)}
      />

      <ChallengeDetails
        challenge={selectedChallenge}
        isOpen={!!selectedChallenge}
        onClose={() => setSelectedChallenge(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <DarkModeProvider>
      <AppContent />
    </DarkModeProvider>
  );
}
