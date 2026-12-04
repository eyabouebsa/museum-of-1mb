import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import HomeSections from './components/HomeSections/HomeSections';
import Footer from './components/Footer/Footer';
import Timeline from './components/Timeline/Timeline';
import MuseumRoom from './components/MuseumRoom/MuseumRoom';
import HallOfShame from './components/HallOfShame/HallOfShame';
import Challenge from './components/Challenge/Challenge';
import Preloader from './components/Preloader/Preloader'; // Importé
import { periods } from './data/timeline';

export default function App() {
  const [route, setRoute] = useState('home');
  const [activePeriod, setActivePeriod] = useState(null);

  const handleNavigate = (newRoute) => {
    setRoute(newRoute);
    setActivePeriod(null);
    window.scrollTo(0, 0);
  };

  const handleSelectPeriod = (year) => {
    const period = periods.find((p) => p.year === year);
    setActivePeriod(period);
    setRoute('room');
    window.scrollTo(0, 0);
  };

  return (
    <>
      {/* Le Preloader s'affiche en premier et disparaît tout seul */}
      <Preloader />

      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
        <Navbar currentRoute={route} onNavigate={handleNavigate} />

        <main style={{ flex: 1 }}>
          {/* ACCUEIL */}
          {route === 'home' && (
            <>
              <Hero onEnter={() => handleNavigate('museum')} />
              <HomeSections onChallenge={() => handleNavigate('challenge')} />
            </>
          )}

          {/* TIMELINE */}
          {route === 'museum' && (
            <Timeline onSelectPeriod={handleSelectPeriod} />
          )}

          {/* SALLE D'EXPOSITION */}
          {route === 'room' && activePeriod && (
            <MuseumRoom
              period={activePeriod}
              onBack={() => handleNavigate('museum')}
            />
          )}

          {/* HALL DE LA HONTE */}
          {route === 'exhibition' && (
            <HallOfShame />
          )}

          {/* LE DÉFI DU DERNIER MÉGAOCTET */}
          {route === 'challenge' && (
            <Challenge />
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}