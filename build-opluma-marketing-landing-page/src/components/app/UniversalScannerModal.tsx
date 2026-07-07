import React, { useState } from 'react';
import { Product, MOCK_PRODUCTS } from '../../data/mockProducts';
import { X, Search, Link as LinkIcon, Scan, ShieldCheck, ArrowRight } from 'lucide-react';
import { OplumaScoreBadge } from '../OplumaScoreBadge';

interface UniversalScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onOpenCameraLens: () => void;
}

export const UniversalScannerModal: React.FC<UniversalScannerModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onOpenCameraLens
}) => {
  const [inputUrl, setInputUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    setIsAnalyzing(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsAnalyzing(false);
      const query = inputUrl.toLowerCase();

      // Find matching product or return default Amul / Bournvita / Whole Truth
      let match = MOCK_PRODUCTS.find(p => 
        query.includes(p.brand.toLowerCase()) || 
        query.includes(p.title.toLowerCase()) || 
        query.includes(p.barcode)
      );

      if (!match) {
        if (query.includes('amazon') || query.includes('blinkit') || query.includes('zepto') || query.includes('swiggy') || query.includes('nykaa') || query.includes('bigbasket')) {
          // If URL provided but not matched, default to Bournvita or Maggi or Amul Ghee based on keyword or random
          match = query.includes('ghee') || query.includes('organic') ? MOCK_PRODUCTS[4] : MOCK_PRODUCTS[0];
        } else {
          setErrorMsg("Could not decode exact FSSAI ingredients from this link. Try scanning the barcode or selecting from our trending Indian products below.");
          return;
        }
      }

      onSelectProduct(match);
      onClose();
    }, 1200);
  };

  const samplePlatforms = [
    { name: 'Amazon India', domain: 'amazon.in/dp/B08... ', badge: 'Prime' },
    { name: 'Blinkit', domain: 'blinkit.com/prn/... ', badge: '10 Mins' },
    { name: 'Zepto', domain: 'zeptonow.com/pn/... ', badge: 'Instant' },
    { name: 'Swiggy Instamart', domain: 'swiggy.com/instamart/... ', badge: 'Super Saver' },
    { name: 'BigBasket', domain: 'bigbasket.com/pd/... ', badge: 'Tata 1mg' },
    { name: 'Nykaa', domain: 'nykaa.com/p/... ', badge: 'Beauty' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-[#1a2332] border-2 border-[#FF9900]/50 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 animate-scale-up text-white overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00E676]/15 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FF9900]/15 rounded-full blur-3xl -z-10"></div>

        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FF9900] text-black flex items-center justify-center font-black">
              <LinkIcon size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-['Space_Grotesk'] font-extrabold text-lg sm:text-xl text-white leading-none">
                Add / Scan Product from Any Indian App
              </h3>
              <span className="text-xs text-[#00E676] font-semibold flex items-center gap-1 mt-1">
                <ShieldCheck size={13} /> Supports Amazon.in, Blinkit, Zepto, Swiggy Instamart & BigBasket
              </span>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleAnalyze} className="space-y-4 mb-6">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-300 block">
            Paste Product URL or Type Barcode / Brand Name:
          </label>
          <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
            <div className="relative flex-1">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <Search size={18} />
              </div>
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="e.g. https://www.amazon.in/dp/B07R... or 'Bournvita' or 'Amul Ghee'"
                className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-[#0F1111] border border-white/15 text-white text-sm outline-none focus:border-[#FF9900] placeholder:text-gray-500 font-medium"
                disabled={isAnalyzing}
              />
            </div>

            <button
              type="submit"
              disabled={isAnalyzing || !inputUrl.trim()}
              className="px-6 py-3.5 rounded-2xl bg-[#FF9900] hover:bg-[#ffaa2b] text-black font-extrabold font-['Space_Grotesk'] text-sm flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50 shrink-0 shadow-lg"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  <span>Decoding FSSAI...</span>
                </>
              ) : (
                <>
                  <span>Analyze Product</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </div>

          {errorMsg && (
            <p className="text-xs text-[#F44336] bg-[#F44336]/10 border border-[#F44336]/30 p-3 rounded-xl">
              {errorMsg}
            </p>
          )}
        </form>

        {/* Supported Platform Chips */}
        <div className="space-y-2 mb-6">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
            Supported E-Commerce Extension Partners in India:
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {samplePlatforms.map((plat, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setInputUrl(`https://www.${plat.domain}`)}
                className="px-3 py-1.5 rounded-xl bg-[#0F1111]/80 border border-white/10 hover:border-[#00E676] text-xs text-gray-300 hover:text-white flex items-center gap-1.5 transition-all"
              >
                <span className="font-bold">{plat.name}</span>
                <span className="text-[9px] bg-[#00E676]/20 text-[#00E676] px-1 rounded font-mono">{plat.badge}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Alternative: Launch Live Barcode Scanner */}
        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0F1111]/60 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#00E676]/20 border border-[#00E676] flex items-center justify-center text-[#00E676]">
              <Scan size={22} className="stroke-[2.5]" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Have the physical package?</h4>
              <p className="text-xs text-gray-400">Use Opluma Camera Lens to scan FSSAI barcodes instantly.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCameraLens();
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#00E676] hover:bg-[#00c968] text-black font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md shrink-0"
          >
            <Scan size={16} className="stroke-[2.5]" />
            <span>Launch Barcode Scanner</span>
          </button>
        </div>

        {/* Quick Indian Pantry Test Targets */}
        <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
            Or test instant review with trending Indian products:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {MOCK_PRODUCTS.slice(0, 4).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onSelectProduct(p);
                  onClose();
                }}
                className="p-2 rounded-xl bg-[#232F3E] hover:bg-[#2c3a4d] border border-white/10 text-left flex items-center gap-2 transition-all active:scale-95"
              >
                <img src={p.image} alt={p.title} className="w-8 h-8 rounded object-contain bg-white p-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-bold text-white truncate">{p.title}</div>
                  <OplumaScoreBadge score={p.oplumaData.overallScore} grade={p.oplumaData.grade} size="xs" />
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
