import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const { t } = useTranslation();

  // 1. Récupération des textes traduits depuis le fichier JSON
  const translatedSlides = t('hero.slides', { returnObjects: true });
  
  // 2. Association des images (assets) avec les textes traduits par index
  const images = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1920",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1920"
  ];

  // On s'assure que les données sont chargées avant de créer le tableau final
  const slides = Array.isArray(translatedSlides) 
    ? translatedSlides.map((slide, i) => ({ ...slide, image: images[i] || images[0] }))
    : [];

  // 3. Auto-play uniquement si les slides sont chargés
  useEffect(() => {
    if (slides.length > 0) {
      const timer = setInterval(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
      }, 6000);
      return () => clearInterval(timer);
    }
  }, [slides.length]);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  // Affichage d'un fallback pendant le chargement initial des traductions
  if (slides.length === 0) return null;

  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden bg-gray-900">
      <AnimatePresence mode='wait'>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img 
            src={slides[current].image} 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-60" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/90 to-purple-900/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-3xl text-white">
          <motion.p 
            key={`brand-${current}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-indigo-300 font-semibold uppercase tracking-wider text-sm mb-4"
          >
            {t('hero.brand')}
          </motion.p>
          
          <motion.h1 
            key={`title-${current}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            {slides[current].title}
          </motion.h1>
          
          <motion.p 
            key={`desc-${current}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl"
          >
            {slides[current].subtitle}
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <a href="/domaines" className="bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-indigo-50 transition">
              {t('hero.cta')}
            </a>
            <a href="/contact" className="border border-white/50 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition">
              {t('hero.contact_btn')}
            </a>
          </motion.div>
        </div>
      </div>

      <button 
        onClick={prev} 
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-3 rounded-full text-white transition backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button 
        onClick={next} 
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-3 rounded-full text-white transition backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setCurrent(i)} 
            className={`w-3 h-3 rounded-full transition ${i === current ? 'bg-white scale-110' : 'bg-white/40 hover:bg-white/60'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}