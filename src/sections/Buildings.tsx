import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';

const buildings = [
  {
    id: 'gwanggyo',
    name: 'Gwanggyo Power Centre',
    location: 'Suwon, Gyeonggi',
    shortDesc: 'A hill-shaped architectural marvel covered in vertical gardens and solar terraces.',
    height: '280m',
    completion: '2032',
    image: '/images/gwanggyo-power-centre.jpg',
    features: ['Vertical Forests', 'Solar Integration', 'Water Recycling'],
    color: '#00ff9d',
  },
  {
    id: 'incheon',
    name: 'Incheon Smart Tower',
    location: 'Incheon Free Economic Zone',
    shortDesc: 'A twisting glass tower featuring holographic interfaces and AI-managed systems.',
    height: '350m',
    completion: '2035',
    image: '/images/incheon-smart-tower.jpg',
    features: ['Holographic Facade', 'AI Management', 'Carbon Negative'],
    color: '#00d4ff',
  },
  {
    id: 'busan',
    name: 'Busan Eco-Hub',
    location: 'Busan Eco Delta City',
    shortDesc: 'Waterfront sustainable complex with wing-like solar structures and wind turbines.',
    height: '200m',
    completion: '2030',
    image: '/images/busan-eco-hub.jpg',
    features: ['Wind Turbines', 'Solar Wings', 'Living Walls'],
    color: '#7c3aed',
  },
];

const Buildings = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  const handleExplore = (buildingId: string) => {
    // Use hash-based routing for static file compatibility
    window.location.hash = `#/building/${buildingId}`;
  };

  return (
    <section ref={containerRef} className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#7c3aed] text-sm tracking-[0.2em] uppercase">Architectural Vision</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            <span className="text-white">The New </span>
            <span className="text-[#00d4ff]">Landmarks</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto">
            Iconic structures defining Korea's 2050 landscape across the nation
          </p>
        </motion.div>

        {/* Buildings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {buildings.map((building, i) => (
            <motion.div
              key={building.id}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
            >
              <div className="glass-card overflow-hidden h-full flex flex-col">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={building.image} 
                    alt={building.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-[#010101]/30 to-transparent" />
                  
                  {/* Completion Badge */}
                  <div 
                    className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: `${building.color}30`, color: building.color }}
                  >
                    {building.completion}
                  </div>
                  
                  {/* Height Badge */}
                  <div className="absolute bottom-3 left-3 text-white/60 text-xs">
                    {building.height}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-white/40 text-xs mb-2">
                    <MapPin className="w-3 h-3" />
                    {building.location}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#00d4ff] transition-colors">
                    {building.name}
                  </h3>
                  
                  <p className="text-white/40 text-sm leading-relaxed mb-4 flex-1">
                    {building.shortDesc}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {building.features.map((feature) => (
                      <span 
                        key={feature}
                        className="px-2 py-0.5 rounded-full text-[10px]"
                        style={{ 
                          backgroundColor: `${building.color}15`,
                          color: building.color 
                        }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  {/* CTA */}
                  <button
                    onClick={() => handleExplore(building.id)}
                    className="flex items-center gap-1 text-sm font-medium transition-colors w-fit hover:opacity-80"
                    style={{ color: building.color }}
                  >
                    Explore Project
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white/30 text-sm">
            Part of South Korea's National Smart City Initiative
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Buildings;
