import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Ruler, Leaf, Zap, Droplets, Wind, Sun, Cpu } from 'lucide-react';

interface BuildingDetailProps {
  buildingId: string;
}

const buildingData: Record<string, {
  name: string;
  location: string;
  completion: string;
  height: string;
  vision: string;
  description: string;
  impact: string;
  image: string;
  stats: { label: string; value: string; icon: typeof Leaf; color: string }[];
  features: { title: string; description: string; icon: typeof Leaf }[];
  sustainability: { title: string; value: string; unit?: string }[];
  color: string;
}> = {
  gwanggyo: {
    name: 'Gwanggyo Power Centre',
    location: 'Suwon, Gyeonggi Province',
    completion: '2032',
    height: '280 meters',
    vision: 'To redefine sustainable energy infrastructure by creating a power center that harmonizes with nature, serves the community, and generates more clean energy than it consumes.',
    description: 'The Gwanggyo Power Centre represents a paradigm shift in how we think about energy infrastructure. Unlike traditional power plants that isolate themselves from communities, this building invites the public in with parks, observation decks, and educational facilities. The terraced design maximizes solar exposure while the vertical gardens naturally cool the structure, reducing energy consumption by 40%. The hill-shaped form creates a natural landmark that blends seamlessly with the surrounding landscape of Suwon.',
    impact: 'This project will serve as a model for future energy infrastructure across Asia, demonstrating that power generation facilities can be community assets rather than industrial eyesores. It will generate 120% of its own energy needs, feeding excess clean power back to the Suwon metropolitan area.',
    image: '/images/gwanggyo-power-centre.jpg',
    stats: [
      { label: 'Energy Output', value: '120%', icon: Zap, color: '#00ff9d' },
      { label: 'Green Coverage', value: '85%', icon: Leaf, color: '#22c55e' },
      { label: 'Water Recycled', value: '95%', icon: Droplets, color: '#00d4ff' },
    ],
    features: [
      { title: 'Vertical Forests', description: 'Over 10,000 trees and plants integrated into the building facade, creating natural air purification and biodiversity habitats.', icon: Leaf },
      { title: 'Solar Terraces', description: 'Each terrace level features integrated solar panels that generate more energy than the building consumes.', icon: Sun },
      { title: 'Public Spaces', description: 'Open parks, walking trails, and observation decks make this a community destination, not just infrastructure.', icon: MapPin },
      { title: 'Smart Grid', description: 'AI-managed energy distribution feeds excess power back to the surrounding Suwon metropolitan area.', icon: Cpu },
    ],
    sustainability: [
      { title: 'Carbon Reduction', value: '40', unit: '%' },
      { title: 'Energy Independence', value: '120', unit: '%' },
      { title: 'Species Supported', value: '150+' },
    ],
    color: '#00ff9d',
  },
  incheon: {
    name: 'Incheon Smart Tower',
    location: 'Incheon Free Economic Zone',
    completion: '2035',
    height: '350 meters',
    vision: 'To serve as the central nervous system of the Incheon smart city ecosystem, where architecture, technology, and human experience converge in a living, adaptive structure.',
    description: 'The Incheon Smart Tower is more than an office building—it is the brain of the entire Incheon Free Economic Zone. Its twisting form is designed to optimize wind flow and reduce structural load while creating an iconic visual presence. The facade features millions of micro-LEDs that can display information, art, or blend with the sky, making the building a living canvas. Inside, holographic interfaces and AI assistants guide visitors and manage all building systems in real-time.',
    impact: 'As the command center for one of Asia\'s most advanced smart cities, this tower will demonstrate how AI-integrated architecture can improve quality of life, reduce environmental impact, and create new possibilities for urban living. The building serves as a living laboratory for smart city technologies.',
    image: '/images/incheon-smart-tower.jpg',
    stats: [
      { label: 'AI Efficiency', value: '99.9%', icon: Cpu, color: '#00d4ff' },
      { label: 'LED Facade', value: '10M', icon: Zap, color: '#f59e0b' },
      { label: 'Carbon Negative', value: 'Yes', icon: Leaf, color: '#22c55e' },
    ],
    features: [
      { title: 'Holographic Lobby', description: 'Visitors are greeted by AI assistants projected as holograms, providing information and guidance in multiple languages.', icon: Cpu },
      { title: 'Adaptive Facade', description: 'The building exterior adjusts transparency and color based on weather, time of day, and events.', icon: Sun },
      { title: 'Smart Elevators', description: 'AI predicts traffic patterns and pre-positions elevators, reducing wait times by 70%.', icon: Zap },
      { title: 'Command Center', description: 'Monitors and controls all smart city systems across the Incheon Free Economic Zone.', icon: MapPin },
    ],
    sustainability: [
      { title: 'Facade Energy', value: '30', unit: '%' },
      { title: 'Water Savings', value: '60', unit: '%' },
      { title: 'Waste Reduction', value: '80', unit: '%' },
    ],
    color: '#00d4ff',
  },
  busan: {
    name: 'Busan Eco-Hub',
    location: 'Busan Eco Delta City',
    completion: '2030',
    height: '200 meters',
    vision: 'To be the heart of Korea\'s largest smart city pilot, showcasing how sustainable technology and nature can coexist to create thriving urban ecosystems.',
    description: 'The Busan Eco-Hub stands at the center of the Eco Delta City, a 12-square-kilometer smart city development. Its distinctive wing-shaped solar panels track the sun throughout the day, maximizing energy capture. Vertical wind turbines integrated into the structure generate power 24/7. The building serves as a living laboratory where new sustainable technologies are tested before being deployed across Korea. Research facilities, public spaces, and green areas make this a true community hub.',
    impact: 'As the flagship project of Eco Delta City, the Eco-Hub will demonstrate Korea\'s commitment to sustainable urban development. It will serve as a model for coastal cities worldwide facing similar challenges of urbanization and climate change. The research conducted here will influence green building standards across Asia.',
    image: '/images/busan-eco-hub.jpg',
    stats: [
      { label: 'Solar Capacity', value: '50MW', icon: Sun, color: '#f59e0b' },
      { label: 'Wind Turbines', value: '12', icon: Wind, color: '#00d4ff' },
      { label: 'Research Labs', value: '25', icon: Cpu, color: '#7c3aed' },
    ],
    features: [
      { title: 'Solar Wings', description: 'Retractable solar panel arrays that adjust angle based on sun position and weather conditions.', icon: Sun },
      { title: 'Vertical Turbines', description: 'Silent, bird-safe wind turbines integrated into the building structure generate power 24/7.', icon: Wind },
      { title: 'Living Walls', description: 'Vertical gardens on all exterior surfaces absorb CO2, reduce heat, and support urban wildlife.', icon: Leaf },
      { title: 'Research Facilities', description: '25 laboratories where scientists develop the next generation of sustainable technologies.', icon: Cpu },
    ],
    sustainability: [
      { title: 'Renewable Energy', value: '100', unit: '%' },
      { title: 'Carbon Offset', value: '200', unit: 'tons/yr' },
      { title: 'Green Space', value: '40,000', unit: 'm²' },
    ],
    color: '#7c3aed',
  },
};

