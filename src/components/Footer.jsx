import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <p className="text-white text-2xl font-bold mb-4">BANATECH</p>
            <p className="text-sm leading-relaxed">
              Des savoir-faire locaux aux technologies avancées. Nous construisons l'indépendance technologique africaine.
            </p>
          </div>
          <div>
            <p className="text-white font-semibold mb-4">Domaines</p>
            <ul className="space-y-2 text-sm">
              <li><Link to="/domaines" className="hover:text-white transition">Électronique</Link></li>
              <li><Link to="/domaines" className="hover:text-white transition">Informatique</Link></li>
              <li><Link to="/domaines" className="hover:text-white transition">Télécoms & Aéronautique</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-4">Entreprise</p>
            <ul className="space-y-2 text-sm">
              <li><Link to="/a-propos" className="hover:text-white transition">À propos</Link></li>
              <li><Link to="/projets" className="hover:text-white transition">Nos Projets</Link></li>
              <li><Link to="/blog" className="hover:text-white transition">Blog</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-white font-semibold mb-4">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>contact@banatech.africa</li>
              <li>+221 XX XXX XX XX</li>
              <li>Dakar, Sénégal (Siège)</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-xs mt-12 pt-8 border-t border-gray-800">
          © {new Date().getFullYear()} BANATECH. Tous droits réservés. Révolution technologique africaine.
        </p>
      </div>
    </footer>
  );
}