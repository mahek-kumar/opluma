import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, RefreshCw, Barcode, CheckCircle2 } from 'lucide-react';
import { OplumaScoreBadge } from '../OplumaScoreBadge';

export const FeatureWalkthrough: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  // Auto cycle tabs or let user click/scroll
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      id: 0,
      badge: 'Universal Indian AI Scanner',
      title: 'Scan Any Amazon India or Blinkit Link in 1.5s',
      description: 'Paste any URL from Amazon.in, Blinkit, Zepto, Swiggy Instamart, or Nykaa, or point your camera at local pantry shelves. Opluma Lens decodes FSSAI ingredient lists and alerts you to hidden toxins or allergens.',
      icon: Barcode,
      color: '#00E676',
      mockupData: {
        product: 'Bournvita Nutrition Drink (500g)',
        brand: 'Cadbury India',
        score: 3.8,
        verdict: 'Alert Red • NOVA 4 Ultra-Processed',
        status: 'High Sugar & Caramel Color Flagged',
        image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=400&q=80'
      }
    },
    {
      id: 1,
      badge: 'FSSAI & Toxicology Grading',
      title: 'TruthIn Indian Market Health Grades (A to E)',
      description: 'No more confusing chemical names or greenwashing. We evaluate foods against FSSAI guidelines and scientific toxicology data, assigning clear Grades from A (100% Unprocessed) down to E (Avoid) out of 10.',
      icon: ShieldCheck,
      color: '#FF9900',
      mockupData: {
        product: '100% Clean Cocoa Hot Chocolate',
        brand: 'The Whole Truth Foods',
        score: 9.8,
        verdict: 'Grade A • 3 Natural Ingredients',
        status: 'FSSAI Verified Clean Label',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=400&q=80'
      }
    },
    {
      id: 2,
      badge: 'Browser Extension & Smart Swaps',
      title: 'Instant Better Swaps While You Shop Online',
      description: 'Like Clearya and The Beagle Button, Opluma sits seamlessly in your background on Amazon India or Blinkit. If a product scores poorly, our companion pops up with trusted, grade-A regional Indian alternatives.',
      icon: RefreshCw,
      color: '#00E676',
      mockupData: {
        product: 'Amul Organic A2 Vedic Bilona Ghee',
        brand: 'Amul India',
        score: 9.7,
        verdict: 'Grade A • Glass Jar Packaging',
        status: 'Available on Blinkit in 10 mins (₹650)',
        image: 'https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?auto=format&fit=crop&w=400&q=80'
      }
    }
  ];

  const currentFeature = features[activeTab];

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#232F3E] border border-[#FF9900]/30 text-[#FF9900] text-xs font-bold uppercase tracking-wider mb-4">
          <Zap size={14} className="fill-[#FF9900]" />
          <span>India's AI Review & Scanner Platform</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white mb-6">
          How <span className="text-[#00E676]">Opluma AI</span> Protects Indian Shoppers
        </h2>
        <p className="text-gray-400 text-lg">
          Experience an intelligent review companion and barcode scanner that uncovers hidden toxins across 10-minute delivery apps and e-commerce stores.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Pinned Left Side: Mockup of Opluma Lens Scanner */}
        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <div className="bg-[#232F3E] border-2 border-white/10 rounded-3xl p-4 md:p-6 shadow-2xl relative overflow-hidden group">
            {/* Ambient Lighting */}
            <div 
              className="absolute -top-24 -left-24 w-64 h-64 rounded-full blur-3xl opacity-20 transition-all duration-500"
              style={{ backgroundColor: currentFeature.color }}
            />
            
            {/* Smartphone Scanner Viewfinder Frame */}
            <div className="bg-[#0F1111] rounded-2xl overflow-hidden border border-white/10 relative aspect-[4/5] md:aspect-[3/4] flex flex-col justify-between p-5">
              {/* Top Bar of Scanner */}
              <div className="flex items-center justify-between z-20">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#00E676] animate-pulse"></div>
                  <span className="text-xs font-bold tracking-widest text-white uppercase font-['Space_Grotesk']">
                    Opluma India AI v4.2
                  </span>
                </div>
                <div className="px-2.5 py-1 rounded bg-[#232F3E] text-[11px] font-bold text-[#FF9900] border border-[#FF9900]/40">
                  {currentFeature.mockupData.status}
                </div>
              </div>

              {/* Viewfinder Grid Overlay & Laser */}
              <div className="absolute inset-4 md:inset-8 border-2 border-dashed border-white/20 rounded-xl pointer-events-none flex items-center justify-center overflow-hidden">
                {/* Corner Brackets */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#00E676] rounded-tl"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-[#00E676] rounded-tr"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-[#00E676] rounded-bl"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#00E676] rounded-br"></div>

                {/* Sweeping Laser Line */}
                <div className="animate-laser-sweep"></div>

                {/* Simulated Target Image */}
                <div className="w-48 h-48 md:w-60 md:h-60 rounded-xl overflow-hidden shadow-2xl relative group-hover:scale-105 transition-transform duration-500 border border-white/10">
                  <img 
                    src={currentFeature.mockupData.image} 
                    alt="Scanned Target" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1111] via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Bottom Result Card Overlay */}
              <div className="z-20 bg-[#232F3E]/90 backdrop-blur-xl border border-white/15 rounded-xl p-4 shadow-xl transition-all duration-300">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF9900]">
                      {currentFeature.mockupData.brand}
                    </span>
                    <h4 className="text-sm font-bold text-white line-clamp-1">
                      {currentFeature.mockupData.product}
                    </h4>
                  </div>
                  <OplumaScoreBadge score={currentFeature.mockupData.score} size="md" />
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-300 pt-2 border-t border-white/10">
                  <span className="flex items-center gap-1 text-[#00E676] font-semibold">
                    <CheckCircle2 size={13} />
                    {currentFeature.mockupData.verdict}
                  </span>
                  <span className="font-mono text-gray-400">1.5s AI Speed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling Right Side: Interactive Feature Cards */}
        <div className="lg:col-span-6 space-y-6">
          {features.map((feat, idx) => {
            const IconComponent = feat.icon;
            const isActive = activeTab === idx;
            return (
              <div
                key={feat.id}
                onClick={() => setActiveTab(idx)}
                className={`p-6 md:p-8 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? 'bg-[#232F3E] border-[#FF9900] shadow-xl translate-x-2' 
                    : 'bg-[#232F3E]/40 border-white/5 hover:border-white/20 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0F1111] text-[#00E676] border border-[#00E676]/30">
                    Step 0{idx + 1}: {feat.badge}
                  </span>
                  <div 
                    className={`p-2.5 rounded-xl transition-colors ${
                      isActive ? 'bg-[#FF9900] text-black' : 'bg-[#0F1111] text-gray-400'
                    }`}
                  >
                    <IconComponent size={22} className="stroke-[2.5]" />
                  </div>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-white font-['Space_Grotesk'] mb-3">
                  {feat.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  {feat.description}
                </p>

                {isActive && (
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-4 text-xs font-bold text-[#FF9900]">
                    <span className="flex items-center gap-1">
                      <Zap size={14} /> Active Live Preview
                    </span>
                    <span className="text-gray-400">• Click other steps to preview</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
