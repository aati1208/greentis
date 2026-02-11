
import React from 'react';
import { GlassCard } from './GlassUI';
import { motion, Variants } from 'framer-motion';
import { PenTool, Wrench, Settings, Droplets, Zap, Shovel } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const services = [
    {
      title: "Projektowanie",
      desc: "Indywidualne podejście. Wykonujemy precyzyjne projekty uwzględniające sekcje, ciśnienie i zasięgi zraszaczy.",
      icon: PenTool,
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      title: "Montaż Instalacji",
      desc: "Profesjonalne wykonanie z minimalną ingerencją w istniejący trawnik. Korzystamy z systemów RainBird, Hunter i Toro.",
      icon: Wrench,
      color: "text-brand-accent",
      bg: "bg-green-50"
    },
    {
      title: "Automatyzacja",
      desc: "Inteligentne sterowniki WiFi. Zarządzaj podlewaniem z telefonu z dowolnego miejsca na świecie.",
      icon: Zap,
      color: "text-yellow-500",
      bg: "bg-yellow-50"
    },
    {
      title: "Systemy Kropelkowe",
      desc: "Precyzyjne nawadnianie rabat, krzewów i żywopłotów. Woda trafia dokładnie tam, gdzie jest potrzebna.",
      icon: Droplets,
      color: "text-cyan-500",
      bg: "bg-cyan-50"
    },
    {
      title: "Serwis i Modernizacja",
      desc: "Przeglądy sezonowe, przedmuchiwanie przed zimą oraz modernizacja starych systemów na nowsze rozwiązania.",
      icon: Settings,
      color: "text-purple-500",
      bg: "bg-purple-50"
    },
    {
      title: "Zakładanie Trawników",
      desc: "Przygotowanie terenu, nawożenie ziemi, profesjonalne równanie oraz zakładanie trawnika z rolki lub siewu.",
      icon: Shovel,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    }
  ];

  // Explicitly typing variants to avoid string widening for 'ease' property
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  // Explicitly typing variants to avoid string widening for 'ease' property
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">W czym możemy pomóc?</h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Od projektu po regularny serwis – dbamy o to, by Twój ogród tętnił życiem bez zbędnego wysiłku.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {services.map((service, idx) => (
          <motion.div key={idx} variants={cardVariants}>
            <GlassCard className="p-8 h-full hover:-translate-y-3 hover:shadow-2xl transition-all duration-500 group cursor-default border-transparent hover:border-brand-accent/20">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${service.bg} ${service.color} shadow-sm group-hover:shadow-lg`}>
                <service.icon size={32} className="group-hover:animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-accent transition-colors">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base group-hover:text-gray-800 transition-colors">{service.desc}</p>
              
              <motion.div 
                className="mt-6 w-0 h-1 bg-brand-accent rounded-full transition-all duration-500 group-hover:w-12"
              />
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
