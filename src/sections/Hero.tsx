import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const opacity2025 = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const opacity2050 = useTransform(scrollYProgress, [0.3, 0.8], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);

  return (
    <section 
      ref={containerRef}
      className="relative h-[200vh] w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Images with Parallax */}
        <motion.div 
          className="absolute inset-0"
          style={{ scale }}
        >
          {/* 2025 Image */}
          <motion.div 
            className="absolute inset-0"
            style={{ opacity: opacity2025 }}
          >
            <img 
              src="/images/hero-seoul.jpg" 
              alt="South Korea 2025"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          </motion.div>
          
          {/* 2050 Image */}
          <motion.div 
            className="absolute inset-0"
            style={{ opacity: opacity2050 }}
          >
            <img 
              src="/images/after-seoul.jpg" 
              alt="South Korea 2050"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </motion.div>
        </motion.div>
        
        {/* Central Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.p 
              className="text-[#00d4ff] text-sm tracking-[0.3em] uppercase mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              The Future of South Korea
            </motion.p>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">
              <motion.span 
                className="inline-block text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Korea
              </motion.span>
            </h1>
            
            <motion.div 
              className="mt-4 flex items-center justify-center gap-4 text-2xl md:text-3xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="text-white/60">2025</span>
              <span className="text-[#00d4ff]">→</span>
              <span className="text-[#00ff9d]">2050</span>
            </motion.div>
            
            <motion.p 
              className="mt-8 text-lg md:text-xl text-white/70 max-w-xl mx-auto font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              From today's cities to tomorrow's{' '}
              <span className="text-[#00d4ff] font-medium">smart, carbon-neutral nation</span>
            </motion.p>
          </motion.div>
          
          {/* Stats Cards */}
          <motion.div 
            className="mt-12 grid grid-cols-3 gap-4 max-w-2xl w-full px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            {[
              { label: 'Net Zero', value: '2050', color: '#00ff9d' },
              { label: 'Smart Cities', value: '4', color: '#00d4ff' },
              { label: 'Green Coverage', value: '3x', color: '#7c3aed' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-card p-4 text-center"
              >
                <div 
                  className="text-2xl md:text-3xl font-bold"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-white/50 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
          
          {/* Scroll Indicator */}
          <motion.div 
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <span className="text-white/40 text-xs mb-2">Scroll to Explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown className="w-5 h-5 text-[#00d4ff]" />
            </motion.div>
          </motion.div>
        </div>
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#010101] to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#010101] to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
