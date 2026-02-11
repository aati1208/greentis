import React, { useState, useEffect, useRef } from 'react';
import { GlassCard } from './GlassUI';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const GallerySection: React.FC = () => {
  // Original unique images
  const baseImages = [
    { 
      url: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&q=80&w=800", 
      label: "Nawadnianie Zraszaczy", 
    },
    { 
      url: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800", 
      label: "Zadbana Zieleń", 
    },
    { 
      url: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200", 
      label: "Kompleksowe Realizacje", 
    },
  ];

  // We create 4 copies to ensure smooth infinite scrolling buffer
  // [Set 0] [Set 1] [Set 2] [Set 3]
  // We start at Set 1. If we reach Set 3, we jump back to Set 2 without animation.
  // If we reach Set 0, we jump forward to Set 1 without animation.
  const images = [...baseImages, ...baseImages, ...baseImages, ...baseImages];
  
  // Start index at the beginning of the second set (index 3 if length is 3)
  const startIndex = baseImages.length;
  
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleItems, setVisibleItems] = useState(3);
  const [isResetting, setIsResetting] = useState(false);

  // Responsive items count
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setVisibleItems(1);
      else if (window.innerWidth < 1024) setVisibleItems(2);
      else setVisibleItems(3);
    };
    
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle the "Infinite" reset logic
  useEffect(() => {
    if (!isResetting) return;
    
    // Once the reset frame is rendered (duration 0), turn transitions back on
    const timer = setTimeout(() => {
      setIsResetting(false);
    }, 50);
    return () => clearTimeout(timer);
  }, [isResetting]);

  // Auto-slide logic
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      handleNext();
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, isResetting]); // Re-create interval if paused or resetting changes

  const handleNext = () => {
    if (isResetting) return;
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (isResetting) return;
    setCurrentIndex((prev) => prev - 1);
  };

  // Check limits after animation completes to seamlessly jump index
  const onAnimationComplete = () => {
    // If we have scrolled into the last set
    if (currentIndex >= baseImages.length * 3) {
      setIsResetting(true);
      setCurrentIndex(currentIndex - baseImages.length);
    }
    // If we have scrolled into the first set (backwards)
    else if (currentIndex < baseImages.length) {
      setIsResetting(true);
      setCurrentIndex(currentIndex + baseImages.length);
    }
  };

  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Nasze Realizacje</h2>
          <p className="text-gray-600 text-lg">Zobacz ogrody, które zyskały nowe życie dzięki Greentis.</p>
        </motion.div>
        
        <div className="flex items-center gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex gap-4 border-l border-gray-200 pl-6"
          >
             <div className="text-right group">
               <motion.p 
                 whileHover={{ scale: 1.1 }}
                 className="text-4xl font-bold text-brand-accent"
               >
                 40%
               </motion.p>
               <p className="text-sm text-gray-500 font-medium uppercase tracking-widest">Mniej Wody</p>
             </div>
          </motion.div>
        </div>
      </div>

      {/* Slider Container with Navigation Arrows */}
      <div 
        className="relative -mx-4 px-4 py-8 group/slider"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Left Arrow - Absolute Positioned */}
        <button 
          onClick={handlePrev}
          className="absolute left-6 md:-left-4 lg:-left-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md border border-white/40 text-gray-800 shadow-lg flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all hover:scale-110 opacity-0 group-hover/slider:opacity-100 md:opacity-100"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow - Absolute Positioned */}
        <button 
          onClick={handleNext}
          className="absolute right-6 md:-right-4 lg:-right-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md border border-white/40 text-gray-800 shadow-lg flex items-center justify-center hover:bg-brand-accent hover:text-white transition-all hover:scale-110 opacity-0 group-hover/slider:opacity-100 md:opacity-100"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>

        {/* Mask */}
        <div className="overflow-hidden w-full touch-pan-y">
          <motion.div 
            className="flex cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = Math.abs(offset.x) * velocity.x;
              const swipeThreshold = 50;
              if (offset.x < -swipeThreshold) handleNext();
              else if (offset.x > swipeThreshold) handlePrev();
            }}
            animate={{ 
              x: `-${currentIndex * (100 / visibleItems)}%` 
            }}
            transition={{ 
              duration: isResetting ? 0 : 0.6, 
              ease: "circOut",
              type: "tween" 
            }}
            onAnimationComplete={onAnimationComplete}
          >
            {images.map((img, idx) => (
              <div 
                key={idx} 
                className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-3 box-border select-none"
              >
                <GlassCard className="p-0 overflow-hidden relative group h-[400px] border-none flex shadow-lg hover:shadow-2xl transition-all duration-300 pointer-events-none md:pointer-events-auto">
                  <img 
                    src={img.url} 
                    alt={img.label} 
                    className="w-full h-full object-cover block pointer-events-none transition-transform duration-700 group-hover:scale-110" 
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 transform translate-y-4 group-hover:translate-y-0">
                    <p className="text-brand-accent text-xs font-bold uppercase tracking-[0.2em] mb-2">Projekt Greentis</p>
                    <p className="text-white text-2xl font-bold leading-tight">{img.label}</p>
                    <div className="h-1 bg-brand-accent mt-4 rounded-full w-[30%]" />
                  </div>
                </GlassCard>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};