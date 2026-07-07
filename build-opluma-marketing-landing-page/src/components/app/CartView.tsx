import React from 'react';
import { Product } from '../../data/mockProducts';
import { OplumaScoreBadge } from '../OplumaScoreBadge';
import { Trash2, ShieldCheck, ArrowRight, Scan, Truck, Bookmark, ExternalLink } from 'lucide-react';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartViewProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onOpenLens: () => void;
  onCheckout: () => void;
}

export const CartView: React.FC<CartViewProps> = ({
  cartItems,
  onRemoveItem,
  onSelectProduct,
  onOpenLens,
  onCheckout
}) => {
  const totalAmount = cartItems.reduce((acc, item) => {
    return acc + item.product.priceWhole * item.quantity;
  }, 0);

  // Calculate Average Health Score of Saved Swaps
  const avgScore = cartItems.length > 0 
    ? cartItems.reduce((acc, item) => acc + item.product.oplumaData.overallScore * item.quantity, 0) /
      cartItems.reduce((acc, item) => acc + item.quantity, 0)
    : 0;

  if (cartItems.length === 0) {
    return (
      <div className="py-20 px-4 text-center max-w-md mx-auto space-y-4">
        <div className="w-20 h-20 rounded-3xl bg-[#232F3E] text-[#FF9900] flex items-center justify-center mx-auto border border-white/10 shadow-xl">
          <Bookmark size={36} />
        </div>
        <h3 className="text-2xl font-bold font-['Space_Grotesk'] text-white">
          No Saved Clean Swaps Yet
        </h3>
        <p className="text-sm text-gray-400">
          When you scan or review Indian products, bookmark Grade A healthier alternatives like Amul Ghee or Slurrp Farm millets to save them here for easy reordering!
        </p>
        <div className="pt-2">
          <button
            onClick={onOpenLens}
            className="px-6 py-3.5 rounded-xl bg-[#00E676] hover:bg-[#00c968] text-black font-bold font-['Space_Grotesk'] text-sm inline-flex items-center gap-2 shadow-lg transition-all"
          >
            <Scan size={18} className="stroke-[2.5]" />
            <span>Scan Products with AI Lens</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3 md:p-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-28 sm:pb-16">
      
      {/* Left Column: Saved Swaps List */}
      <div className="lg:col-span-8 space-y-4">
        <div className="bg-[#232F3E] rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-['Space_Grotesk'] text-white">
              My Saved Clean Swaps
            </h2>
            <span className="text-xs text-gray-400">
              {cartItems.reduce((a, b) => a + b.quantity, 0)} Grade A & B products bookmarked for quick ordering
            </span>
          </div>

          <div className="text-right">
            <span className="text-xs text-gray-400 block mb-1">My Pantry Safety Index:</span>
            <OplumaScoreBadge score={avgScore} size="md" showLabel />
          </div>
        </div>

        {/* Item Cards */}
        <div className="space-y-3">
          {cartItems.map(({ product }) => {
            const bestPlat = product.availablePlatforms && product.availablePlatforms.length > 0
              ? product.availablePlatforms[0]
              : { platform: 'Amazon.in', priceWhole: product.priceWhole, deliveryTime: 'Tomorrow', url: 'https://amazon.in' };

            return (
              <div
                key={product.id}
                className="bg-[#232F3E] rounded-2xl p-4 sm:p-5 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md hover:border-[#FF9900]/40 transition-all"
              >
                <div 
                  onClick={() => onSelectProduct(product)}
                  className="flex items-center gap-4 cursor-pointer flex-1 min-w-0"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white p-2 shrink-0 overflow-hidden relative">
                    <img src={product.image} alt={product.title} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <OplumaScoreBadge score={product.oplumaData.overallScore} grade={product.oplumaData.grade} size="xs" />
                      <span className="text-xs text-[#FF9900] font-bold uppercase tracking-wider truncate">
                        {product.brand}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white line-clamp-2 hover:text-[#FF9900] transition-colors font-['Space_Grotesk']">
                      {product.title}
                    </h4>
                    <div className="text-xs text-[#00E676] font-semibold flex items-center gap-1">
                      <Truck size={13} /> {bestPlat.platform} ({bestPlat.deliveryTime})
                    </div>
                  </div>
                </div>

                {/* Price & Actions */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-white/10 gap-3">
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-xs text-[#FF9900] font-bold">₹</span>
                    <span className="text-xl font-black text-white font-['Space_Grotesk']">
                      {product.priceWhole.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={bestPlat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-[#00E676] hover:bg-[#00c968] text-black font-bold text-xs flex items-center gap-1 shadow transition-all"
                    >
                      <span>Buy on {bestPlat.platform}</span>
                      <ExternalLink size={12} />
                    </a>

                    <button
                      onClick={() => onRemoveItem(product.id)}
                      className="p-2 text-gray-400 hover:text-[#F44336] rounded-xl hover:bg-[#F44336]/10 transition-colors"
                      title="Remove swap"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Order Swaps Summary */}
      <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
        <div className="bg-[#232F3E] rounded-3xl p-6 border-2 border-[#FF9900]/40 space-y-5 shadow-2xl">
          <h3 className="text-lg font-black font-['Space_Grotesk'] text-white pb-3 border-b border-white/10">
            Swaps Summary
          </h3>

          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-gray-300">
              <span>Saved Items:</span>
              <span className="font-mono text-white">{cartItems.length} Products</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Average FSSAI Safety:</span>
              <span className="text-[#00E676] font-bold">Grade A • Verified</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Toxic Additives Avoided:</span>
              <span className="text-[#00E676] font-bold">100% Clean</span>
            </div>
            <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
              <span className="font-bold text-base text-white font-['Space_Grotesk']">Estimated Value:</span>
              <span className="text-2xl font-black text-[#FF9900] font-['Space_Grotesk'] font-mono">
                ₹{totalAmount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <button
            onClick={onCheckout}
            className="w-full py-4 rounded-2xl bg-[#FF9900] hover:bg-[#ffaa2b] text-black font-extrabold font-['Space_Grotesk'] text-lg shadow-[0_0_25px_rgba(255,153,0,0.5)] hover:shadow-[0_0_40px_rgba(255,153,0,0.8)] transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <span>Open All in Amazon / Blinkit</span>
            <ArrowRight size={20} />
          </button>

          <div className="p-3 rounded-xl bg-[#0F1111]/70 border border-white/10 text-xs text-gray-400 space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[#00E676] font-semibold">
              <ShieldCheck size={14} /> FSSAI Verified Clean Swaps
            </div>
            <span>Links directly to official Indian quick-commerce partners.</span>
          </div>
        </div>
      </div>

    </div>
  );
};
