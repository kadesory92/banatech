import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Mail, Phone, MapPin, Clock, Send, MessageSquare, ChevronDown
} from 'lucide-react';
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';
import Modal from '../components/Modal';

export default function Contact() {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e, closeModal = false) => {
    e.preventDefault();
    alert(t('contact.form.success'));
    if (closeModal) setIsModalOpen(false);
  };

  const ContactForm = ({ compact = false }) => (
    <form className="space-y-5" onSubmit={(e) => handleSubmit(e, compact)}>
      <div className={compact ? "grid grid-cols-2 gap-4" : ""}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.name')}</label>
          <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" />
        </div>
        {!compact && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.company')}</label>
            <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" />
          </div>
        )}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.email')}</label>
        <input type="email" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" />
      </div>
      {!compact && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.subject')}</label>
          <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-white">
            <option>{t('contact.form.subjects.0')}</option>
            <option>{t('contact.form.subjects.1')}</option>
            <option>{t('contact.form.subjects.2')}</option>
            <option>{t('contact.form.subjects.3')}</option>
          </select>
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('contact.form.message')}</label>
        <textarea rows={compact ? 4 : 5} required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"></textarea>
      </div>
      <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2">
        <Send className="w-4 h-4" /> {t('contact.form.submit')}
      </button>
    </form>
  );

  return (
    <div className="bg-gray-50">
      {/* ============ HERO ============ */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-indigo-300 font-semibold uppercase tracking-wider text-sm mb-4"
          >
            {t('contact.eyebrow')}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            {t('contact.hero_title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-indigo-200"
          >
            {t('contact.hero_subtitle')}
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => setIsModalOpen(true)}
            className="mt-8 inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-indigo-50 transition"
          >
            <MessageSquare className="w-5 h-5" /> {t('contact.quick_message')}
          </motion.button>
        </div>
      </section>

      {/* ============ INFOS DE CONTACT ============ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { icon: <Mail className="w-6 h-6" />, title: t('contact.info.email.title'), value: t('contact.info.email.value'), color: "bg-indigo-100 text-indigo-600" },
              { icon: <Phone className="w-6 h-6" />, title: t('contact.info.phone.title'), value: t('contact.info.phone.value'), color: "bg-emerald-100 text-emerald-600" },
              { icon: <MapPin className="w-6 h-6" />, title: t('contact.info.address.title'), value: t('contact.info.address.value'), color: "bg-amber-100 text-amber-600" },
              { icon: <Clock className="w-6 h-6" />, title: t('contact.info.hours.title'), value: t('contact.info.hours.value'), color: "bg-purple-100 text-purple-600" }
            ].map((info, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition border border-gray-100"
              >
                <div className={`w-14 h-14 ${info.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  {info.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{info.title}</h3>
                <p className="text-sm text-gray-600">{info.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FORMULAIRE PRINCIPAL + CARTE ============ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            {/* Carte et Infos */}
            <div className="relative min-h-[400px] lg:min-h-0 bg-gradient-to-br from-indigo-600 to-purple-600 p-10 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-6">{t('contact.title')}</h2>
                <p className="text-indigo-100 mb-8">{t('contact.subtitle')}</p>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-indigo-300 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold">{t('contact.info.address.title')}</p>
                      <p className="text-sm text-indigo-200">{t('contact.info.address.value')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-indigo-300 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold">{t('contact.info.email.title')}</p>
                      <p className="text-sm text-indigo-200">{t('contact.info.email.value')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-indigo-300 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold">{t('contact.info.phone.title')}</p>
                      <p className="text-sm text-indigo-200">{t('contact.info.phone.value')}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Carte interactive (iframe OpenStreetMap) - CENTRÉE SUR CONAKRY */}
              <div className="mt-8 rounded-xl overflow-hidden border-2 border-white/20 h-48">
                <iframe
                  title="map-conakry"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-13.65%2C9.55%2C-13.50%2C9.70&layer=mapnik&marker=9.6412%2C-13.5784"
                  className="w-full h-full"
                  style={{ border: 0 }}
                ></iframe>
              </div>

              {/* Réseaux sociaux */}
              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-sm text-indigo-200 mb-3">{t('contact.follow_us')}</p>
                <div className="flex gap-3">
                  {[FaFacebook, FaTwitter, FaLinkedin, FaGithub].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Formulaire */}
            <div className="p-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('contact.form.title')}</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ CONTACT ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm mb-3">
              {t('contact.faq.eyebrow')}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('contact.faq.title')}</h2>
          </div>
          <div className="space-y-4">
            {t('contact.faq.items', { returnObjects: true }).map((faq, i) => (
              <div
                key={i}
                className={`bg-gray-50 rounded-xl border transition ${openFaq === i ? 'border-indigo-300 shadow-md' : 'border-gray-200'}`}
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

      {/* ============ MODAL FORMULAIRE RAPIDE ============ */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="p-8 md:p-10">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 -m-8 md:-m-10 mb-6 p-8 rounded-t-2xl text-white">
            <h2 className="text-2xl font-bold mb-2">{t('contact.modal.title')}</h2>
            <p className="text-indigo-100 text-sm">{t('contact.modal.subtitle')}</p>
          </div>
          <div className="mt-14">
            <ContactForm compact={true} />
          </div>
        </div>
      </Modal>
    </div>
  );
}