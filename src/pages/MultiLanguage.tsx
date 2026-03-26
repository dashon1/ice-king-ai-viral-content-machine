import React, { useState } from 'react';
import { Globe, Copy, Check, Languages, ArrowRight } from 'lucide-react';

const LANGUAGES = [
  { code: 'en', name: 'English', flag: 'EN' },
  { code: 'es', name: 'Spanish', flag: 'ES' },
  { code: 'fr', name: 'French', flag: 'FR' },
  { code: 'de', name: 'German', flag: 'DE' },
  { code: 'pt', name: 'Portuguese', flag: 'PT' },
  { code: 'ar', name: 'Arabic', flag: 'AR' },
];

// Translation templates for demonstration
const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    hook1: "The secret to success that nobody talks about...",
    hook2: "5 mistakes that are costing you money",
    hook3: "This hack changed everything for me",
    cta: "Click the link in bio to learn more!",
    engagement: "Save this post for later!",
  },
  es: {
    hook1: "El secreto del exito del que nadie habla...",
    hook2: "5 errores que te estan costando dinero",
    hook3: "Este truco lo cambio todo para mi",
    cta: "Haz clic en el enlace de mi bio para saber mas!",
    engagement: "Guarda esta publicacion para despues!",
  },
  fr: {
    hook1: "Le secret du succes dont personne ne parle...",
    hook2: "5 erreurs qui vous coutent de l'argent",
    hook3: "Cette astuce a tout change pour moi",
    cta: "Cliquez sur le lien dans ma bio pour en savoir plus!",
    engagement: "Enregistrez ce post pour plus tard!",
  },
  de: {
    hook1: "Das Erfolgsgeheimnis, uber das niemand spricht...",
    hook2: "5 Fehler, die dich Geld kosten",
    hook3: "Dieser Trick hat fur mich alles verandert",
    cta: "Klicke auf den Link in meiner Bio um mehr zu erfahren!",
    engagement: "Speichere diesen Beitrag fur spater!",
  },
  pt: {
    hook1: "O segredo do sucesso que ninguem fala...",
    hook2: "5 erros que estao te custando dinheiro",
    hook3: "Esse hack mudou tudo pra mim",
    cta: "Clique no link da bio para saber mais!",
    engagement: "Salve este post para depois!",
  },
  ar: {
    hook1: "سر النجاح الذي لا يتحدث عنه أحد...",
    hook2: "5 أخطاء تكلفك المال",
    hook3: "هذه الحيلة غيرت كل شيء بالنسبة لي",
    cta: "انقر على الرابط في السيرة الذاتية لمعرفة المزيد!",
    engagement: "احفظ هذا المنشور لوقت لاحق!",
  },
};

const MultiLanguage: React.FC = () => {
  const [sourceText, setSourceText] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(['es', 'fr']);
  const [translations, setTranslations] = useState<Record<string, string>>({});
  const [isTranslating, setIsTranslating] = useState(false);
  const [copiedLang, setCopiedLang] = useState<string | null>(null);

  const toggleLanguage = (code: string) => {
    setSelectedLanguages(prev => 
      prev.includes(code) 
        ? prev.filter(l => l !== code)
        : [...prev, code]
    );
  };

  const handleTranslate = () => {
    if (!sourceText || selectedLanguages.length === 0) return;
    
    setIsTranslating(true);
    
    // Simulated translation
    setTimeout(() => {
      const results: Record<string, string> = {};
      selectedLanguages.forEach(lang => {
        // In a real app, this would call a translation API
        // For demo, we'll show a transformed version
        results[lang] = `[${LANGUAGES.find(l => l.code === lang)?.name}] ${sourceText}`;
      });
      setTranslations(results);
      setIsTranslating(false);
    }, 1500);
  };

  const handleCopy = async (text: string, lang: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedLang(lang);
    setTimeout(() => setCopiedLang(null), 2000);
  };

  const useTemplate = (key: string) => {
    setSourceText(TRANSLATIONS.en[key]);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Globe className="w-8 h-8 text-yellow-400 golden-icon-glow" />
        <h1 className="text-2xl md:text-3xl font-bold text-white golden-glow-headline">Multi-Language Generator</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Source Text */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Source Content (English)</h3>
              <span className="text-sm text-blue-200">{sourceText.length} characters</span>
            </div>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Enter your content to translate..."
              className="w-full h-40 bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 resize-none"
            />
            
            {/* Quick Templates */}
            <div className="mt-4">
              <p className="text-sm text-blue-200 mb-2">Quick templates:</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(TRANSLATIONS.en).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => useTemplate(key)}
                    className="text-xs bg-slate-700 text-white px-3 py-1.5 rounded-full hover:bg-slate-600 transition-colors"
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Language Selection */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Languages className="w-5 h-5 text-cyan-400" />
              Target Languages
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {LANGUAGES.filter(l => l.code !== 'en').map(lang => (
                <button
                  key={lang.code}
                  onClick={() => toggleLanguage(lang.code)}
                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                    selectedLanguages.includes(lang.code)
                      ? 'bg-yellow-400/20 border-yellow-400 text-yellow-400'
                      : 'bg-slate-900 border-slate-600 text-white hover:border-slate-500'
                  }`}
                >
                  <span className="text-lg font-bold">{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
            
            <button
              onClick={handleTranslate}
              disabled={!sourceText || selectedLanguages.length === 0 || isTranslating}
              className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg disabled:opacity-50 golden-glow-button"
            >
              {isTranslating ? (
                <>
                  <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                  Translating...
                </>
              ) : (
                <>
                  Generate Translations
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>

          {/* Translation Results */}
          {Object.keys(translations).length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Translations</h3>
              {Object.entries(translations).map(([lang, text]) => {
                const langInfo = LANGUAGES.find(l => l.code === lang);
                return (
                  <div key={lang} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-yellow-400">{langInfo?.flag}</span>
                        <span className="text-white font-medium">{langInfo?.name}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(text, lang)}
                        className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        {copiedLang === lang ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <p className={`text-blue-200 ${lang === 'ar' ? 'text-right' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                      {text}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar Tips */}
        <div className="space-y-6">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Translation Tips</h3>
            <div className="space-y-4 text-sm text-blue-200">
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
                <p className="text-yellow-400 font-medium mb-1">Cultural Adaptation</p>
                <p>Phrases may need cultural context adjustments, not just word-for-word translation.</p>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
                <p className="text-yellow-400 font-medium mb-1">Hashtag Strategy</p>
                <p>Research local hashtags for each language market separately.</p>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-600">
                <p className="text-yellow-400 font-medium mb-1">RTL Languages</p>
                <p>Arabic text displays right-to-left. Ensure your platform supports RTL.</p>
              </div>
            </div>
          </div>

          {/* Common Phrases */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Phrases</h3>
            <div className="space-y-2">
              {Object.entries(TRANSLATIONS.en).slice(0, 3).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setSourceText(value)}
                  className="w-full text-left text-sm bg-slate-900/50 rounded-lg p-3 border border-slate-600 text-blue-200 hover:border-slate-500 transition-colors"
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultiLanguage;
