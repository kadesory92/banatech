import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import HeroSlider from '../components/HeroSlider';
import TestimonialSlider from '../components/TestimonialSlider';

import {
  Cpu, Globe, Radio, ArrowRight, CheckCircle, Shield, Zap, Users,
  Target, Lightbulb, Rocket, Award, TrendingUp, Heart, Handshake,
  ChevronDown, Mail, Send, Calendar, Clock, MapPin
} from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState(null);

  // Données des sections
  const pillars = [
    { icon: <Cpu className="w-8 h-8" />, title: t('domains.electronics.title'), desc: t('domains.electronics.desc'), color: "bg-indigo-100 text-indigo-600" },
    { icon: <Globe className="w-8 h-8" />, title: t('domains.it.title'), desc: t('domains.it.desc'), color: "bg-emerald-100 text-emerald-600" },
    { icon: <Radio className="w-8 h-8" />, title: t('domains.telecom.title'), desc: t('domains.telecom.desc'), color: "bg-amber-100 text-amber-600" },
  ];

  const values = t('home.values.items', { returnObjects: true });
  const processSteps = t('home.process.steps', { returnObjects: true });
  const featuredProjects = t('home.featured_projects.items', { returnObjects: true });
  const impacts = t('home.impact.items', { returnObjects: true });
  const team = t('home.team.members', { returnObjects: true });
  const partners = t('home.partners.items', { returnObjects: true });
  const testimonials = t('home.testimonials.items', { returnObjects: true });
  const articles = t('blog.articles', { returnObjects: true });
  const faqs = t('home.faq.items', { returnObjects: true });

  const projectImages = [
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1517420879524-86d64ac2f339?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
  ];

  const articleColors = ["from-indigo-500 to-purple-500", "from-emerald-500 to-teal-500", "from-amber-500 to-orange-500"];
  const articleTagColors = ["bg-indigo-100 text-indigo-700", "bg-emerald-100 text-emerald-700", "bg-amber-100 text-amber-700"];

  return (
    <>
      {/* ============ 1. HERO SLIDER ============ */}
      <HeroSlider />

      {/* ============ 2. MANIFESTE ============ */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">{t('manifesto.title')}</h2>
            <p className="text-xl text-gray-600 leading-relaxed">{t('manifesto.text')}</p>
          </motion.div>
        </div>
      </section>

      <section id="manifeste" className="py-10 bg-white mt-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 items-center">
          {/* <!-- Visuel --> */}
          <div className="relative hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-bana-accent/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-bana-600/20 rounded-full blur-2xl"></div>
            <img src="/images/image.jpg" alt="Équipe d'ingénieurs africains" className="relative rounded-2xl shadow-2xl w-full object-cover h-[250px] lg:h-[300px]" />
            {/* <div class="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:block">
              <p class="text-3xl font-extrabold text-bana-600">100%</p>
              <p class="text-sm text-gray-600 font-medium">Made in Africa</p>
            </div> */}
          </div>

          {/* <!-- Texte --> */}
          <div className="border text-center border-gray-300 h-full rounded-2xl px-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div className="inline-flex items-center gap-2 text-bana-600 font-bold uppercase tracking-wider text-sm mb-2 text-indigo-600">
              <span className="w-8 h-[2px] bg-bana-600 font-mono italic"></span>
              Avec BANATECH
            </div>
            <h2 className="text-xl md:text-1xl lg:text-2xl font-extrabold text-bana-900 mb-4 leading-tight font-mono italic text-purple-500 underline">
              CONSTRUSONS AUSSI LE NOTRE
            </h2>
            {/* <div class="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                <strong class="text-bana-900">BANATECH</strong> est une entreprise d’ingénierie, d’électronique et de haute technologie, spécialisée dans les matériaux et les logiciels. 
              </p>
              <p>
                Notre mission est d’amorcer une révolution technologique en Afrique fondée sur le savoir-faire local et artisanal. Nous partons des notions techniques traditionnelles pour aller vers la conception, le développement et la fabrication de nos propres technologies et systèmes.
              </p>
              <p>
                Notre objectif : <span class="text-bana-600 font-semibold">construire une indépendance technologique africaine</span>, ancrée dans nos ressources et nos compétences.
              </p>
            </div> */}
            
            <ul className="mt-2 space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-bana-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span className="text-gray-700 font-medium">Valorisation des compétences locales et traditionnelles</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-bana-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span className="text-gray-700 font-medium">Maîtrise complète de la chaîne : matière, hardware, software</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-bana-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span className="text-gray-700 font-medium">Solutions durables et adaptées aux réalités du terrain</span>
              </li>
            </ul>

            {/* <a href="#contact" class="inline-block mt-10 bg-bana-900 text-white font-semibold px-8 py-10 rounded-lg hover:bg-bana-800 transition shadow-lg">
              Rejoindre la révolution
            </a> */}
          </div>
        </div>
      </div>
      </section>

      {/* ============ 3. 3 PILIERS ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.pillars_title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('home.pillars_subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((p, i) => (
              <motion.div key={i} whileHover={{ y: -5 }} className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 hover:shadow-xl transition">
                <div className={`w-16 h-16 ${p.color} rounded-xl flex items-center justify-center mb-6`}>{p.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{p.title}</h3>
                <p className="text-gray-600 mb-6">{p.desc}</p>
                <a href="/domaines" className="inline-flex items-center text-indigo-600 font-semibold hover:gap-2 transition-all">
                  {t('home.learn_more')} <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 4. POURQUOI BANATECH (VALEURS) ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">{t('home.values.eyebrow')}</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.values.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('home.values.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-indigo-200 hover:shadow-lg transition"
              >
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
                  {v.icon === 'shield' && <Shield className="w-6 h-6" />}
                  {v.icon === 'zap' && <Zap className="w-6 h-6" />}
                  {v.icon === 'users' && <Users className="w-6 h-6" />}
                  {v.icon === 'heart' && <Heart className="w-6 h-6" />}
                </div>
                <h3 className="text-xl font-bold mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 5. NOTRE PROCESSUS ============ */}
      <section className="py-20 bg-gradient-to-br from-indigo-950 to-purple-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-indigo-300 font-semibold uppercase tracking-wider text-sm mb-3">{t('home.process.eyebrow')}</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.process.title')}</h2>
            <p className="text-indigo-200 max-w-2xl mx-auto">{t('home.process.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
              >
                <div className="text-5xl font-bold text-indigo-400 mb-3">0{i + 1}</div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-indigo-200 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 6. PROJETS PHARES ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">{t('home.featured_projects.eyebrow')}</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.featured_projects.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('home.featured_projects.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((p, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition group"
              >
                <div className="h-56 overflow-hidden relative">
                  <img src={projectImages[i]} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${p.statusColor}`}>{p.status}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">{p.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{p.desc}</p>
                  <a href="/projets" className="inline-flex items-center text-indigo-600 font-semibold text-sm hover:gap-2 transition-all">
                    {t('home.learn_more')} <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="/projets" className="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-indigo-700 transition">
              {t('home.featured_projects.see_all')}
            </a>
          </div>
        </div>
      </section>

      {/* ============ 7. CHIFFRES CLÉS ============ */}
      <section className="py-16 bg-indigo-950 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { n: "250+", l: t('home.stats.components') },
              { n: "1", l: t('home.stats.intranet') },
              { n: "100%", l: t('home.stats.local') },
              { n: "6", l: t('home.stats.languages') }
            ].map((stat, i) => (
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

      {/* ============ 8. IMPACT AFRICAIN ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">{t('home.impact.eyebrow')}</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('home.impact.title')}</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">{t('home.impact.text')}</p>
              <div className="grid grid-cols-2 gap-6">
                {impacts.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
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
                  src="/images/image.jpg"
                  alt="Impact africain"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                    <Rocket className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-indigo-600">+40%</p>
                    <p className="text-sm text-gray-600">{t('home.impact.stat_label')}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ 9. ÉQUIPE D'EXPERTS ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">{t('home.team.eyebrow')}</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.team.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('home.team.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-xl transition border border-gray-100"
              >
                <div className={`w-24 h-24 mx-auto mb-4 rounded-full ${member.color} text-white flex items-center justify-center text-2xl font-bold shadow-lg`}>
                  {member.initials}
                </div>
                <h3 className="font-bold text-lg text-gray-900">{member.name}</h3>
                <p className="text-sm text-indigo-600 font-medium mb-2">{member.role}</p>
                <p className="text-xs text-gray-500">{member.expertise}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 10. PARTENAIRES & TECHNOLOGIES ============ */}
      {/* <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-gray-500 uppercase tracking-wider mb-8 font-semibold">
            {t('home.partners.title')}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-center h-16 px-4 grayscale hover:grayscale-0 transition opacity-60 hover:opacity-100"
              >
                <div className="flex items-center gap-2 text-gray-700 font-bold text-lg">
                  <div className={`w-8 h-8 ${partner.color} rounded-lg flex items-center justify-center text-white text-sm font-bold`}>
                    {partner.letter}
                  </div>
                  {partner.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ============ 11. TÉMOIGNAGES ============ */}
      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ils soutiennent notre vision</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">La confiance de nos partenaires et de la communauté technique.</p>
            </div>

            {/* Slider Container */}
            <TestimonialSlider />
        </div>
      </section>

      {/* <section className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">{t('home.testimonials.eyebrow')}</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.testimonials.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('home.testimonials.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((tm, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition border border-gray-100"
              >
                <div className="flex gap-1 mb-4 text-amber-400">
                  {[...Array(5)].map((_, s) => (
                    <svg key={s} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">"{tm.quote}"</p>
                <footer className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full ${tm.color} text-white flex items-center justify-center font-bold`}>
                    {tm.initials}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{tm.name}</p>
                    <p className="text-xs text-gray-500">{tm.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section> */}

      {/* ============ 12. DERNIERS ARTICLES ============ */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <div>
              <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">{t('home.blog.eyebrow')}</p>
              <h2 className="text-3xl md:text-4xl font-bold">{t('home.blog.title')}</h2>
            </div>
            <a href="/blog" className="inline-flex items-center text-indigo-600 font-semibold hover:gap-2 transition-all">
              {t('home.blog.see_all')} <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((a, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition border border-gray-100"
              >
                <div className={`h-40 bg-gradient-to-br ${articleColors[i]}`}></div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <span className={`${articleTagColors[i]} px-2 py-1 rounded-full font-medium`}>{a.category}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {a.date}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 hover:text-indigo-600 cursor-pointer transition">{a.title}</h3>
                  <p className="text-gray-600 text-sm">{t('blog.read_more')}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 13. FAQ ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">{t('home.faq.eyebrow')}</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.faq.title')}</h2>
            <p className="text-gray-600">{t('home.faq.subtitle')}</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`bg-white rounded-xl border transition ${openFaq === i ? 'border-indigo-300 shadow-md' : 'border-gray-200'}`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex items-center justify-between w-full px-6 py-4 text-left font-semibold"
                >
                  <span className="text-gray-900">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-indigo-600 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-6 pb-5 text-gray-600"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 14. NEWSLETTER ============ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-10 text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">{t('home.newsletter.title')}</h2>
            <p className="text-indigo-100 mb-6 max-w-xl mx-auto">{t('home.newsletter.text')}</p>
            <form
              onSubmit={(e) => { e.preventDefault(); alert(t('home.newsletter.success')); }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                placeholder={t('home.newsletter.placeholder')}
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button type="submit" className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg hover:bg-indigo-50 transition flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> {t('home.newsletter.button')}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ============ 15. CTA FINAL ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl px-6 py-16 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.cta.title')}</h2>
            <p className="text-indigo-100 mb-8 max-w-xl mx-auto">{t('home.cta.text')}</p>
            <a href="/contact" className="inline-block bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-indigo-50 transition">
              {t('home.cta.button')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}