import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from './GlassUI';

export const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const videoUrl = "https://www.greentis.pl/grafika/zraszacz_video.mp4";

  // Explicitly typing variants to avoid string widening for 'ease' property
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  // Explicitly typing variants to avoid string widening for 'ease' property
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video 
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105 animate-[slowZoom_30s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70 md:to-black/30" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-6 pt-20 w-full text-center md:text-left"
      >
        <div className="max-w-4xl">
          <motion.h1 variants={itemVariants} className="text-5xl md:text-8xl font-bold text-white leading-[1.05] mb-8 tracking-tight drop-shadow-2xl">
            Twój trawnik i ogród w <br />
            <span className="text-brand-accent italic inline-block hover:scale-105 transition-transform cursor-default">pełnym rozkwicie.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-2xl drop-shadow-lg mx-auto md:mx-0">
            Projektujemy i montujemy zaawansowane systemy nawadniania, które dbają o Twój trawnik i rośliny automatycznie, oszczędzając do 40% wody.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-12 justify-center md:justify-start">
            <Button 
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="w-full sm:w-auto px-12 py-5 text-xl group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Umów konsultację
                <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              <motion.div 
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent z-0"
              />
            </Button>
            <Button 
              variant="secondary" 
              onClick={(e) => handleScrollTo(e, '#services')}
              className="w-full sm:w-auto px-12 py-5 text-xl bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-md"
            >
              Nasza oferta
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-8 items-center border-t border-white/10 pt-10 justify-center md:justify-start">
            {[
              { label: "Gwarancja 2 lata", icon: CheckCircle },
              { label: "Darmowy projekt i konsultacja", icon: CheckCircle }
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-3 group">
                <motion.div 
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="w-10 h-10 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent backdrop-blur-sm group-hover:bg-brand-accent group-hover:text-white transition-colors"
                >
                  <badge.icon size={20} />
                </motion.div>
                <span className="text-sm text-gray-200 font-semibold tracking-wide uppercase">{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer text-white/50 hover:text-white transition-colors group"
        onClick={(e: any) => handleScrollTo(e, '#services')}
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] group-hover:mb-1 transition-all">Odkryj więcej</span>
        <div className="w-1 h-12 bg-white/10 rounded-full relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute inset-0 bg-brand-accent"
          />
        </div>
      </motion.div>

      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};