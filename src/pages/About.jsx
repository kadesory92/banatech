import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Target, Eye, Heart, Award, Users, Globe, Zap, Shield,
  CheckCircle, TrendingUp, Lightbulb, Rocket
} from 'lucide-react';

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="bg-white">
      {/* ============ HERO ============ */}
      <section className="relative py-24 bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-indigo-300 font-semibold uppercase tracking-wider text-sm mb-4"
          >
            {t('about.eyebrow')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            {t('about.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-indigo-200 italic"
          >
            "{t('about.quote')}"
          </motion.p>
        </div>
      </section>

      {/* ============ NOTRE HISTOIRE ============ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
                {t('about.story.eyebrow')}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('about.story.title')}</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>{t('about.story.p1')}</p>
                <p>{t('about.story.p2')}</p>
                <p>{t('about.story.p3')}</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
                  alt="Notre histoire"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-indigo-600 text-white rounded-xl shadow-xl p-6 max-w-xs hidden md:block">
                <p className="text-4xl font-bold mb-1">2024</p>
                <p className="text-sm text-indigo-100">{t('about.story.founded')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ MISSION / VISION / VALEURS ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { icon: <Target className="w-8 h-8" />, title: t('about.mvv.mission.title'), desc: t('about.mvv.mission.desc'), color: "bg-indigo-100 text-indigo-600" },
              { icon: <Eye className="w-8 h-8" />, title: t('about.mvv.vision.title'), desc: t('about.mvv.vision.desc'), color: "bg-emerald-100 text-emerald-600" },
              { icon: <Heart className="w-8 h-8" />, title: t('about.mvv.values.title'), desc: t('about.mvv.values.desc'), color: "bg-amber-100 text-amber-600" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition border border-gray-100"
              >
                <div className={`w-16 h-16 ${item.color} rounded-xl flex items-center justify-center mb-6`}>
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CHIFFRES CLÉS ============ */}
      <section className="py-16 bg-indigo-950 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {t('about.stats.items', { returnObjects: true }).map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-4xl md:text-5xl font-bold text-indigo-400">{stat.n}</p>
                <p className="text-sm text-indigo-200 mt-2 uppercase tracking-wider">{stat.l}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VALEURS FONDAMENTALES ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
              {t('about.values.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('about.values.title')}</h2>
            <p className="text-gray-600">{t('about.values.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {t('about.values.items', { returnObjects: true }).map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-100 hover:border-indigo-200 hover:shadow-lg transition"
              >
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                  {v.icon === 'shield' && <Shield className="w-6 h-6" />}
                  {v.icon === 'zap' && <Zap className="w-6 h-6" />}
                  {v.icon === 'users' && <Users className="w-6 h-6" />}
                  {v.icon === 'globe' && <Globe className="w-6 h-6" />}
                  {v.icon === 'lightbulb' && <Lightbulb className="w-6 h-6" />}
                  {v.icon === 'award' && <Award className="w-6 h-6" />}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{v.title}</h3>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ÉQUIPE DIRIGEANTE ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
              {t('about.team.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('about.team.title')}</h2>
            <p className="text-gray-600">{t('about.team.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {t('about.team.members', { returnObjects: true }).map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-sm p-6 text-center hover:shadow-xl transition border border-gray-100"
              >
                <div className={`w-24 h-24 mx-auto mb-4 rounded-full ${m.color} text-white flex items-center justify-center text-2xl font-bold shadow-lg`}>
                  {m.initials}
                </div>
                <h3 className="font-bold text-lg text-gray-900">{m.name}</h3>
                <p className="text-sm text-indigo-600 font-medium mb-2">{m.role}</p>
                <p className="text-xs text-gray-500">{m.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CERTIFICATIONS ============ */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
              {t('about.certifications.eyebrow')}
            </p>
            <h2 className="text-3xl font-bold">{t('about.certifications.title')}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {t('about.certifications.items', { returnObjects: true }).map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 text-center border border-gray-100 hover:border-indigo-200 transition"
              >
                <Award className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
                <p className="font-bold text-gray-900 text-sm">{cert.name}</p>
                <p className="text-xs text-gray-500 mt-1">{cert.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TIMELINE ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
              {t('about.timeline.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('about.timeline.title')}</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {t('about.timeline.items', { returnObjects: true }).map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <div className="shrink-0">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold">
                    {item.year}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl px-6 py-16 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('about.cta.title')}</h2>
            <p className="text-indigo-100 mb-8 max-w-xl mx-auto">{t('about.cta.text')}</p>
            <a href="/contact" className="inline-block bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-indigo-50 transition">
              {t('about.cta.button')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}