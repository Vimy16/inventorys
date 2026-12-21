import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enUS from './locales/en-US'
import frCA from './locales/fr-CA'

const savedLanguage = localStorage.getItem('inventorys-language')

void i18n
  .use(initReactI18next)
  .init({
    resources: {
      'en-US': { translation: enUS },
      'fr-CA': { translation: frCA },
    },
    lng: savedLanguage === 'fr-CA' ? 'fr-CA' : 'en-US',
    fallbackLng: 'en-US',
    supportedLngs: ['en-US', 'fr-CA'],
    interpolation: { escapeValue: false },
  })

i18n.on('languageChanged', (language) => {
  localStorage.setItem('inventorys-language', language)
  document.documentElement.lang = language
})

document.documentElement.lang = i18n.language

export default i18n
