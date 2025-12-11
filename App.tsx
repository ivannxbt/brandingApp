import React, { useState, useEffect } from 'react';
import { checkApiKey, promptApiKeySelection, generateBrandStrategy, generateBrandImage } from './services/gemini';
import { BrandIdentity } from './types';
import BrandInput from './components/BrandInput';
import BrandDashboard from './components/BrandDashboard';
import Loader from './components/Loader';

function App() {
  const [hasKey, setHasKey] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [step, setStep] = useState<'input' | 'generating' | 'result'>('input');
  const [brandData, setBrandData] = useState<BrandIdentity | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkApiKey().then(setHasKey);
  }, []);

  const handleConnect = async () => {
    try {
      await promptApiKeySelection();
      // Wait a moment for the state to update internally in the window object or re-check
      const selected = await checkApiKey();
      setHasKey(selected);
    } catch (e) {
      console.error(e);
      setError("Failed to connect API Key");
    }
  };

  const handleGenerate = async (name: string, mission: string) => {
    setLoading(true);
    setStep('generating');
    setError(null);
    setBrandData(null);

    try {
      // 1. Generate Strategy (Text)
      const strategy = await generateBrandStrategy(name, mission);
      
      // Update state immediately so we can show text results while images load? 
      // Better to just wait for everything for a "big reveal" or show partial.
      // Let's do parallel image generation.
      
      const [logoUrl, secondaryUrl] = await Promise.all([
        generateBrandImage(`A professional, minimalist vector logo for a brand. ${strategy.logoPrompt} on a white background. high quality, vector style.`),
        generateBrandImage(`A subtle brand pattern or secondary icon. ${strategy.secondaryPrompt} flat design, minimal.`)
      ]);

      setBrandData({
        ...strategy,
        generatedLogoUrl: logoUrl,
        generatedSecondaryUrl: secondaryUrl
      });
      
      setStep('result');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong generating your brand.");
      setStep('input');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setBrandData(null);
    setStep('input');
  };

  if (!hasKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.695 2.7c.355 5.975 5.995 5.365 6.266 2.58" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Welcome to BrandGenius</h1>
          <p className="text-slate-600 mb-8">To start generating professional brand identities, please connect your Gemini API key.</p>
          <button 
            onClick={handleConnect}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            Connect API Key
          </button>
          <p className="mt-4 text-xs text-slate-400">
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline hover:text-indigo-500">
              Billing information
            </a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-bold">B</div>
             <span className="text-lg font-bold text-slate-900">BrandGenius AI</span>
          </div>
          {step === 'result' && (
            <button 
              onClick={handleReset}
              className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
            >
              Start New Project
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
            {error}
          </div>
        )}

        {step === 'input' && <BrandInput onGenerate={handleGenerate} />}
        
        {step === 'generating' && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader />
            <h2 className="mt-8 text-xl font-semibold text-slate-900">Crafting your brand identity...</h2>
            <p className="mt-2 text-slate-500 max-w-md text-center">
              Our AI is analyzing your mission, selecting the perfect color palette, pairing fonts, and designing your logos. This may take up to a minute.
            </p>
          </div>
        )}

        {step === 'result' && brandData && (
          <BrandDashboard data={brandData} />
        )}
      </main>
    </div>
  );
}

export default App;