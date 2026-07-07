import React from 'react';
import { Product } from '../../data/mockProducts';
import { ProductCard } from './ProductCard';
import { Sparkles, Scan } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  cartItems: { product: Product; quantity: number }[];
  activeCategory: string;
  onOpenLens: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  cartItems,
  activeCategory,
  onOpenLens
}) => {
  const isProductInCart = (id: string) => cartItems.some((item) => item.product.id === id);

  if (products.length === 0) {
    return (
      <div className="py-20 px-4 text-center max-w-md mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-[#232F3E] text-[#FF9900] flex items-center justify-center mx-auto mb-4 border border-white/10">
          <Scan size={32} />
        </div>
        <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white mb-2">
          No Products Found
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          We couldn't find any items matching your filter in this category. Try searching with Opluma Lens to scan any item instantly.
        </p>
        <button
          onClick={onOpenLens}
          className="px-6 py-3 rounded-xl bg-[#00E676] hover:bg-[#00c968] text-black font-bold font-['Space_Grotesk'] text-sm inline-flex items-center gap-2 shadow-[0_0_15px_rgba(0,230,118,0.4)] transition-all"
        >
          <Scan size={18} className="stroke-[2.5]" />
          <span>Launch Opluma Lens Scanner</span>
        </button>
      </div>
    );
  }

  return (
    <div className="p-3 md:p-6 max-w-7xl mx-auto space-y-4">
      {/* Grid Header */}
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="font-['Space_Grotesk'] font-bold text-base sm:text-lg text-white">
            {activeCategory === 'all' || activeCategory === 'Keep Shopping' ? 'Recommended For You' : `${activeCategory} Deals`}
          </span>
          <span className="text-xs bg-[#232F3E] text-gray-300 px-2 py-0.5 rounded-full font-semibold">
            {products.length} {products.length === 1 ? 'item' : 'items'}
          </span>
        </div>
        <div className="text-xs text-[#00E676] font-semibold flex items-center gap-1">
          <Sparkles size={14} /> AI Health Scanned
        </div>
      </div>

      {/* 2-Column Mobile / 3-Column Tablet / 4-Column Desktop Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {products.map((prod) => (
          <ProductCard
            key={prod.id}
            product={prod}
            onSelectProduct={onSelectProduct}
            onAddToCart={onAddToCart}
            isInCart={isProductInCart(prod.id)}
          />
        ))}
      </div>
    </div>
  );
};
