import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Wifi, Car, Shield, Zap, BarChart3 } from 'lucide-react';

const SmartStreets = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  const features = [
    {
      icon: Cpu,
      title: 'AI Traffic Flow',
      description: 'Real-time optimization reducing congestion by 60%',
      color: '#00d4ff',
    },
    {
      icon: Wifi,
      title: 'Smart Connectivity',
      description: 'City-wide 6G network for instant communication',
      color: '#00ff9d',
    },
    {
      icon: Car,
      title: 'Autonomous Mobility',
      description: 'Self-driving vehicles with zero-accident streets',
      color: '#7c3aed',
    },
    {
      icon: Shield,
      title: 'Predictive Safety',
      description: 'AI-powered surveillance preventing incidents',
      color: '#00d4ff',
    },
    {
      icon: Zap,
      title: 'Energy Harvesting',
      description: 'Pavements generating electricity from movement',
      color: '#00ff9d',
    },
    {
      icon: BarChart3,
      title: 'Data Governance',
      description: 'Real-time analytics for efficient resources',
      color: '#7c3aed',
    },
  ];

  return (
    <div ref={containerRef} className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#00ff9d] text-sm tracking-[0.2em] uppercase">Infrastructure</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            <span className="text-white">Smart </span>
            <span className="text-[#7c3aed]">Streets</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto">
            Korea's roads become living arteries of data, energy, and connectivity
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Image Side */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <img 
                src="/images/smart-streets.jpg" 
                alt="Smart Streets"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-transparent to-transparent" />
            </div>
            
            {/* Floating Stat */}
            <div className="absolute -bottom-4 -right-4 glass-card px-5 py-3">
              <div className="text-3xl font-bold text-[#00d4ff]">60%</div>
              <div className="text-white/50 text-xs">Traffic Reduced</div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  className="glass-card p-4 hover:bg-white/10 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: feature.color }} />
                  </div>
                  
                  <h3 className="text-white font-medium text-sm mb-1">{feature.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div 
          className="mt-12 glass-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '50K+', label: 'Smart Sensors', color: '#00d4ff' },
              { value: '99.9%', label: 'Uptime', color: '#00ff9d' },
              { value: '0', label: 'Traffic Deaths', color: '#7c3aed' },
              { value: '40%', label: 'Energy Saved', color: '#00d4ff' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-white/40 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SmartStreets;
