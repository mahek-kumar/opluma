import React from 'react';
import { CATEGORIES } from '../../data/mockProducts';
import * as Icons from 'lucide-react';

interface CategoryCarouselProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({
  activeCategory,
  onSelectCategory
}) => {
  return (
    <div className="bg-[#0F1111] py-2.5 px-3 md:px-6 border-b border-white/5 overflow-x-auto no-scrollbar select-none">
      <div className="max-w-7xl mx-auto flex items-center gap-2 w-max">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id || (activeCategory === 'all' && cat.id === 'all');
          // Dynamic icon loading from Lucide
          const IconComponent = (Icons as Record<string, any>)[cat.icon] || Icons.Tag;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 whitespace-nowrap border ${
                isSelected
                  ? 'bg-[#FF9900] text-black border-[#FF9900] shadow-[0_0_12px_rgba(255,153,0,0.4)]'
                  : 'bg-[#232F3E]/80 text-gray-300 border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              <IconComponent size={14} className={isSelected ? 'text-black stroke-[2.5]' : 'text-[#00E676] stroke-[2.2]'} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
