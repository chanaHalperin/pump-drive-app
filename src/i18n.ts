import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locale/en.json';
import he from './locale/he.json';

const resources = {
    en: {
        translation: {
            ...en.CompanyLogin,
            ...en.Login,
            ...en.TransportsList,
            ...en.ArchiveTransports,
            ...en.Transport,
            ...en.UpdateTransport,
            ...en.MapTracking,
            ...en.DocDisplayer,
            ...en.PrivacyPolicy,
            ...en.OptionBar
        }
    },
    he: {
        translation: {
            ...he.CompanyLogin,
            ...he.Login,
            ...he.TransportsList,
            ...he.ArchiveTransports,
            ...he.Transport,
            ...he.UpdateTransport,
            ...he.MapTracking,
            ...he.DocDisplayer,
            ...he.PrivacyPolicy,
            ...he.OptionBar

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
