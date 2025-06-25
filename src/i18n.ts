import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locale/en.json';
import he from './locale/he.json';

const classNameFromPath = window.location.pathname.split('/')[1];

const resources = {
    en: {
        translation: {
            ...(classNameFromPath === "company-login" ? en.CompanyLogin : {}),
            ...(classNameFromPath === "login") ? en.Login : {},
            ...(classNameFromPath === "transports-list") ? en.TransportsList : {},
            ...(classNameFromPath === "archive-transports") ? en.ArchiveTransports : {},
            ...(classNameFromPath === "transport") ? en.Transport : {},
            ...(classNameFromPath === "update-transport") ? en.UpdateTransport : {},
            ...(classNameFromPath === "map-tracking") ? en.MapTracking : {},
            ...(classNameFromPath === "doc-displayer") ? en.DocDisplayer : {},
            ...(classNameFromPath === "privacy-policy") ? en.PrivacyPolicy : {}
        }
    },
    he: {
        translation: {
           ...(classNameFromPath === "company-login" ? he.CompanyLogin : {}),
            ...(classNameFromPath === "login") ? he.Login : {},
            ...(classNameFromPath === "transports-list") ? he.TransportsList : {},
            ...(classNameFromPath === "archive-transports") ? he.ArchiveTransports : {},
            ...(classNameFromPath === "transport") ? he.Transport : {},
            ...(classNameFromPath === "update-transport") ? he.UpdateTransport : {},
            ...(classNameFromPath === "map-tracking") ? he.MapTracking : {},
            ...(classNameFromPath === "doc-displayer") ? he.DocDisplayer : {},
            ...(classNameFromPath === "privacy-policy") ? he.PrivacyPolicy : {}
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
