import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsOpen(false); // Fermer le menu mobile après changement de langue
  };

  const NavLink = ({ to, children }) => (
    <Link 
      to={to} 
      className="text-gray-600 hover:text-indigo-600 transition font-medium"
      onClick={() => setIsOpen(false)}
    >
      {children}
    </Link>
  );

  const Dropdown = ({ label, children }) => (
    <div className="relative group">
      <button className="flex items-center gap-1 text-gray-600 group-hover:text-indigo-600 transition font-medium py-2">
        {label} <ChevronDown className="w-4 h-4" />
      </button>
      <div className="absolute left-0 mt-0 w-56 bg-white rounded-lg shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-gray-100">
        {children}
      </div>
    </div>
  );

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-2xl font-bold text-indigo-600 tracking-tight">BANATECH</Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/">{t('nav.home')}</NavLink>
            
            <Dropdown label={t('nav.domains')}>
              <Link to="/domaines#electronique" className="block px-4 py-3 hover:bg-indigo-50 text-gray-700 text-sm">{t('nav.electronics')}</Link>
              <Link to="/domaines#informatique" className="block px-4 py-3 hover:bg-indigo-50 text-gray-700 text-sm">{t('nav.it')}</Link>
              <Link to="/domaines#telecom" className="block px-4 py-3 hover:bg-indigo-50 text-gray-700 text-sm">{t('nav.telecom')}</Link>
            </Dropdown>

            <Dropdown label={t('nav.projects')}>
              <Link to="/projets?filter=under_study" className="block px-4 py-3 hover:bg-indigo-50 text-gray-700 text-sm">{t('nav.under_study')}</Link>
              <Link to="/projets?filter=in_progress" className="block px-4 py-3 hover:bg-indigo-50 text-gray-700 text-sm">{t('nav.in_progress')}</Link>
              <Link to="/projets?filter=client_project" className="block px-4 py-3 hover:bg-indigo-50 text-gray-700 text-sm">{t('nav.client_projects')}</Link>
            </Dropdown>

            <NavLink to="/a-propos">{t('nav.about')}</NavLink>
            <NavLink to="/blog">{t('nav.blog')}</NavLink>
            <NavLink to="/contact">{t('nav.contact')}</NavLink>
          </nav>

          {/* Right Side: Lang + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 border border-gray-200 px-3 py-1.5 rounded-lg transition">
                <Globe className="w-4 h-4" /> {i18n.language.toUpperCase()}
              </button>
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 border border-gray-100">
                {[
                  { code: 'fr', label: 'Français' },
                  { code: 'en', label: 'English' },
                  { code: 'zh', label: '中文' },
                  { code: 'ru', label: 'Русский' },
                  { code: 'es', label: 'Español' },
                  { code: 'tr', label: 'Türkçe' }
                ].map((lang) => (
                  <button 
                    key={lang.code} 
                    onClick={() => changeLanguage(lang.code)} 
                    className="block w-full text-left px-4 py-2 hover:bg-indigo-50 text-sm text-gray-700"
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
            <Link to="/contact" className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition">
              {t('nav.contact')}
            </Link>
          </div>

          {/* Mobile Burger */}
          <button className="md:hidden text-gray-600 p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-3 shadow-lg max-h-[80vh] overflow-y-auto">
          <NavLink to="/">{t('nav.home')}</NavLink>
          
          <p className="font-bold text-gray-900 mt-4 text-sm uppercase tracking-wide">{t('nav.domains')}</p>
          <Link to="/domaines#electronique" className="block pl-4 text-gray-600 py-1" onClick={() => setIsOpen(false)}>{t('nav.electronics')}</Link>
          <Link to="/domaines#informatique" className="block pl-4 text-gray-600 py-1" onClick={() => setIsOpen(false)}>{t('nav.it')}</Link>
          <Link to="/domaines#telecom" className="block pl-4 text-gray-600 py-1" onClick={() => setIsOpen(false)}>{t('nav.telecom')}</Link>
          
          <p className="font-bold text-gray-900 mt-4 text-sm uppercase tracking-wide">{t('nav.projects')}</p>
          <Link to="/projets?filter=under_study" className="block pl-4 text-gray-600 py-1" onClick={() => setIsOpen(false)}>{t('nav.under_study')}</Link>
          <Link to="/projets?filter=in_progress" className="block pl-4 text-gray-600 py-1" onClick={() => setIsOpen(false)}>{t('nav.in_progress')}</Link>
          <Link to="/projets?filter=client_project" className="block pl-4 text-gray-600 py-1" onClick={() => setIsOpen(false)}>{t('nav.client_projects')}</Link>
          
          <NavLink to="/a-propos">{t('nav.about')}</NavLink>
          <NavLink to="/blog">{t('nav.blog')}</NavLink>
          
          <Link 
            to="/contact" 
            className="block bg-indigo-600 text-white text-center py-3 rounded-lg mt-4 font-semibold"
            onClick={() => setIsOpen(false)}
          >
            {t('nav.contact')}
          </Link>
        </div>
      )}
    </header>
  );
}