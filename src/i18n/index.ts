import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import your translation files
import enTranslation from '../assets/json/locales/en.json';
import frTranslation from '../assets/json/locales/fr.json';
import cnTranslation from '../assets/json/locales/cn.json';
import roTranslation from '../assets/json/locales/ro.json';

const resources = {
  en: {
    translation: enTranslation,
  },
  fr: {
    translation: frTranslation,
  },
  cn: {
    translation: cnTranslation,
  },
  ro: {
    translation: roTranslation,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',

    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
  });

export default i18n; 