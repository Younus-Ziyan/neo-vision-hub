import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="relative py-12 px-4 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#00ff9d] flex items-center justify-center">
              <span className="text-[#010101] font-bold text-lg">K</span>
            </div>
            <div>
              <div className="text-white font-semibold">Korea 2050</div>
              <div className="text-white/40 text-xs">Future Vision</div>
            </div>
          </motion.div>

          {/* Links */}
          <motion.nav 
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {['About', 'Projects', 'Research', 'Contact'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/40 hover:text-white transition-colors text-sm"
              >
                {link}
              </a>
            ))}
          </motion.nav>
        </div>

        {/* Copyright */}
        <motion.div 
          className="mt-8 pt-6 border-t border-white/5 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-white/30 text-xs">
            Based on South Korea's 2050 Carbon Neutral Strategy and Green New Deal
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
