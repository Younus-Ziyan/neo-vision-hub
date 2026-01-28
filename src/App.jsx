import React, { useState } from 'react';
import Home from './pages/Home';
import Comparison from './pages/Comparison';
import Simulation from './pages/Simulation';

function App() {
  const [tab, setTab] = useState('Home');
  // Set the default model to 'smart_city' for the refresh reset
  const [currentModel, setCurrentModel] = useState('smart_city');

  return (
    <div className="h-screen w-screen bg-[#050505] text-white relative overflow-hidden font-sans">
      
      {/* NAVIGATION PILL */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 glass px-8 py-3 rounded-full flex gap-10 items-center border border-white/10 bg-white/5 backdrop-blur-xl">
        {['Home', 'About', 'Work', 'Simulation'].map((item) => {
          const targetTab = item === 'Work' ? 'Comparison' : item;
          return (
            <button
              key={item}
              onClick={() => setTab(targetTab)}
              className={`text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-300 ${
                tab === targetTab ? 'text-white' : 'text-white/30 hover:text-white'
              }`}
            >
              {item}
            </button>
          );
        })}
      </nav>

      {/* PAGE ROUTING */}
      <main className="h-full w-full">
        {tab === 'Home' && (
          <Home currentModel={currentModel} setCurrentModel={setCurrentModel} />
        )}
        {tab === 'Comparison' && <Comparison />}
        {tab === 'Simulation' && <Simulation />}
        {tab === 'About' && (
          <div className="flex items-center justify-center h-full">
            <h2 className="text-white/20 uppercase tracking-widest">About Section</h2>
          </div>
        )}
      </main>

      {/* OVERLAYS */}
      <div className="fixed bottom-10 left-10 z-50 text-[10px] font-black tracking-widest opacity-40">EN</div>
      <div className="fixed bottom-10 right-10 z-50 flex gap-8 opacity-30 text-[10px] font-bold">
        <span>IG</span><span>TW</span><span>FB</span>
      </div>
    </div>
  );
}

export default App;