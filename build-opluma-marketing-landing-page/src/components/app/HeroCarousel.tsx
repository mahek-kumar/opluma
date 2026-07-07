import React, { useState, useEffect } from 'react';
import { HERO_CAROUSEL_SLIDES } from '../../data/mockProducts';
import { ChevronLeft, ChevronRight, Scan, ArrowRight, ShieldCheck } from 'lucide-react';

interface HeroCarouselProps {
  onOpenLens: () => void;
  onFilterCategory: (cat: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onOpenLens, onFilterCategory }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = HERO_CAROUSEL_SLIDES;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];

  const handleCtaClick = () => {
    if (currentSlide === 0) {
      onFilterCategory('Trending Scans');
    } else if (currentSlide === 1) {
      onFilterCategory('Safer Swaps');
    } else {
      onOpenLens();
    }
  };

  return (
    <div className="p-3 md:p-6 max-w-7xl mx-auto">
      <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-[#232F3E] border border-white/10 shadow-2xl aspect-[16/9] sm:aspect-[21/8] max-h-[360px] group">
        
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1111] via-[#0F1111]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1111]/90 via-transparent to-transparent sm:hidden"></div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 h-full p-5 sm:p-8 md:p-12 flex flex-col justify-center max-w-xl text-white">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span 
              className="px-2.5 py-0.5 rounded text-[10px] sm:text-xs font-black uppercase tracking-wider text-black"
              style={{ backgroundColor: slide.color }}
            >
              {slide.badge}
            </span>
            <span className="text-xs text-[#00E676] font-semibold flex items-center gap-1">
              <ShieldCheck size={13} /> Opluma Verified
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl md:text-4xl font-black font-['Space_Grotesk'] leading-tight mb-2 sm:mb-3">
            {slide.title}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-gray-300 mb-4 sm:mb-6 line-clamp-2 sm:line-clamp-3">
            {slide.subtitle}
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCtaClick}
              className="px-5 py-2.5 rounded-xl bg-[#FF9900] hover:bg-[#ffaa2b] text-black font-bold font-['Space_Grotesk'] text-xs sm:text-sm shadow-lg flex items-center gap-2 active:scale-95 transition-all"
            >
              <Scan size={16} className="stroke-[2.5]" />
              <span>{slide.cta}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
          aria-label="Previous Deal"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
          aria-label="Next Deal"
        >
          <ChevronRight size={20} />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-3 right-4 sm:right-8 z-20 flex items-center gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                currentSlide === idx ? 'w-6 bg-[#FF9900]' : 'w-2 bg-white/40 hover:bg-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
};
