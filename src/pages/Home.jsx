import React from 'react';
import Scene from '../components/Three/Scene';

const Home = ({ currentModel, setCurrentModel }) => {
  const modelData = {
    smart_city: { label: "CORE", name: "Smart City", desc: "Digital twin of South Korea's ubiquitous urban framework." },
    sejong: { label: "DIST_01", name: "Sejong Cap.", desc: "Integrating cognitive AI with administrative urban planning." },
    songdo: { label: "DIST_02", name: "Songdo IBD", desc: "International business district built on reclaimed-land infra." }
  };

  const activeData = modelData[currentModel] || modelData.smart_city;

  return (
    // Fixed container ensures nothing moves or disappears
    <div className="fixed inset-0 w-screen h-screen bg-[#050505] overflow-hidden text-white">
      
      {/* LAYER 1: The 3D Model (Background) */}
      <div className="absolute inset-0 z-0">
        <Scene modelType={currentModel} />
      </div>

      {/* LAYER 2: The UI (Foreground Overlay) */}
      {/* pointer-events-none allows you to click "through" the empty space to rotate the city */}
      <div className="relative z-10 w-full h-full flex items-center px-24 pointer-events-none">
        
        {/* Container for text and buttons (Re-enables clicks) */}
        <div className="max-w-2xl pointer-events-auto">
          
          {/* Metadata Indicator - matches Blossom spacing */}
          <div className="flex items-center gap-4 mb-6 opacity-30">
            <span className="text-[10px] tracking-[0.5em] font-bold uppercase">
              SK_PRJ // 0{Object.keys(modelData).indexOf(currentModel) + 1}
            </span>
            <div className="w-12 h-[1px] bg-white/30"></div>
          </div>
          
          {/* Main Title - Styled like Blossom's header */}
          <h1 className="text-[90px] font-black uppercase leading-[0.8] tracking-tighter mb-8 italic">
            K-Smart<br/>Urbanism
          </h1>

          <p className="text-white/40 text-[12px] max-w-sm mb-16 leading-relaxed uppercase tracking-widest font-light">
            {activeData.desc}
          </p>

          {/* BLOSSOM STYLE PILLS */}
          <div className="flex gap-4">
            {Object.entries(modelData).map(([key, data]) => {
              const isActive = currentModel === key;
              return (
                <button 
                  key={key}
                  onClick={() => setCurrentModel(key)}
                  className={`group relative flex items-center gap-4 px-6 py-3 rounded-full transition-all duration-500 border ${
                    isActive 
                    ? 'bg-white/10 border-white/30 scale-105 shadow-2xl' 
                    : 'bg-transparent border-white/5 opacity-40 hover:opacity-100'
                  }`}
                  style={{ backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)' }}
                >
                  <div className="text-left">
                    <p className="text-[7px] tracking-[0.3em] font-bold opacity-40 uppercase mb-0.5">{data.label}</p>
                    <p className="text-[10px] font-black tracking-widest uppercase">{data.name}</p>
                  </div>
                  
                  {/* Circular Arrow Icon - Signature Blossom Detail */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    isActive ? 'bg-white border-white' : 'border-white/20'
                  }`}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 8L8 2M8 2H4M8 2V6" stroke={isActive ? "#000" : "#fff"} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Center Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-20">
        <div className="w-[1px] h-12 bg-white mb-3"></div>
        <span className="text-[8px] tracking-[0.5em] uppercase font-bold">Scroll</span>
      </div>
    </div>
  );
};

export default Home;