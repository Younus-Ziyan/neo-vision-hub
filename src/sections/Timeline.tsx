import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Rocket, Leaf, Cpu, Globe } from 'lucide-react';

const milestones = [
  {
    year: '2025',
    title: 'Foundation',
    description: 'Smart city infrastructure begins. 40% emission reduction target.',
    icon: Rocket,
    color: '#00d4ff',
    achievements: ['50,000 smart sensors', 'Green New Deal', 'AI traffic pilot'],
  },
  {
    year: '2030',
    title: 'Green Transition',
    description: 'Major shift to renewables. EVs dominate the streets.',
    icon: Leaf,
    color: '#00ff9d',
    achievements: ['1GW solar capacity', '1.13M EVs', 'Zero-energy buildings'],
  },
  {
    year: '2040',
    title: 'AI Integration',
    description: 'City-wide AI systems. 70% emission reduction achieved.',
    icon: Cpu,
    color: '#7c3aed',
    achievements: ['Autonomous transport', 'Predictive management', 'Carbon capture'],
  },
  {
    year: '2050',
    title: 'Carbon Neutral',
    description: 'Net-zero emissions. A model for sustainable living.',
    icon: Globe,
    color: '#00ff9d',
    achievements: ['100% renewable', 'Zero landfill', 'Living cities'],
  },
];

const Timeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  return (
    <div ref={containerRef} className="relative py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#7c3aed] text-sm tracking-[0.2em] uppercase">Journey</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3">
            <span className="text-white">Road to </span>
            <span className="text-[#00d4ff]">2050</span>
          </h2>
        </motion.div>

        {/* Compact Timeline */}
        <motion.div 
          className="glass-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {/* Horizontal Line Section */}
          {/* CHANGED: Increased mb-8 to mb-14 to give space for the line moving down */}
          <div className="relative mb-14"> 
            
            {/* Horizontal Line Background */}
            {/* CHANGED: Replaced top-1/2 and translate-y with top-[85px] to move line below labels */}
            <div className="absolute top-[85px] left-0 right-0 h-0.5 bg-white/10" />
            
            {/* Animated Progress Line */}
            {/* CHANGED: Updated top to [85px] to match the background line */}
            <motion.div 
              className="absolute top-[85px] left-0 h-0.5 bg-gradient-to-r from-[#00d4ff] via-[#00ff9d] to-[#7c3aed]"
              initial={{ width: 0 }}
              animate={isInView ? { width: '100%' } : {}}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            
            {/* Year Markers */}
            <div className="relative flex justify-between">
              {milestones.map((milestone) => {
                const Icon = milestone.icon;
                return (
                  <motion.div
                    key={milestone.year}
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.8 }}
                  >
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center mb-2"
                      style={{ 
                        backgroundColor: `${milestone.color}20`,
                        border: `2px solid ${milestone.color}`
                      }}
                    >
                      <Icon className="w-4 h-4" style={{ color: milestone.color }} />
                    </div>
                    <span className="text-sm font-bold" style={{ color: milestone.color }}>
                      {milestone.year}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Milestone Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {milestones.map((milestone) => (
              <div
                key={milestone.year}
                className="p-3 rounded-lg bg-white/5"
              >
                <h3 className="font-semibold text-white text-sm mb-1">{milestone.title}</h3>
                <p className="text-white/40 text-xs mb-2">{milestone.description}</p>
                <ul className="space-y-0.5">
                  {milestone.achievements.map((achievement) => (
                    <li key={achievement} className="text-[10px] text-white/30 flex items-center gap-1">
                      <span style={{ color: milestone.color }}>•</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Stat */}
        <motion.div 
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
        >
          <span className="text-white/30 text-sm">25 years to transform a nation</span>
        </motion.div>
      </div>
    </div>
  );
};

export default Timeline;