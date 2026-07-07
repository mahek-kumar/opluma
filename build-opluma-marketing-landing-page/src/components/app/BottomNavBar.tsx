import React from 'react';
import { Home, User, Scan, Bookmark, Sparkles } from 'lucide-react';

interface BottomNavBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenLens: () => void;
  savedSwapsCount: number;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onTabChange,
  onOpenLens,
  savedSwapsCount
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F1111]/95 backdrop-blur-xl border-t border-white/10 px-4 py-2 sm:hidden pb-safe">
      <div className="max-w-md mx-auto flex items-center justify-between relative">
        
        {/* Tab 1: Home */}
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-1 py-1 px-3 transition-colors ${
            activeTab === 'home' ? 'text-[#FF9900]' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Home size={22} className={activeTab === 'home' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
          <span className="text-[10px] font-bold font-['Space_Grotesk']">Explore</span>
        </button>

        {/* Tab 2: Profile */}
        <button
          onClick={() => onTabChange('profile')}
          className={`flex flex-col items-center gap-1 py-1 px-3 transition-colors ${
            activeTab === 'profile' ? 'text-[#FF9900]' : 'text-gray-400 hover:text-white'
          }`}
        >
          <User size={22} className={activeTab === 'profile' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
          <span className="text-[10px] font-bold font-['Space_Grotesk']">My Scans</span>
        </button>

        {/* Floating Center Action Button: Opluma Lens */}
        <div className="relative -top-5 flex flex-col items-center">
          <button
            onClick={onOpenLens}
            className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00E676] via-[#00c968] to-[#FF9900] p-0.5 shadow-[0_0_20px_rgba(0,230,118,0.6)] hover:shadow-[0_0_30px_rgba(0,230,118,0.9)] active:scale-95 transition-all flex items-center justify-center group"
            aria-label="Launch Opluma Lens"
          >
            <div className="w-full h-full bg-[#0F1111] rounded-full flex items-center justify-center group-hover:bg-transparent transition-colors">
              <Scan size={26} className="text-[#00E676] group-hover:text-black transition-colors stroke-[2.5] animate-pulse" />
            </div>
          </button>
          <span className="text-[10px] font-black uppercase tracking-wider text-[#00E676] mt-1 font-['Space_Grotesk'] flex items-center gap-0.5">
            <Sparkles size={10} /> Scan
          </span>
        </div>

        {/* Tab 3: Saved Swaps */}
        <button
          onClick={() => onTabChange('cart')}
          className={`relative flex flex-col items-center gap-1 py-1 px-3 transition-colors ${
            activeTab === 'cart' ? 'text-[#FF9900]' : 'text-gray-400 hover:text-white'
          }`}
        >
          <div className="relative">
            <Bookmark size={22} className={activeTab === 'cart' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
            {savedSwapsCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#00E676] text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-[#0F1111]">
                {savedSwapsCount > 9 ? '9+' : savedSwapsCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold font-['Space_Grotesk']">Swaps</span>
        </button>

      </div>
    </nav>
  );
};
