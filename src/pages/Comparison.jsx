import React from 'react';

const Comparison = () => {
  const data = [
    { country: "South Korea", project: "Virtual Seoul", focus: "Administrative Efficiency" },
    { country: "Saudi Arabia", project: "NEOM / The Line", focus: "Cognitive Living" }
  ];

  return (
    <div className="h-full w-full flex items-center justify-center pt-20 px-20 gap-10">
      {data.map((item, i) => (
        <div key={i} className="glass p-10 rounded-3xl w-full max-w-md hover:border-red-600/50 transition-all">
          <h2 className="text-red-600 font-mono text-xs uppercase mb-4">{item.country}</h2>
          <h3 className="text-4xl font-black uppercase italic mb-6">{item.project}</h3>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed">Focus: {item.focus}</p>
          <div className="h-[1px] w-full bg-white/10" />
        </div>
      ))}
    </div>
  );
};

export default Comparison;