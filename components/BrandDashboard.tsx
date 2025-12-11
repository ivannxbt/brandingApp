import React, { useEffect, useState } from 'react';
import { BrandIdentity, Color } from '../types';

interface BrandDashboardProps {
  data: BrandIdentity;
}

const BrandDashboard: React.FC<BrandDashboardProps> = ({ data }) => {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // Dynamically load Google Fonts
  useEffect(() => {
    const headerFont = data.typography.headerFont.replace(/\s+/g, '+');
    const bodyFont = data.typography.bodyFont.replace(/\s+/g, '+');
    
    const link = document.createElement('link');
    link.href = `https://fonts.googleapis.com/css2?family=${headerFont}:wght@400;700&family=${bodyFont}:wght@300;400;600&display=swap`;
    link.rel = 'stylesheet';
    
    document.head.appendChild(link);
    link.onload = () => setFontsLoaded(true);

    return () => {
      document.head.removeChild(link);
    };
  }, [data.typography]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Simple alert for feedback, could be a toast
    // alert(`Copied ${text}`);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Logos Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900">Primary Logo</h3>
            <p className="text-sm text-slate-500">The main visual identifier for the brand.</p>
          </div>
          <div className="aspect-square bg-slate-50 flex items-center justify-center p-8 relative group">
            {data.generatedLogoUrl ? (
              <img src={data.generatedLogoUrl} alt="Generated Primary Logo" className="max-h-full max-w-full object-contain shadow-lg" />
            ) : (
              <div className="text-slate-400">Loading image...</div>
            )}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <a href={data.generatedLogoUrl} download="primary-logo.png" className="bg-white text-slate-900 px-4 py-2 rounded-full font-medium hover:bg-indigo-50 transition-colors">Download</a>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900">Secondary Mark</h3>
            <p className="text-sm text-slate-500">For favicon, app icons, and subtle branding.</p>
          </div>
          <div className="aspect-square bg-slate-50 flex items-center justify-center p-8 relative group">
            {data.generatedSecondaryUrl ? (
              <img src={data.generatedSecondaryUrl} alt="Generated Secondary Mark" className="max-h-full max-w-full object-contain shadow-lg rounded-xl" />
            ) : (
               <div className="text-slate-400">Loading image...</div>
            )}
             <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <a href={data.generatedSecondaryUrl} download="secondary-logo.png" className="bg-white text-slate-900 px-4 py-2 rounded-full font-medium hover:bg-indigo-50 transition-colors">Download</a>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Voice */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Brand Voice</h3>
        <p className="text-lg text-slate-700 leading-relaxed font-light">{data.brandVoice}</p>
      </section>

      {/* Color Palette */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-slate-900">Color Palette</h3>
          <p className="text-slate-500">A cohesive set of 5 colors defining the brand atmosphere.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {data.palette.map((color, idx) => (
            <div key={idx} className="group cursor-pointer" onClick={() => copyToClipboard(color.hex)}>
              <div 
                className="h-32 w-full rounded-xl shadow-inner mb-3 transition-transform group-hover:scale-105 relative" 
                style={{ backgroundColor: color.hex }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-white/90 px-2 py-1 rounded text-xs font-bold shadow-sm">Copy</span>
                </div>
              </div>
              <div>
                <p className="font-bold text-slate-900">{color.name}</p>
                <p className="text-sm font-mono text-slate-500 uppercase">{color.hex}</p>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{color.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="mb-8">
          <h3 className="text-xl font-bold text-slate-900">Typography System</h3>
          <p className="text-slate-500">{data.typography.reasoning}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12" style={{ visibility: fontsLoaded ? 'visible' : 'hidden' }}>
          <div>
            <div className="border-b border-slate-200 pb-2 mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Header Font</span>
              <p className="text-lg font-semibold text-indigo-600">{data.typography.headerFont}</p>
            </div>
            <div style={{ fontFamily: data.typography.headerFont }}>
              <h1 className="text-5xl font-bold mb-4">The Quick Brown Fox</h1>
              <h2 className="text-3xl font-bold mb-2">Jumps Over The Lazy Dog</h2>
              <h3 className="text-2xl font-normal mb-2">0123456789 &?!</h3>
            </div>
          </div>

          <div>
            <div className="border-b border-slate-200 pb-2 mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Body Font</span>
              <p className="text-lg font-semibold text-indigo-600">{data.typography.bodyFont}</p>
            </div>
            <div style={{ fontFamily: data.typography.bodyFont }}>
              <p className="text-base leading-relaxed text-slate-700 mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-sm leading-relaxed text-slate-500 italic">
                "Design is the silent ambassador of your brand." — Paul Rand
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrandDashboard;