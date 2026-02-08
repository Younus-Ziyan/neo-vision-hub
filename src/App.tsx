import { lazy, Suspense, useState, useEffect } from 'react';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Transformation from './sections/Transformation';
import SmartStreets from './sections/SmartStreets';
import Buildings from './sections/Buildings';
import CarbonNeutrality from './sections/CarbonNeutrality';
import Timeline from './sections/Timeline';
import Footer from './sections/Footer';

// Lazy load building detail pages
const BuildingDetail = lazy(() => import('./sections/BuildingDetail'));

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Check if we're on a building detail page using hash routing
  const buildingMatch = currentPath.match(/^#\/building\/(.+)$/);
  
  if (buildingMatch) {
    const buildingId = buildingMatch[1];
    return (
      <Suspense fallback={
        <div className="min-h-screen bg-[#010101] flex items-center justify-center text-white">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white/60">Loading...</p>
          </div>
        </div>
      }>
        <BuildingDetail buildingId={buildingId} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#010101] text-white">
      <Navigation />
      
      <main>
        <section id="hero">
          <Hero />
        </section>
        <section id="transformation">
          <Transformation />
        </section>
        <section id="smart-streets">
          <SmartStreets />
        </section>
        <section id="buildings">
          <Buildings />
        </section>
        <section id="carbon">
          <CarbonNeutrality />
        </section>
        <section id="timeline">
          <Timeline />
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
