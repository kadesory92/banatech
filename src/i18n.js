import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// 1. Importation de tous les fichiers de traduction JSON
import translationFR from './locales/fr.json';
import translationEN from './locales/en.json';
import translationZH from './locales/zh.json';
import translationRU from './locales/ru.json';
import translationES from './locales/es.json';
import translationTR from './locales/tr.json';

// 2. Configuration des ressources avec les objets complets importés
const resources = {
  fr: { translation: translationFR },
  en: { translation: translationEN },
  zh: { translation: translationZH },
  ru: { translation: translationRU },
  es: { translation: translationES },
  tr: { translation: translationTR },
};

// 3. Initialisation d'i18next
i18n
  .use(LanguageDetector) // Détecte automatiquement la langue du navigateur
  .use(initReactI18next) // Passe i18n à react-i18next
  .init({
    resources,
    fallbackLng: 'fr', // Langue par défaut si la langue détectée n'est pas supportée
    interpolation: { 
      escapeValue: false // React échappe déjà les chaînes par défaut, pas besoin de le faire ici
    },
    detection: {
      order: ['localStorage', 'navigator'], // Ordre de détection : d'abord le stockage local, puis le navigateur
      caches: ['localStorage'] // Sauvegarde le choix de langue de l'utilisateur
    }
  });

export default i18n;