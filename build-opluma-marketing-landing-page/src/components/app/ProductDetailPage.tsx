import React, { useState } from 'react';
import { Product, MOCK_PRODUCTS } from '../../data/mockProducts';
import { OplumaScoreBadge } from '../OplumaScoreBadge';
import { ArrowLeft, Star, ShieldCheck, Check, Lock, Truck, RefreshCw, AlertTriangle, Sparkles, Scan, Share2, Heart, Bookmark, ExternalLink, AlertCircle } from 'lucide-react';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  isInCart?: boolean;
  onOpenLens: () => void;
  onSelectProduct?: (product: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBack,
  onAddToCart,
  isInCart = false,
  onOpenLens,
  onSelectProduct
}) => {
  const [activeImage, setActiveImage] = useState(product.image);
  const [isLiked, setIsLiked] = useState(false);

  const { oplumaData } = product;

  // Determine progress bar color based on score
  const getProgressColor = (score: number) => {
    if (score < 5.0) return 'bg-[#F44336] shadow-[0_0_8px_rgba(244,67,54,0.4)]';
    if (score < 8.0) return 'bg-[#FFEB3B] shadow-[0_0_8px_rgba(255,235,59,0.4)]';
    return 'bg-[#00E676] shadow-[0_0_8px_rgba(0,230,118,0.4)]';
  };

  // Find safer alternatives from mock data
  const saferAlternatives = product.saferAlternativeIds
    ? MOCK_PRODUCTS.filter((p) => product.saferAlternativeIds?.includes(p.id))
    : MOCK_PRODUCTS.filter((p) => p.category === 'Safer Swaps' || p.oplumaData.overallScore >= 9.0).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#0F1111] text-white pb-28 sm:pb-16">
      {/* Sticky PDP Header */}
      <div className="sticky top-0 z-30 bg-[#0F1111]/90 backdrop-blur-xl border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-[#232F3E] hover:bg-white/10 text-white flex items-center gap-2 transition-colors active:scale-95 text-sm font-bold font-['Space_Grotesk']"
        >
          <ArrowLeft size={18} />
          <span>Back to Scans</span>
        </button>
        
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenLens}
            className="px-3 py-1.5 rounded-lg bg-[#00E676] hover:bg-[#00c968] text-black font-bold text-xs flex items-center gap-1 shadow-sm active:scale-95 transition-all"
          >
            <Scan size={14} className="stroke-[2.5]" />
            <span>Scan Another</span>
          </button>
          <button
            onClick={() => setIsLiked(!isLiked)}
            className="p-2 rounded-xl bg-[#232F3E] text-white hover:text-[#F44336] transition-colors"
          >
            <Heart size={18} className={isLiked ? 'fill-[#F44336] text-[#F44336]' : ''} />
          </button>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: product.title, url: window.location.href });
              } else {
                alert("Indian review link copied to clipboard!");
              }
            }}
            className="p-2 rounded-xl bg-[#232F3E] text-white hover:text-[#FF9900] transition-colors"
          >
            <Share2 size={18} />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Product Image Gallery */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl md:rounded-3xl p-6 sm:p-10 relative flex items-center justify-center aspect-square shadow-xl overflow-hidden group">
            {/* Overlay Badges */}
            <div className="absolute top-4 left-4 z-10">
              <OplumaScoreBadge score={oplumaData.overallScore} grade={oplumaData.grade} size="lg" showLabel />
            </div>

            {product.isBlinkitInstant && (
              <div className="absolute bottom-4 left-4 z-10 bg-[#f8cb46] text-black font-black text-xs px-2.5 py-0.5 rounded shadow">
                Blinkit 10m
              </div>
            )}

            <img
              src={activeImage}
              alt={product.title}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {[product.image, 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80', 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80'].map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(imgUrl)}
                className={`w-16 h-16 rounded-xl bg-white p-1.5 border-2 transition-all shrink-0 overflow-hidden ${
                  activeImage === imgUrl ? 'border-[#FF9900] shadow-md scale-95' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>

          {/* FSSAI & Barcode Verification Info Box */}
          <div className="p-4 rounded-2xl bg-[#232F3E]/60 border border-white/10 text-xs text-gray-300 space-y-2">
            <div className="flex items-center justify-between font-mono">
              <span className="text-gray-400">Barcode / GTIN:</span>
              <span className="text-white font-bold">{product.barcode}</span>
            </div>
            {oplumaData.fssaiCompliance && (
              <div className="flex items-center justify-between border-t border-white/5 pt-1.5">
                <span className="text-gray-400">FSSAI Status:</span>
                <span className="text-[#00E676] font-semibold text-right max-w-[65%] truncate">{oplumaData.fssaiCompliance}</span>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-white/5 pt-1.5">
              <span className="text-gray-400">Indian Telemetry:</span>
              <span className="text-[#FF9900] font-semibold">{oplumaData.scannedCount}</span>
            </div>
          </div>
        </div>

        {/* Right Column: PDP Details & Massive Opluma Score Section */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Brand & Title */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF9900] bg-[#FF9900]/10 px-2.5 py-1 rounded-md border border-[#FF9900]/30">
                {product.brand} • {product.category}
              </span>
              {oplumaData.verifiedOrganic && (
                <span className="text-xs font-bold text-[#00E676] bg-[#00E676]/10 px-2.5 py-1 rounded-md border border-[#00E676]/30 flex items-center gap-1">
                  <ShieldCheck size={14} /> FSSAI Verified Clean
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-black font-['Space_Grotesk'] text-white leading-tight mb-3">
              {product.title}
            </h1>

            <div className="flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1 bg-[#232F3E] px-2.5 py-1 rounded-lg border border-white/10">
                <Star size={15} className="text-[#FF9900] fill-[#FF9900]" />
                <span className="font-bold text-white">{product.rating}</span>
                <span className="text-gray-400">({product.reviewCount.toLocaleString()} reviews)</span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-[#00E676] font-semibold">{product.stockStatus}</span>
            </div>
          </div>

          {/* --- FSSAI & NOVA SCIENTIFIC CLASSIFICATION BANNER --- */}
          {oplumaData.novaClassification && (
            <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
              oplumaData.grade === 'D' || oplumaData.grade === 'E' 
                ? 'bg-[#F44336]/10 border-[#F44336]/40 text-[#F44336]' 
                : 'bg-[#00E676]/10 border-[#00E676]/40 text-[#00E676]'
            }`}>
              <div className="flex items-center gap-2.5">
                <AlertCircle size={22} className="shrink-0" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider font-mono">Indian Scientific Standard</div>
                  <div className="font-bold text-sm text-white">{oplumaData.novaClassification}</div>
                </div>
              </div>
              {oplumaData.flaggedToxins && oplumaData.flaggedToxins.length > 0 && (
                <div className="bg-black/50 px-3 py-1 rounded-xl text-xs text-white font-mono shrink-0">
                  ⚠️ {oplumaData.flaggedToxins.length} Toxin Flags
                </div>
              )}
            </div>
          )}

          {/* --- MASSIVE SECTION: Proprietary Opluma India Rating System --- */}
          <div className="bg-[#232F3E] rounded-3xl p-6 sm:p-8 border-2 border-[#00E676]/40 shadow-[0_0_30px_rgba(0,230,118,0.1)] relative overflow-hidden space-y-6">
            
            {/* Header Badge & Verdict */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles size={18} className="text-[#00E676]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-300 font-['Space_Grotesk']">
                    Opluma India AI Lens
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  Scientific Toxicology & Quality Grade
                </h3>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-center">
                <OplumaScoreBadge score={oplumaData.overallScore} grade={oplumaData.grade} size="xl" showLabel />
              </div>
            </div>

            {/* AI Summary Text */}
            <div className="p-4 rounded-2xl bg-[#0F1111]/80 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#FF9900] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles size={14} /> Why This Product Scored Grade {oplumaData.grade} ({oplumaData.overallScore}/10)
                </span>
                <span className="text-[10px] text-gray-500 font-mono">FSSAI Engine v4.2</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal">
                {oplumaData.aiSummary}
              </p>
            </div>

            {/* Flagged Toxins & Allergens List */}
            {(oplumaData.flaggedToxins?.length || oplumaData.allergens?.length) ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {oplumaData.flaggedToxins && oplumaData.flaggedToxins.length > 0 && (
                  <div className="p-3 rounded-xl bg-[#F44336]/15 border border-[#F44336]/30 text-xs space-y-1">
                    <span className="font-bold text-[#F44336] uppercase tracking-wider block">⚠️ Flagged Ingredients:</span>
                    <ul className="list-disc pl-4 text-gray-200 space-y-0.5">
                      {oplumaData.flaggedToxins.map((t, i) => <li key={i}>{t}</li>)}
                    </ul>
                  </div>
                )}
                {oplumaData.allergens && oplumaData.allergens.length > 0 && (
                  <div className="p-3 rounded-xl bg-[#FF9900]/15 border border-[#FF9900]/30 text-xs space-y-1">
                    <span className="font-bold text-[#FF9900] uppercase tracking-wider block">ℹ️ Known Allergens:</span>
                    <ul className="list-disc pl-4 text-gray-200 space-y-0.5">
                      {oplumaData.allergens.map((a, i) => <li key={i}>{a}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            ) : null}

            {/* Sub-Metric Breakdown List with Horizontal Progress Bars */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-['Space_Grotesk']">
                Sub-Metric Breakdown (FSSAI Lab & Sentiment Data)
              </h4>

              <div className="space-y-3.5">
                {oplumaData.subMetrics.map((sub, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-bold text-gray-200">{sub.name}</span>
                      <span className="font-mono font-black text-white">{sub.score.toFixed(1)} / 10</span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="w-full h-2.5 rounded-full bg-[#0F1111] border border-white/10 overflow-hidden relative">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${getProgressColor(sub.score)}`}
                        style={{ width: `${Math.min(Math.max(sub.score * 10, 5), 100)}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-gray-400">{sub.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pros & Cons Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              {/* Pros */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00E676] flex items-center gap-1.5">
                  <Check size={14} /> Verified Advantages
                </span>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {oplumaData.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#00E676] mt-0.5 font-bold">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF9900] flex items-center gap-1.5">
                  <AlertTriangle size={14} /> Scientific Drawbacks
                </span>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {oplumaData.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#FF9900] mt-0.5 font-bold">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
          {/* --- END OPLUMA RATING SECTION --- */}

          {/* --- SAFER HEALTHIER REGIONAL SWAPS (Like Clearya & Beagle Button) --- */}
          {saferAlternatives && saferAlternatives.length > 0 && (
            <div className="bg-gradient-to-br from-[#1a2e26] to-[#232F3E] rounded-3xl p-6 border-2 border-[#00E676] shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#00E676] text-black flex items-center justify-center font-black">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h3 className="font-['Space_Grotesk'] font-bold text-base text-white leading-none">
                      Opluma Safer Regional Indian Swaps
                    </h3>
                    <span className="text-xs text-[#00E676]">Switch to Grade A alternatives with zero artificial toxins</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {saferAlternatives.map((alt) => (
                  <div
                    key={alt.id}
                    onClick={() => {
                      if (onSelectProduct) onSelectProduct(alt);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-3.5 rounded-2xl bg-[#0F1111]/80 border border-white/10 hover:border-[#00E676] cursor-pointer transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={alt.image} alt={alt.title} className="w-12 h-12 rounded-xl object-contain bg-white p-1 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] text-[#00E676] font-bold uppercase truncate">{alt.brand}</div>
                        <div className="text-xs font-bold text-white truncate font-['Space_Grotesk']">{alt.title}</div>
                        <div className="text-xs font-black text-[#FF9900]">₹{alt.priceWhole}</div>
                      </div>
                    </div>
                    <OplumaScoreBadge score={alt.oplumaData.overallScore} grade={alt.oplumaData.grade} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Indian Partner Platform Price Comparison Box */}
          <div className="bg-[#232F3E] rounded-3xl p-6 border border-white/15 space-y-5 shadow-xl">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs text-gray-400 block uppercase font-bold tracking-wider mb-1">Lowest Verified Rupee Price:</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-base text-[#FF9900] font-bold self-start mt-1">₹</span>
                  <span className="text-3xl sm:text-4xl font-black text-white leading-none font-['Space_Grotesk']">
                    {product.priceWhole.toLocaleString('en-IN')}
                  </span>
                  {product.priceDecimal !== '00' && (
                    <span className="text-base text-white font-bold self-start mt-1 underline decoration-[#FF9900]/50">
                      .{product.priceDecimal}
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through ml-2">
                      ₹{product.originalPrice.toFixed(0)}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs bg-[#00E676]/20 text-[#00E676] px-2.5 py-1 rounded-full font-bold">
                  Verified in India
                </span>
              </div>
            </div>

            {/* Live Platform Links */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-gray-300 block uppercase font-['Space_Grotesk']">
                Available on Indian Quick-Commerce & E-Commerce Apps:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.availablePlatforms && product.availablePlatforms.map((plat, i) => (
                  <a
                    key={i}
                    href={plat.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#0F1111]/80 border border-white/10 hover:border-[#FF9900] flex items-center justify-between transition-all group"
                  >
                    <div>
                      <div className="font-bold text-sm text-white flex items-center gap-1.5">
                        <span>{plat.platform}</span>
                        <ExternalLink size={12} className="text-gray-400 group-hover:text-[#FF9900]" />
                      </div>
                      <div className="text-[11px] text-[#00E676] font-semibold flex items-center gap-1 mt-0.5">
                        <Truck size={12} /> {plat.deliveryTime} ({plat.badge})
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-black text-[#FF9900] font-mono">₹{plat.priceWhole}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => onAddToCart(product)}
                className={`w-full py-4 rounded-xl font-bold font-['Space_Grotesk'] text-base shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 ${
                  isInCart
                    ? 'bg-[#00E676] text-black shadow-[0_0_20px_rgba(0,230,118,0.4)]'
                    : 'bg-[#FF9900] hover:bg-[#ffaa2b] text-black shadow-[0_0_20px_rgba(255,153,0,0.4)]'
                }`}
              >
                {isInCart ? (
                  <>
                    <Check size={20} className="stroke-[2.5]" />
                    <span>Saved to Your Clean Swaps • Add Another</span>
                  </>
                ) : (
                  <>
                    <Bookmark size={20} className="stroke-[2.5]" />
                    <span>Save to My Health Log & Clean Swaps</span>
                  </>
                )}
              </button>
            </div>

            {/* Security Guarantee */}
            <div className="flex items-center justify-center gap-6 text-xs text-gray-400 pt-2 border-t border-white/10">
              <div className="flex items-center gap-1">
                <Lock size={14} className="text-[#00E676]" />
                <span>FSSAI Compliant Review</span>
              </div>
              <div className="flex items-center gap-1">
                <RefreshCw size={14} className="text-[#FF9900]" />
                <span>Independent AI Verification</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
