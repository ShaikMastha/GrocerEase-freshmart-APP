import { useState } from 'react';

export const useLanguage = () => {
  const [language, setLanguage] = useState<'en' | 'te' | 'hi'>(() => {
    // Check localStorage for saved language preference
    const savedLanguage = localStorage.getItem('language');
    return (savedLanguage as 'en' | 'te' | 'hi') || 'en';
  });

  const updateLanguage = (lang: 'en' | 'te' | 'hi') => {
    localStorage.setItem('language', lang);
    setLanguage(lang);
  };

  return {
    language,
    setLanguage: updateLanguage
  };
};