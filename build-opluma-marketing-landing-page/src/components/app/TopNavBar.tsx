import React, { useState } from 'react';
import { Menu, Search, Scan, ArrowLeft, X, Sparkles, User, ShieldCheck, HelpCircle, Link as LinkIcon, Bookmark } from 'lucide-react';

interface TopNavBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenLens: () => void;
  onOpenUniversalScanner: () => void;
  savedSwapsCount: number;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onBackToLanding: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  searchQuery,
  onSearchChange,
  onOpenLens,
  onOpenUniversalScanner,
  savedSwapsCount,
  activeTab,
  onTabChange,
  onBackToLanding
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      {/* Sticky Header */}
      <header className="sticky top-0 left-0 right-0 z-40 bg-[#0F1111] border-b border-white/10 shadow-lg py-2.5 px-3 md:px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-2.5 sm:gap-4">
          
          {/* Hamburger Menu & Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="p-2 -ml-1 text-white hover:text-[#FF9900] transition-colors rounded-lg hover:bg-white/5 active:scale-95"
              aria-label="Open Menu"
            >
              <Menu size={24} className="stroke-[2.5]" />
            </button>

            <div 
              onClick={() => onTabChange('home')}
              className="flex items-center gap-1.5 cursor-pointer select-none group"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF9900] to-[#00E676] p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0F1111] rounded-[6px] flex items-center justify-center">
                  <Scan size={18} className="text-[#00E676]" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-['Space_Grotesk'] font-black text-lg tracking-tight text-white leading-none">
                    OPLUMA
                  </span>
                  <span className="text-[9px] bg-[#FF9900] text-black font-black px-1 rounded uppercase">
                    INDIA
                  </span>
                </div>
                <span className="text-[10px] text-gray-400 font-semibold tracking-wider">
                  AI Reviewer
                </span>
              </div>
            </div>
          </div>

          {/* Prominent Middle Search Bar with Embedded Camera Lens Icon */}
          <div className="flex-1 max-w-3xl relative">
            <div className="relative flex items-center w-full bg-[#232F3E] rounded-full border-2 border-transparent focus-within:border-[#FF9900] transition-all shadow-inner overflow-hidden">
              <div className="pl-3.5 pr-2 text-gray-400">
                <Search size={18} />
              </div>
              
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Indian products, paste link or scan barcode..."
                className="w-full py-2 sm:py-2.5 pr-16 text-sm text-white bg-transparent outline-none placeholder:text-gray-400 font-medium"
              />

              {/* Highly Visible Embedded Camera Lens Icon */}
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={onOpenUniversalScanner}
                  className="p-1.5 rounded-full bg-[#FF9900]/20 hover:bg-[#FF9900]/40 text-[#FF9900] font-bold active:scale-95 transition-all flex items-center gap-1 px-2 text-xs"
                  title="Paste Amazon.in or Blinkit Link"
                >
                  <LinkIcon size={14} className="stroke-[2.5]" />
                  <span className="hidden md:inline font-['Space_Grotesk'] text-[11px]">Link</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenLens}
                  className="p-1.5 sm:p-2 rounded-full bg-[#00E676] hover:bg-[#00c968] text-black font-black shadow-[0_0_15px_rgba(0,230,118,0.5)] active:scale-95 transition-all flex items-center gap-1 px-2 sm:px-2.5"
                  title="Launch Opluma Lens Barcode Scanner"
                >
                  <Scan size={15} className="stroke-[2.5]" />
                  <span className="text-[10px] uppercase font-['Space_Grotesk'] hidden sm:inline font-black tracking-wider">
                    Scan
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Saved Swaps / Bookmarks Icon */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onTabChange('cart')}
              className={`relative p-2 rounded-xl transition-all active:scale-95 flex items-center gap-1.5 ${
                activeTab === 'cart' 
                  ? 'bg-[#FF9900]/20 text-[#FF9900] border border-[#FF9900]/40' 
                  : 'text-white hover:text-[#FF9900] hover:bg-white/5'
              }`}
              title="Saved Better Alternatives"
            >
              <div className="relative">
                <Bookmark size={24} className="stroke-[2.2]" />
                {savedSwapsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#00E676] text-black text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0F1111] animate-bounce shadow-md">
                    {savedSwapsCount > 9 ? '9+' : savedSwapsCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold font-['Space_Grotesk'] hidden sm:inline">
                Saved Swaps
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* Side Drawer Menu */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-80 max-w-[85vw] bg-[#0F1111] border-r border-white/10 h-full shadow-2xl flex flex-col z-10 animate-slide-right">
            {/* Drawer Header */}
            <div className="p-5 bg-[#232F3E] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FF9900] text-black flex items-center justify-center font-black text-lg">
                  <User size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Indian Shopper</h4>
                  <span className="text-xs text-[#00E676] font-semibold flex items-center gap-1">
                    <ShieldCheck size={12} /> FSSAI Verified Member
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="p-4 flex-1 overflow-y-auto space-y-6 text-sm font-semibold text-gray-300">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF9900] px-3 block mb-2 font-['Space_Grotesk']">
                  Opluma Review Tools
                </span>
                <div className="space-y-1">
                  <button 
                    onClick={() => { onOpenLens(); setIsDrawerOpen(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/5 flex items-center justify-between text-[#00E676] group"
                  >
                    <span className="flex items-center gap-3">
                      <Scan size={18} className="text-[#00E676]" />
                      <span>Launch Barcode Scanner</span>
                    </span>
                    <span className="text-[10px] bg-[#00E676]/20 text-[#00E676] px-2 py-0.5 rounded font-bold">1.5s AI</span>
                  </button>
                  <button 
                    onClick={() => { onOpenUniversalScanner(); setIsDrawerOpen(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/5 flex items-center gap-3 text-[#FF9900]"
                  >
                    <LinkIcon size={18} className="text-[#FF9900]" />
                    <span>Paste Amazon.in or Blinkit URL</span>
                  </button>
                  <button 
                    onClick={() => { onTabChange('home'); setIsDrawerOpen(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/5 flex items-center gap-3 text-white"
                  >
                    <Sparkles size={18} className="text-[#00E676]" />
                    <span>Trending Indian Scans</span>
                  </button>
                  <button 
                    onClick={() => { onTabChange('cart'); setIsDrawerOpen(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/5 flex items-center gap-3 text-white"
                  >
                    <Bookmark size={18} className="text-[#FF9900]" />
                    <span>My Saved Clean Swaps</span>
                  </button>
                  <button 
                    onClick={() => { onTabChange('profile'); setIsDrawerOpen(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/5 flex items-center gap-3 text-white"
                  >
                    <User size={18} className="text-gray-400" />
                    <span>My Health & Scan Log</span>
                  </button>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 px-3 block mb-2">
                  Settings & Help
                </span>
                <div className="space-y-1">
                  <button 
                    onClick={() => { alert("Opluma India AI v4.20 - FSSAI & Scientific Product Review Platform"); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/5 flex items-center gap-3 text-gray-300"
                  >
                    <HelpCircle size={18} />
                    <span>About Opluma Review Engine</span>
                  </button>
                  <button 
                    onClick={() => { setIsDrawerOpen(false); onBackToLanding(); }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#F44336]/10 hover:text-[#F44336] flex items-center gap-3 text-gray-400 transition-colors mt-4"
                  >
                    <ArrowLeft size={18} />
                    <span>Return to Marketing Page</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-[#232F3E]/50 border-t border-white/10 text-center">
              <span className="text-[11px] text-gray-500 font-mono">
                Opluma India Review Engine v4.2.0
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
