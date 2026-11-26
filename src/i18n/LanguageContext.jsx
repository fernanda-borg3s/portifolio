import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import translations from './translations';

const STORAGE_KEY = 'portfolio-language';
const DEFAULT_LANGUAGE = 'pt';

const LanguageContext = createContext(null);

function getStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'pt' || stored === 'en' ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

function getTranslation(language, key) {
  const value = key
    .split('.')
    .reduce((current, part) => current?.[part], translations[language]);

  if (value !== undefined) return value;

  return key
    .split('.')
    .reduce((current, part) => current?.[part], translations[DEFAULT_LANGUAGE]);
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getStoredLanguage);

  useEffect(() => {
    document.documentElement.lang = translations[language].meta.lang;
    document.title = translations[language].meta.title;

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Navegação privada pode bloquear o localStorage; o idioma ainda funciona na sessão.
    }
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => (current === 'pt' ? 'en' : 'pt'));
  }, []);

  const t = useCallback((key) => getTranslation(language, key), [language]);

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, t }),
    [language, toggleLanguage, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage deve ser usado dentro de LanguageProvider');
  }

  return context;
}

export default LanguageContext;
