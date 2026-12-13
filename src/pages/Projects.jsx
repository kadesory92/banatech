import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowRight, Filter } from 'lucide-react';

export default function Projects() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // 1. Lire le filtre depuis l'URL, par défaut 'all'
  const urlFilter = searchParams.get('filter') || 'all';
  const [filter, setFilter] = useState(urlFilter);

  // 2. Mettre à jour l'URL quand le filtre change via les boutons (sync avec le menu)
  useEffect(() => {
    if (filter !== 'all') {
      setSearchParams({ filter });
    } else {
      setSearchParams({});
    }
  }, [filter, setSearchParams]);

  const projects = t('projects.items', { returnObjects: true });

  const images = [
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1517420879524-86d64ac2f339?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1559297434-fae8a1916a79?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.statusKey === filter);

  const getStatusColor = (status) => {
    if (status.includes('chantier') || status.includes('Progress')) return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    if (status.includes('étude') || status.includes('Study')) return 'bg-amber-100 text-amber-700 border-amber-200';
    if (status.includes('Livré') || status.includes('Client') || status.includes('Delivered')) return 'bg-indigo-100 text-indigo-700 border-indigo-200';
    return 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div className="bg-gray-50">
      {/* ============ HERO PROJETS ============ */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-72 h-72 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-indigo-300 font-semibold uppercase tracking-wider text-sm mb-4"
          >
            {t('projects.eyebrow')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            {t('projects.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-indigo-200"
          >
            {t('projects.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* ============ STATS GLOBALES ============ */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: projects.length, l: t('projects.stats.total') },
              { n: projects.filter(p => p.statusKey === 'in_progress').length, l: t('projects.stats.in_progress') },
              { n: projects.filter(p => p.statusKey === 'under_study').length, l: t('projects.stats.under_study') },
              { n: projects.filter(p => p.statusKey === 'client_project').length, l: t('projects.stats.client_projects') }
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-3xl md:text-4xl font-bold text-indigo-600">{s.n}</p>
                <p className="text-sm text-gray-600 mt-1">{s.l}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FILTRES ============ */}
      <section className="py-12 bg-white sticky top-20 z-30 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Filter className="w-5 h-5 text-gray-400" />
            {[
              { key: 'all', label: t('projects.filters.all') },
              { key: 'in_progress', label: t('projects.filters.in_progress') },
              { key: 'under_study', label: t('projects.filters.under_study') },
              { key: 'client_project', label: t('projects.filters.client_projects') }
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                  filter === f.key
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============ GRILLE PROJETS ============ */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((p, i) => (
                <motion.article
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition border border-gray-100 group"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img
                      src={images[i % images.length]}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <span className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-bold border ${getStatusColor(p.status)}`}>
                      {p.status}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4 text-white text-sm">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {p.year || '2026'}</span>
                      {p.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {p.location}</span>}
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-indigo-600 transition">{p.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{p.desc}</p>

                    {p.technologies && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {p.technologies.map((tech, idx) => (
                          <span key={idx} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Users className="w-4 h-4" />
                        <span>{p.team || t('projects.default_team')}</span>
                      </div>
                      <a href="/contact" className="inline-flex items-center text-indigo-600 font-semibold text-sm hover:gap-2 transition-all">
                        {t('projects.learn_more')} <ArrowRight className="w-4 h-4 ml-1" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
            
            {/* Message si aucun projet ne correspond au filtre */}
            {filteredProjects.length === 0 && (
              <div className="col-span-full text-center py-20 text-gray-500">
                <p>Aucun projet ne correspond à ce filtre pour le moment.</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ============ ROADMAP ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
              {t('projects.roadmap.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('projects.roadmap.title')}</h2>
            <p className="text-gray-600">{t('projects.roadmap.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {t('projects.roadmap.steps', { returnObjects: true }).map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100"
              >
                <div className="text-4xl font-bold text-indigo-600 mb-3">0{i + 1}</div>
                <h3 className="font-bold text-gray-900 mb-2">{step.year}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl px-6 py-16 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('projects.cta.title')}</h2>
            <p className="text-indigo-100 mb-8 max-w-xl mx-auto">{t('projects.cta.text')}</p>
            <a href="/contact" className="inline-block bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-indigo-50 transition">
              {t('projects.cta.button')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}