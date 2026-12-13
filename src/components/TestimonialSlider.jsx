import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    color: "indigo",
    text: "BANATECH apporte une réponse concrète au problème de la souveraineté numérique. Leur approche pragmatique, partant des composants de base, est la seule voie durable pour l'Afrique.",
    name: "Dr. Ousmane D.",
    role: "Directeur de Recherche, Université Polytechnique",
    initials: "OD"
  },
  {
    color: "emerald",
    text: "Leur prototype de gestion d'énergie a révolutionné notre façon de monitorer nos installations solaires rurales. Une équipe à l'écoute et ultra-compétente.",
    name: "Aminata K.",
    role: "CEO, GreenEnergy Solutions",
    initials: "AK"
  },
  {
    color: "amber",
    text: "Le projet d'intranet national est une idée dont le temps est venu. BANATECH a la rigueur technique et la vision politique pour le mener à bien.",
    name: "Jean-Marc T.",
    role: "Consultant en Télécommunications",
    initials: "JM"
  }
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Défilement automatique toutes les 5 secondes
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goTo = (index) => setCurrent(index);
  const goPrev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <div 
      className="relative max-w-4xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Carte du témoignage actif */}
      <div key={current} className="fade-in bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100 relative min-h-[320px] flex flex-col justify-between">
        {/* Icône de citation décorative */}
        <svg className={`w-12 h-12 text-${t.color}-200 absolute top-6 left-6 md:top-8 md:left-8`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
        </svg>

        {/* Contenu */}
        <div className="relative z-10 pt-8 md:pt-10">
          <p className="text-gray-700 italic text-lg md:text-xl leading-relaxed mb-8">
            "{t.text}"
          </p>
        </div>

        {/* Auteur */}
        <div className="flex items-center gap-4 relative z-10">
          <div className={`w-14 h-14 rounded-full bg-${t.color}-600 text-white flex items-center justify-center font-bold text-lg shrink-0`}>
            {t.initials}
          </div>
          <div>
            <p className="font-bold text-gray-900 text-lg">{t.name}</p>
            <p className="text-sm text-gray-500">{t.role}</p>
          </div>
        </div>
      </div>

      {/* Bouton Précédent */}
      <button
        onClick={goPrev}
        aria-label="Témoignage précédent"
        className="absolute top-1/2 -left-4 md:-left-6 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-300 border border-gray-100"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Bouton Suivant */}
      <button
        onClick={goNext}
        aria-label="Témoignage suivant"
        className="absolute top-1/2 -right-4 md:-right-6 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-300 border border-gray-100"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicateurs (Dots) */}
      <div className="flex justify-center items-center gap-3 mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            aria-label={`Aller au témoignage ${index + 1}`}
            className={`transition-all duration-300 rounded-full ${
              current === index 
                ? 'w-8 h-3 bg-indigo-600' 
                : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Barre de progression animée */}
      <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden max-w-xs mx-auto">
        <div 
          key={current}
          className="h-full bg-indigo-600 rounded-full"
          style={{ 
            animation: isPaused ? 'none' : 'progressBar 5s linear forwards'
          }}
        />
      </div>
    </div>
  );
}