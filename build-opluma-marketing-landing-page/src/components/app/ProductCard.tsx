import React from 'react';
import { Product } from '../../data/mockProducts';
import { OplumaScoreBadge } from '../OplumaScoreBadge';
import { Check, Bookmark, Star, ExternalLink } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  isInCart?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
  isInCart = false
}) => {
  const bestPlatform = product.availablePlatforms && product.availablePlatforms.length > 0
    ? product.availablePlatforms[0]
    : { platform: 'Amazon.in', priceWhole: product.priceWhole, deliveryTime: 'Tomorrow', url: 'https://amazon.in', badge: 'Prime', inStock: true };

  return (
    <div 
      onClick={() => onSelectProduct(product)}
      className="bg-[#232F3E] rounded-xl sm:rounded-2xl border border-white/10 hover:border-[#FF9900]/50 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer group shadow-md hover:shadow-xl relative"
    >
      {/* Top Image Section with Clean White Background */}
      <div className="relative w-full aspect-square bg-white p-3 sm:p-5 flex items-center justify-center overflow-hidden">
        {/* Overlaid on Top-Left Corner: Opluma Score Badge */}
        <div className="absolute top-2 left-2 z-10">
          <OplumaScoreBadge score={product.oplumaData.overallScore} grade={product.oplumaData.grade} size="sm" />
        </div>

        {/* Amazon Choice / Best Seller / Blinkit badge on Top-Right */}
        {product.isBlinkitInstant && (
          <div className="absolute top-2 right-2 z-10 bg-[#f8cb46] text-black font-black text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded shadow flex items-center gap-0.5">
            <span>Blinkit 10m</span>
          </div>
        )}
        {!product.isBlinkitInstant && product.isBestSeller && (
          <div className="absolute top-2 right-2 z-10 bg-[#FF9900] text-black font-black text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded shadow">
            Best Seller
          </div>
        )}

        {/* Product Image */}
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Quick FSSAI / Barcode Overlay on hover */}
        <div className="absolute bottom-1 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white font-mono text-[9px] px-1.5 py-0.5 rounded">
          {product.barcode}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
        <div>
          {/* Brand & Reviews */}
          <div className="flex items-center justify-between gap-1 text-[11px] text-gray-400 mb-1">
            <span className="font-bold uppercase tracking-wider text-gray-400 truncate max-w-[65%]">
              {product.brand}
            </span>
            <div className="flex items-center gap-0.5 shrink-0 text-[#FF9900]">
              <Star size={11} className="fill-[#FF9900]" />
              <span className="text-white font-semibold">{product.rating}</span>
              <span className="text-gray-500 text-[10px]">({product.reviewCount > 1000 ? `${(product.reviewCount/1000).toFixed(1)}k` : product.reviewCount})</span>
            </div>
          </div>

          {/* Truncated Product Title (max 2 lines) */}
          <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug group-hover:text-[#FF9900] transition-colors font-['Space_Grotesk'] min-h-[2.25rem]">
            {product.title}
          </h3>
        </div>

        {/* Price & Delivery Section */}
        <div className="pt-2 border-t border-white/5 space-y-1.5">
          {/* Rupee Price Formatted Beautifully: large whole numbers, small superscript decimals */}
          <div className="flex items-baseline gap-0.5">
            <span className="text-xs text-[#FF9900] font-bold self-start mt-0.5">₹</span>
            <span className="text-lg sm:text-xl font-black text-white leading-none font-['Space_Grotesk']">
              {product.priceWhole.toLocaleString('en-IN')}
            </span>
            {product.priceDecimal !== '00' && (
              <span className="text-xs text-white font-bold self-start mt-0.5 underline decoration-[#FF9900]/40">
                .{product.priceDecimal}
              </span>
            )}
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through ml-1.5">
                ₹{product.originalPrice.toFixed(0)}
              </span>
            )}
            <span className="text-[10px] text-gray-400 ml-auto font-mono">{bestPlatform.platform}</span>
          </div>

          {/* Platform Delivery Badge */}
          <div className="flex items-center gap-1.5">
            <span className={`font-black text-[9px] px-1 py-0.2 rounded shrink-0 ${
              bestPlatform.platform === 'Blinkit' || bestPlatform.platform === 'Zepto' ? 'bg-[#f8cb46] text-black' : 'bg-[#00a8e1] text-black italic'
            }`}>
              {bestPlatform.platform === 'Blinkit' ? '10 mins' : bestPlatform.platform === 'Zepto' ? '8 mins' : 'Prime'}
            </span>
            <span className="text-[11px] text-gray-300 font-medium truncate">
              {product.deliveryBadge}
            </span>
          </div>

          {/* Save Swap / Review Action Button */}
          <div className="pt-1 flex items-center gap-1.5">
            <button
              onClick={(e) => onAddToCart(product, e)}
              className={`flex-1 py-1.5 sm:py-2 rounded-lg font-bold text-xs font-['Space_Grotesk'] flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                isInCart
                  ? 'bg-[#00E676] text-black shadow-[0_0_10px_rgba(0,230,118,0.3)]'
                  : 'bg-[#FF9900] hover:bg-[#ffaa2b] text-black shadow-sm'
              }`}
            >
              {isInCart ? (
                <>
                  <Check size={14} className="stroke-[2.5]" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Bookmark size={14} className="stroke-[2.5]" />
                  <span>Save Swap</span>
                </>
              )}
            </button>

            <a
              href={bestPlatform.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-1.5 sm:p-2 rounded-lg bg-[#0F1111] hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-colors shrink-0"
              title={`Buy on ${bestPlatform.platform}`}
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
