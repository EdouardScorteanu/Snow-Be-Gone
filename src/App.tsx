import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { EstimatorSection } from './components/EstimatorSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { TRANSLATIONS } from './data/translations';
import type {
  Language,
  PlanType,
  PropertySize,
  SnowfallLevel,
} from './utils/pricing';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang === 'fr' || urlLang === 'en') {
    return urlLang;
  }
  const saved = window.localStorage.getItem('siteLang');
  return saved === 'fr' ? 'fr' : 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [size, setSize] = useState<PropertySize>('small');
  const [includePatio, setIncludePatio] = useState(false);
  const [includeCar, setIncludeCar] = useState(false);
  const [snowfall, setSnowfall] = useState<SnowfallLevel>('light');
  const [isSeasonal, setIsSeasonal] = useState(true);
  const [planType, setPlanType] = useState<PlanType>('seasonal');
  const [referralCode, setReferralCode] = useState('');
  const [notes, setNotes] = useState('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    try {
      window.localStorage.setItem('siteLang', lang);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore storage or history errors in restricted contexts
    }
  }, [lang, t.pageTitle]);

  const handleRequestQuote = (selectedPlan: PlanType, summaryNotes: string) => {
    setPlanType(selectedPlan);
    setNotes(summaryNotes);
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#0c2340]">
      <Header t={t} />
      <main>
        <Hero lang={lang} onChangeLang={setLang} t={t} />
        <ServicesSection t={t} />
        <PricingSection t={t} onSelectPlan={setPlanType} />
        <EstimatorSection
          lang={lang}
          t={t}
          size={size}
          onChangeSize={setSize}
          includePatio={includePatio}
          onChangeIncludePatio={setIncludePatio}
          includeCar={includeCar}
          onChangeIncludeCar={setIncludeCar}
          snowfall={snowfall}
          onChangeSnowfall={setSnowfall}
          isSeasonal={isSeasonal}
          onChangeIsSeasonal={setIsSeasonal}
          referralCode={referralCode}
          onChangeReferralCode={setReferralCode}
          onRequestQuote={handleRequestQuote}
        />
        <ContactSection
          lang={lang}
          t={t}
          planType={planType}
          onChangePlanType={setPlanType}
          includeCar={includeCar}
          onChangeIncludeCar={setIncludeCar}
          referralCode={referralCode}
          onChangeReferralCode={setReferralCode}
          notes={notes}
          onChangeNotes={setNotes}
        />
      </main>
      <Footer lang={lang} onChangeLang={setLang} t={t} />
    </div>
  );
}
