import React from 'react';

const ComparisonCard = ({ title, skGoal, saGoal, impact }) => {
  return (
    <div className="relative border border-red-900/30 bg-black/60 p-6 backdrop-blur-sm group hover:border-red-500 transition-all duration-300">
      {/* HUD Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-red-600"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-red-600"></div>

      <h3 className="text-red-500 font-mono text-[10px] tracking-[0.3em] uppercase mb-6 font-bold">
        // Section: {title}
      </h3>

      <div className="grid grid-cols-2 gap-8 mb-6">
        {/* South Korea Column */}
        <div className="space-y-2">
          <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold italic">KOR: Digital New Deal</p>
          <p className="text-sm font-light leading-snug text-gray-200">{skGoal}</p>
        </div>

        {/* Saudi Arabia Column */}
        <div className="space-y-2 border-l border-white/10 pl-4">
          <p className="text-[9px] text-red-500 uppercase tracking-widest font-bold italic">KSA: Vision 2030</p>
          <p className="text-sm font-light leading-snug text-gray-200">{saGoal}</p>
        </div>
      </div>

      {/* Analysis Section (This is for your rubric points!) */}
      <div className="mt-4 pt-4 border-t border-white/5">
        <p className="text-[10px] text-gray-400 italic leading-relaxed">
          <span className="text-red-600 not-italic font-bold uppercase mr-2">[Strategic Impact]</span>
          {impact}
        </p>
      </div>
    </div>
  );
};

export default ComparisonCard;