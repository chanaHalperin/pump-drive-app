import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locale/en.json';
import he from './locale/he.json';

const resources = {
    en: {
        translation: {
            ...en
        }
    },
    he: {
        translation: {
            ...he
        }
    }

};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        lng: 'he',
        fallbackLng: 'he',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
