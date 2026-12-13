import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Cpu, Code, Radio, CheckCircle, ArrowRight, Zap, Shield,
  Battery, CircuitBoard, Server, Wifi, Satellite, Plane,
  Layers, Settings, GitBranch, Box, Cpu as Chip
} from 'lucide-react';

export default function Domains() {
  const { t } = useTranslation();

  const domains = [
    {
      id: "electronique",
      title: t('domains.electronics.title'),
      icon: <Cpu className="w-10 h-10" />,
      desc: t('domains.electronics.desc'),
      items: t('domains.electronics.items', { returnObjects: true }),
      gradient: "from-indigo-500 to-purple-600",
      bgLight: "bg-indigo-50",
      textColor: "text-indigo-600",
      technologies: t('domains.electronics.technologies', { returnObjects: true }),
      useCases: t('domains.electronics.use_cases', { returnObjects: true })
    },
    {
      id: "informatique",
      title: t('domains.it.title'),
      icon: <Code className="w-10 h-10" />,
      desc: t('domains.it.desc'),
      items: t('domains.it.items', { returnObjects: true }),
      gradient: "from-emerald-500 to-teal-600",
      bgLight: "bg-emerald-50",
      textColor: "text-emerald-600",
      technologies: t('domains.it.technologies', { returnObjects: true }),
      useCases: t('domains.it.use_cases', { returnObjects: true })
    },
    {
      id: "telecom",
      title: t('domains.telecom.title'),
      icon: <Radio className="w-10 h-10" />,
      desc: t('domains.telecom.desc'),
      items: t('domains.telecom.items', { returnObjects: true }),
      gradient: "from-amber-500 to-orange-600",
      bgLight: "bg-amber-50",
      textColor: "text-amber-600",
      technologies: t('domains.telecom.technologies', { returnObjects: true }),
      useCases: t('domains.telecom.use_cases', { returnObjects: true })
    }
  ];

  const evolutionSteps = t('domains.evolution.steps', { returnObjects: true });

  return (
    <div className="bg-gray-50">
      {/* ============ HERO DOMAINES ============ */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-indigo-300 font-semibold uppercase tracking-wider text-sm mb-4"
          >
            {t('domains.eyebrow')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            {t('domains.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-indigo-200 leading-relaxed"
          >
            {t('domains.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* ============ 3 DOMAINES DÉTAILLÉS ============ */}
      {domains.map((d, i) => (
        <section key={d.id} id={d.id} className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Visuel */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`order-2 lg:order-${i % 2 === 0 ? '1' : '2'}`}
              >
                <div className={`rounded-2xl bg-gradient-to-br ${d.gradient} p-10 shadow-2xl relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 right-10 w-40 h-40 bg-white rounded-full blur-2xl"></div>
                  </div>
                  <div className="relative text-white">
                    <div className="mb-6">{d.icon}</div>
                    <h3 className="text-3xl font-bold mb-4">{d.title}</h3>
                    <p className="text-white/90 mb-8">{d.desc}</p>
                    <div className="grid grid-cols-2 gap-4">
                      {d.technologies.map((tech, idx) => (
                        <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                          <p className="text-sm font-semibold">{tech}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contenu */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`order-1 lg:order-${i % 2 === 0 ? '2' : '1'}`}
              >
                <div className={`${d.bgLight} inline-block px-4 py-1.5 rounded-full mb-4`}>
                  <span className={`${d.textColor} text-sm font-semibold`}>
                    {t('domains.section_label')} 0{i + 1}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">{d.title}</h2>
                <p className="text-gray-600 text-lg mb-8">{d.desc}</p>

                <ul className="space-y-4 mb-8">
                  {d.items.map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition"
                    >
                      <CheckCircle className={`w-6 h-6 ${d.textColor} shrink-0 mt-0.5`} />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </motion.li>
                  ))}
                </ul>

                <h4 className="font-bold text-gray-900 mb-4 text-lg">{t('domains.use_cases_title')}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {d.useCases.map((uc, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700 text-sm">
                      <ArrowRight className={`w-4 h-4 ${d.textColor}`} />
                      <span>{uc}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* ============ ÉVOLUTION TECHNIQUE (TIMELINE) ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
              {t('domains.evolution.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('domains.evolution.title')}</h2>
            <p className="text-gray-600">{t('domains.evolution.subtitle')}</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Ligne verticale */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-600 via-purple-600 to-amber-500 md:-translate-x-1/2"></div>

            {evolutionSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative mb-12 flex items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Point */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-white border-4 border-indigo-600 rounded-full md:-translate-x-1/2 z-10 shadow-lg"></div>

                {/* Contenu */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition">
                    <div className="text-indigo-600 font-bold text-sm mb-2">{step.phase}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ APPROCHE INTÉGRÉE ============ */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
              {t('domains.integrated.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('domains.integrated.title')}</h2>
            <p className="text-gray-600">{t('domains.integrated.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: <Layers className="w-8 h-8" />, title: t('domains.integrated.items.0.title'), desc: t('domains.integrated.items.0.desc'), color: "bg-indigo-100 text-indigo-600" },
              { icon: <Settings className="w-8 h-8" />, title: t('domains.integrated.items.1.title'), desc: t('domains.integrated.items.1.desc'), color: "bg-emerald-100 text-emerald-600" },
              { icon: <GitBranch className="w-8 h-8" />, title: t('domains.integrated.items.2.title'), desc: t('domains.integrated.items.2.desc'), color: "bg-amber-100 text-amber-600" }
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
                <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl px-6 py-16 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('domains.cta.title')}</h2>
            <p className="text-indigo-100 mb-8 max-w-xl mx-auto">{t('domains.cta.text')}</p>
            <a href="/contact" className="inline-block bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-indigo-50 transition">
              {t('domains.cta.button')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}