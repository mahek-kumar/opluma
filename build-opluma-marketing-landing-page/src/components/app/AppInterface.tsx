import React, { useState } from 'react';
import { Product, MOCK_PRODUCTS } from '../../data/mockProducts';
import { TopNavBar } from './TopNavBar';
import { DeliveryRibbon } from './DeliveryRibbon';
import { CategoryCarousel } from './CategoryCarousel';
import { HeroCarousel } from './HeroCarousel';
import { ProductGrid } from './ProductGrid';
import { BottomNavBar } from './BottomNavBar';
import { ProductDetailPage } from './ProductDetailPage';
import { OplumaLensModal } from './OplumaLensModal';
import { CartView } from './CartView';
import { ProfileView } from './ProfileView';
import { UniversalScannerModal } from './UniversalScannerModal';

interface AppInterfaceProps {
  onBackToLanding: () => void;
}

export const AppInterface: React.FC<AppInterfaceProps> = ({ onBackToLanding }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'profile' | 'cart'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLensOpen, setIsLensOpen] = useState(false);
  const [isUniversalScannerOpen, setIsUniversalScannerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [cartItems, setCartItems] = useState<{ product: Product; quantity: number }[]>([
    { product: MOCK_PRODUCTS[1], quantity: 1 }, // Initialize with Whole Truth Cocoa Grade A
    { product: MOCK_PRODUCTS[3], quantity: 1 }, // Initialize with Slurrp Farm Millets Grade A
  ]);

  // Filter products by category and search query
  const filteredProducts = MOCK_PRODUCTS.filter((prod) => {
    const matchesCategory =
      activeCategory === 'all' ||
      (activeCategory === 'Trending Scans' && prod.oplumaData.overallScore >= 9.0) ||
      (activeCategory === 'Safer Swaps' && prod.category === 'Safer Swaps') ||
      prod.category === activeCategory;

    const matchesSearch =
      searchQuery.trim() === '' ||
      prod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.barcode.includes(searchQuery.trim()) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Saved Swaps operations
  const handleAddToCart = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev; // Already saved
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab as any);
    if (tab === 'home' || tab === 'cart' || tab === 'profile') {
      setSelectedProduct(null);
    }
  };

  const handleScanComplete = (scannedProduct: Product) => {
    setIsLensOpen(false);
    setSelectedProduct(scannedProduct);
    if (activeTab !== 'home') setActiveTab('home');
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0F1111] text-white flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#FF9900]/30 selection:text-[#FF9900]">
      
      {/* Top Header Navigation */}
      <TopNavBar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (activeTab !== 'home') setActiveTab('home');
          if (selectedProduct) setSelectedProduct(null);
        }}
        onOpenLens={() => setIsLensOpen(true)}
        onOpenUniversalScanner={() => setIsUniversalScannerOpen(true)}
        savedSwapsCount={totalCartCount}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onBackToLanding={onBackToLanding}
      />

      {/* Main App Body */}
      <main className="flex-1">
        {selectedProduct ? (
          /* 1. Product Detail Page (PDP) View */
          <ProductDetailPage
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            isInCart={cartItems.some((item) => item.product.id === selectedProduct.id)}
            onOpenLens={() => setIsLensOpen(true)}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
          />
        ) : activeTab === 'cart' ? (
          /* 2. Saved Clean Swaps View */
          <CartView
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
            onOpenLens={() => setIsLensOpen(true)}
            onCheckout={() => {
              alert("Opening your saved Grade A clean swaps directly across your Blinkit and Amazon India partner apps!");
              setActiveTab('home');
            }}
          />
        ) : activeTab === 'profile' ? (
          /* 3. User Profile & Health Log View */
          <ProfileView
            onOpenLens={() => setIsLensOpen(true)}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
          />
        ) : (
          /* 4. Home View (Delivery Ribbon + Carousel + Category Chips + Product Grid) */
          <>
            <DeliveryRibbon />
            
            <CategoryCarousel
              activeCategory={activeCategory}
              onSelectCategory={(cat) => setActiveCategory(cat)}
            />

            {searchQuery.trim() === '' && (
              <HeroCarousel
                onOpenLens={() => setIsLensOpen(true)}
                onFilterCategory={(cat) => setActiveCategory(cat)}
              />
            )}

            <ProductGrid
              products={filteredProducts}
              onSelectProduct={(prod) => setSelectedProduct(prod)}
              onAddToCart={handleAddToCart}
              cartItems={cartItems}
              activeCategory={activeCategory}
              onOpenLens={() => setIsLensOpen(true)}
            />
          </>
        )}
      </main>

      {/* Fixed Bottom Navigation Bar for Mobile */}
      <BottomNavBar
        activeTab={selectedProduct ? 'home' : activeTab}
        onTabChange={handleTabChange}
        onOpenLens={() => setIsLensOpen(true)}
        savedSwapsCount={totalCartCount}
      />

      {/* Opluma Lens Camera Modal Overlay */}
      <OplumaLensModal
        isOpen={isLensOpen}
        onClose={() => setIsLensOpen(false)}
        onScanComplete={handleScanComplete}
      />

      {/* Universal URL / Barcode Scanner Modal */}
      <UniversalScannerModal
        isOpen={isUniversalScannerOpen}
        onClose={() => setIsUniversalScannerOpen(false)}
        onSelectProduct={(prod) => {
          setSelectedProduct(prod);
          if (activeTab !== 'home') setActiveTab('home');
        }}
        onOpenCameraLens={() => setIsLensOpen(true)}
      />
    </div>
  );
};
