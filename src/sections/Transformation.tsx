import { useState, useRef, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { MoveHorizontal, Wind, Droplets, TreePine } from 'lucide-react';

const Transformation = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const stats = [
    { icon: Wind, label: 'Air Quality', before: 85, after: 10 },
    { icon: Droplets, label: 'Clean Water', before: 72, after: 98 },
    { icon: TreePine, label: 'Green Coverage', before: 28, after: 65 },
  ];

  return (
    <div className="relative py-20 px-4">
      {/* Section Header */}
      <motion.div 
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <span className="text-[#00d4ff] text-sm tracking-[0.2em] uppercase">The Vision</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
          <span className="text-white">See the </span>
          <span className="text-[#00ff9d]">Transformation</span>
        </h2>
        <p className="text-white/50 max-w-lg mx-auto">
          Drag to compare South Korea today with the carbon-neutral future of 2050
        </p>
      </motion.div>

      {/* Comparison Slider */}
      <motion.div 
        ref={containerRef}
        className="relative max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={(e) => handleMove(e.clientX)}
        onTouchStart={(e) => handleMove(e.touches[0].clientX)}
      >
        {/* BACKGROUND IMAGE: Now Today (2025) */}
        <div className="absolute inset-0">
          <img 
            src="/images/before-seoul.jpg" 
            alt="Korea 2025"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#010101]/50 to-transparent" />
        </div>
        
        {/* OVERLAY IMAGE (Clipped): Now Future (2050) */}
        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img 
            src="/images/after-seoul.jpg" 
            alt="Korea 2050"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#010101]/50 to-transparent" />
        </div>
        
        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white z-10"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-5 h-5 text-[#010101]" />
          </div>
        </div>
        
        {/* Labels: Swapped positions */}
        <div className="absolute top-4 left-4 glass-card px-4 py-2">
          <span className="text-[#00ff9d] text-xs">2050</span>
          <div className="text-white font-semibold">Future</div>
        </div>
        
        <div className="absolute top-4 right-4 glass-card px-4 py-2">
          <span className="text-white/50 text-xs">2025</span>
          <div className="text-white font-semibold">Today</div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        className="max-w-4xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {stats.map((stat) => {
          // Logic remains connected to slider position
          const currentValue = Math.round(stat.before + (stat.after - stat.before) * (sliderPosition / 100));
          const Icon = stat.icon;
          
          const progressPercentage = stat.label === 'Air Quality'
            ? ((85 - currentValue) / (85 - 10)) * 100 
            : ((currentValue - stat.before) / (stat.after - stat.before)) * 100;

          return (
            <div key={stat.label} className="glass-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#00d4ff]/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#00d4ff]" />
                </div>
                <span className="text-white/50 text-sm">{stat.label}</span>
              </div>
              
              <div className="text-3xl font-bold text-white">{currentValue}%</div>
              
              <div className="mt-3 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full rounded-full bg-gradient-to-r from-[#00d4ff] to-[#00ff9d]"
                  style={{ width: `${Math.max(0, Math.min(100, progressPercentage))}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              
              <div className="mt-2 flex justify-between text-xs text-white/40">
                <span>2025: {stat.before}%</span>
                <span>2050: {stat.after}%</span>
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default Transformation;