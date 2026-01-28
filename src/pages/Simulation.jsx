import React, { useState } from 'react';

const Simulation = () => {
  const [val, setVal] = useState(50);

  return (
    <div className="h-full w-full flex items-center justify-center pt-20 px-20">
      <div className="glass p-12 rounded-[40px] w-full max-w-4xl grid grid-cols-2 gap-20">
        <div>
          <h2 className="text-5xl font-black uppercase italic mb-10">System<br/>Simulation</h2>
          <div className="space-y-8">
            <div>
              <p className="text-[10px] uppercase tracking-widest mb-4 opacity-50">AI Integration</p>
              <input type="range" className="w-full accent-red-600" onChange={(e)=>setVal(e.target.value)} />
            </div>
            <button className="w-full py-4 bg-red-600 rounded-xl font-bold uppercase text-[10px] tracking-widest">Execute Prediction</button>
          </div>
        </div>
        <div className="bg-black/40 rounded-3xl border border-white/5 p-8 flex flex-col justify-between">
           <p className="font-mono text-[10px] text-red-600 uppercase">Live_Output: Active</p>
           <div className="text-8xl font-black italic">+{val}%</div>
           <p className="text-[10px] opacity-40 uppercase tracking-widest">Projected Efficiency Increase</p>
        </div>
      </div>
    </div>
  );
};

export default Simulation;