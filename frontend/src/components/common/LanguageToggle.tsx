import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe } from 'lucide-react';

export const LanguageToggle: React.FC = () => {
  const { lang, setLang } = useLanguage();

  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white hover:bg-slate-50 text-blue-900 border border-blue-200 text-xs font-semibold shadow-sm transition-all active:scale-95"
      title="Switch Language / भाषा बदलें"
    >
      <Globe className="w-3.5 h-3.5 text-blue-700" />
      <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
    </button>
  );
};
