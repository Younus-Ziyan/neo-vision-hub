import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Car, TreePine, Zap, Recycle } from 'lucide-react';

const strategies = [
  {
    id: 'building',
    title: 'Green Building',
    description: 'All new constructions meet zero-energy standards. 227,000 public buildings converted to carbon-neutral by 2040.',
    icon: Building2,
    color: '#00ff9d',
    stat: { value: '100%', label: 'Zero-Energy New Buildings' },
  },
  {
    id: 'mobility',
    title: 'Green Mobility',
    description: 'Complete transition to electric and hydrogen vehicles. 1.13M EVs and 20K hydrogen vehicles on roads by 2030.',
    icon: Car,
    color: '#00d4ff',
    stat: { value: '0', label: 'Emission Vehicles by 2050' },
  },
  {
    id: 'forest',
    title: 'Green Forest',
    description: '30 million trees planted across the nation. Urban forests offset remaining 20% of emissions through carbon sinks.',
    icon: TreePine,
    color: '#22c55e',
    stat: { value: '30M', label: 'Trees to be Planted' },
  },
  {
    id: 'energy',
    title: 'Green Energy',
    description: 'Solar City expands to 1GW capacity. Smart grids optimize energy generation and consumption using AI.',
    icon: Zap,
    color: '#f59e0b',
    stat: { value: '1GW', label: 'Solar Capacity Target' },
  },
  {
    id: 'cycle',
    title: 'Green Cycle',
    description: 'Circular economy achieves zero landfill. Advanced recycling and waste-to-energy systems close the loop.',
    icon: Recycle,
    color: '#7c3aed',
    stat: { value: '0%', label: 'Landfill by 2050' },
  },
];

const CarbonNeutrality = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });
  const [activeStrategy, setActiveStrategy] = useState<string | null>(null);

  return (
    <div ref={containerRef} className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#00ff9d] text-sm tracking-[0.2em] uppercase">2050 Target</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            <span className="text-white">Carbon </span>
            <span className="text-[#00d4ff]">Neutral</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto">
            South Korea's five-pillar strategy to achieve net-zero emissions by 2050
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Strategy Cards */}
          <div className="space-y-3">
            {strategies.map((strategy) => {
              const Icon = strategy.icon;
              const isActive = activeStrategy === strategy.id;
              
              return (
                <motion.div
                  key={strategy.id}
                  className={`glass-card p-4 cursor-pointer transition-all duration-300 ${
                    isActive ? 'bg-white/10' : ''
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.05 }}
                  onClick={() => setActiveStrategy(isActive ? null : strategy.id)}
                  style={{ borderColor: isActive ? strategy.color : undefined }}
                >
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${strategy.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: strategy.color }} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-white">{strategy.title}</h3>
                        <span 
                          className="text-lg font-bold"
                          style={{ color: strategy.color }}
                        >
                          {strategy.stat.value}
                        </span>
                      </div>
                      <p className="text-white/40 text-sm mt-1">{strategy.stat.label}</p>
                    </div>
                  </div>
                  
                  {/* Expanded Content */}
                  <motion.div
                    initial={false}
                    animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-white/60 text-sm mt-4 pt-4 border-t border-white/10">
                      {strategy.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Visual Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <div className="glass-card p-6 h-full">
              <h3 className="text-xl font-semibold mb-6">Roadmap to 2050</h3>
              
              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-white/10" />
                
                {[
                  { year: '2025', target: 'Foundation', desc: 'Green New Deal implemented', color: '#00d4ff' },
                  { year: '2030', target: '40% Cut', desc: 'Major emission reductions', color: '#f59e0b' }, // UPDATED: Changed to Orange
                  { year: '2040', target: '70% Cut', desc: 'Near carbon-neutral', color: '#7c3aed' },
                  { year: '2050', target: 'Net Zero', desc: 'Full carbon neutrality', color: '#00ff9d' },
                ].map((milestone) => (
                  <div key={milestone.year} className="relative flex items-start gap-4 mb-6 last:mb-0">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10"
                      style={{ backgroundColor: milestone.color }}
                    >
                      <span className="text-xs font-bold text-[#010101]">{milestone.year.slice(-2)}</span>
                    </div>
                    <div>
                      <div className="font-semibold" style={{ color: milestone.color }}>{milestone.target}</div>
                      <div className="text-white/40 text-sm">{milestone.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Summary Stats */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#00ff9d]">2050</div>
                  <div className="text-white/40 text-xs">Target Year</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#00d4ff]">100%</div>
                  <div className="text-white/40 text-xs">Renewable Energy</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CarbonNeutrality;