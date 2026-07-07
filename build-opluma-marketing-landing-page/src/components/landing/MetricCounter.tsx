import React, { useEffect, useState, useRef } from 'react';

interface MetricCounterProps {
  endValue: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  sublabel?: string;
  duration?: number;
}

export const MetricCounter: React.FC<MetricCounterProps> = ({
  endValue,
  suffix = '',
  prefix = '',
  decimals = 0,
  label,
  sublabel,
  duration = 2000
}) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          startCountAnimation();
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated, endValue]);

  const startCountAnimation = () => {
    const startTime = performance.now();
    const updateCounter = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Easing out cubic for satisfying slow-down at the end
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentVal = easeOut * endValue;
      
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(endValue);
      }
    };

    requestAnimationFrame(updateCounter);
  };

  const formattedValue = count.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });

  return (
    <div ref={elementRef} className="p-6 md:p-8 bg-[#232F3E]/60 border border-white/10 rounded-2xl backdrop-blur-md relative overflow-hidden group hover:border-[#FF9900]/50 transition-all duration-300">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#FF9900]/10 to-transparent rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>
      <div className="text-3xl md:text-5xl font-extrabold font-['Space_Grotesk'] tracking-tight text-white mb-2 flex items-baseline">
        <span className="text-[#FF9900] mr-0.5">{prefix}</span>
        <span>{formattedValue}</span>
        <span className="text-[#00E676] ml-1">{suffix}</span>
      </div>
      <div className="text-base md:text-lg font-bold text-gray-200 mb-1">{label}</div>
      {sublabel && <div className="text-xs md:text-sm text-gray-400">{sublabel}</div>}
    </div>
  );
};
