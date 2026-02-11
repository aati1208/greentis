import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Background: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#fafbf9]">
      {/* 1. Design Grid - Blueprint style */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{ 
          backgroundImage: `
            linear-gradient(to right, #78b844 1px, transparent 1px),
            linear-gradient(to bottom, #78b844 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }} 
      />
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(#78b844 1.5px, transparent 1.5px)`,
          backgroundSize: '20px 20px',
        }} 
      />

      {/* 2. Animated Organic Blobs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-5%] w-[70vw] h-[70vw] bg-brand-accent/10 rounded-full blur-[120px] mix-blend-multiply opacity-30"
      />
      
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          x: [0, -80, 0],
          y: [0, 100, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[10%] right-[-10%] w-[60vw] h-[60vw] bg-blue-100/40 rounded-full blur-[100px] mix-blend-multiply opacity-40"
      />

      {/* 3. Floating Nature Elements (Parallax Silhouettes) */}
      <motion.div 
        style={{ y: y1, rotate: rotate }}
        className="absolute top-[20%] right-[10%] opacity-[0.03] pointer-events-none hidden lg:block"
      >
        <svg width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="#78b844" strokeWidth="0.1">
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
          <path d="M12 2v16" />
        </svg>
      </motion.div>

      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-[15%] left-[5%] opacity-[0.05] pointer-events-none hidden lg:block"
      >
        <svg width="300" height="600" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 200C50 200 80 150 80 100C80 50 50 0 50 0C50 0 20 50 20 100C20 150 50 200 50 200Z" stroke="#78b844" strokeWidth="0.5" />
          <path d="M50 200V0" stroke="#78b844" strokeWidth="0.2" />
        </svg>
      </motion.div>

      {/* 4. Fine Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: 0.1 
          }}
          animate={{ 
            y: ["-20px", "20px", "-20px"],
            opacity: [0.1, 0.4, 0.1]
          }}
          transition={{ 
            duration: 5 + Math.random() * 10, 
            repeat: Infinity,
            delay: i * 0.5
          }}
          className="absolute w-1 h-1 rounded-full bg-brand-accent/30 pointer-events-none"
        />
      ))}

      {/* 5. Vignette & Grain */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/20 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
    </div>
  );
};