const BuildingDetail = ({ buildingId }: BuildingDetailProps) => {
  const building = buildingData[buildingId];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goHome = () => {
    window.location.hash = '#/';
  };

  const goToBuilding = (id: string) => {
    window.location.hash = `#/building/${id}`;
  };

  if (!building) {
    return (
      <div className="min-h-screen bg-[#010101] flex items-center justify-center text-white px-4">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Building not found</h1>
          <button 
            onClick={goHome}
            className="text-[#00d4ff] hover:underline"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#010101] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#010101]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={goHome}
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
            
            <div className="hidden md:flex items-center gap-6">
              {Object.entries(buildingData).map(([id, b]) => (
                <button
                  key={b.name}
                  onClick={() => goToBuilding(id)}
                  className={`text-sm transition-colors ${
                    b.name === building.name ? 'text-white' : 'text-white/40 hover:text-white/70'
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative h-[60vh] mt-16">
        <img 
          src={building.image} 
          alt={building.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#010101] via-[#010101]/50 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div 
                className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
                style={{ backgroundColor: `${building.color}30`, color: building.color }}
              >
                {building.completion}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{building.name}</h1>
              <div className="flex flex-wrap items-center gap-4 md:gap-6 text-white/60 text-sm">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {building.location}
                </span>
                <span className="flex items-center gap-2">
                  <Ruler className="w-4 h-4" />
                  {building.height}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {building.completion}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        {/* Vision Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-4" style={{ color: building.color }}>The Vision</h2>
          <p className="text-lg text-white/80 leading-relaxed">{building.vision}</p>
        </motion.section>

        {/* Description Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-4 text-white">About the Project</h2>
          <p className="text-white/60 leading-relaxed">{building.description}</p>
        </motion.section>

        {/* Impact Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-4 text-white">Future Impact</h2>
          <p className="text-white/60 leading-relaxed">{building.impact}</p>
        </motion.section>

        {/* Stats Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-white">Key Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {building.stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="glass-card p-6 text-center">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${stat.color}15` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: stat.color }} />
                  </div>
                  <div className="text-3xl font-bold mb-1" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                  <div className="text-white/50 text-sm">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Features Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-white">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {building.features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="glass-card p-5">
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${building.color}15` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: building.color }} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Sustainability Impact */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-white">Sustainability Impact</h2>
          <div className="glass-card p-6">
            <div className="grid grid-cols-3 gap-6">
              {building.sustainability.map((item) => (
                <div key={item.title} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold mb-1" style={{ color: building.color }}>
                    {item.value}{item.unit || ''}
                  </div>
                  <div className="text-white/50 text-sm">{item.title}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <button 
              onClick={goHome}
              className="text-white/40 hover:text-white transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Korea 2050
            </button>
            
            <div className="flex items-center gap-4">
              {Object.entries(buildingData).map(([id, b]) => (
                <button
                  key={b.name}
                  onClick={() => goToBuilding(id)}
                  className={`text-sm transition-colors ${
                    b.name === building.name ? 'text-white' : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  {b.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BuildingDetail;
