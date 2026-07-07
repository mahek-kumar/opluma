import React from 'react';
import { ShieldCheck, AlertTriangle, XCircle, Star } from 'lucide-react';

interface OplumaScoreBadgeProps {
  score: number;
  grade?: 'A' | 'B' | 'C' | 'D' | 'E';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
  className?: string;
  imdbStyle?: boolean;
}

export const OplumaScoreBadge: React.FC<OplumaScoreBadgeProps> = ({
  score,
  grade,
  size = 'sm',
  showLabel = false,
  className = '',
  imdbStyle = false
}) => {
  // Determine Grade if not passed
  let computedGrade = grade;
  if (!computedGrade) {
    if (score >= 9.0) computedGrade = 'A';
    else if (score >= 8.0) computedGrade = 'B';
    else if (score >= 6.0) computedGrade = 'C';
    else if (score >= 4.0) computedGrade = 'D';
    else computedGrade = 'E';
  }

  // Determine color threshold
  let bgColor = 'bg-[#4CAF50] text-black';
  let borderColor = 'border-[#4CAF50]';
  let textColor = 'text-[#00E676]';
  let glowColor = 'shadow-[0_0_10px_rgba(76,175,80,0.5)]';
  let label = `Grade ${computedGrade} • Clean`;
  let Icon = ShieldCheck;

  if (score < 5.0) {
    bgColor = 'bg-[#F44336] text-white';
    borderColor = 'border-[#F44336]';
    textColor = 'text-[#F44336]';
    glowColor = 'shadow-[0_0_10px_rgba(244,67,54,0.5)]';
    label = `Grade ${computedGrade} • Alert Red`;
    Icon = XCircle;
  } else if (score < 8.0) {
    bgColor = 'bg-[#FFEB3B] text-black';
    borderColor = 'border-[#FFEB3B]';
    textColor = 'text-[#FFEB3B]';
    glowColor = 'shadow-[0_0_10px_rgba(255,235,59,0.5)]';
    label = `Grade ${computedGrade} • Moderate`;
    Icon = AlertTriangle;
  }

  // Size variations
  const sizeStyles = {
    xs: 'px-1.5 py-0.5 text-xs font-extrabold rounded gap-1',
    sm: 'px-2 py-0.5 text-xs font-extrabold rounded-md gap-1',
    md: 'px-2.5 py-1 text-sm font-extrabold rounded-md gap-1.5',
    lg: 'px-3.5 py-1.5 text-base font-black rounded-lg gap-2',
    xl: 'px-4 py-2 text-xl font-black rounded-xl gap-2.5 shadow-lg'
  };

  const iconSizes = {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 18,
    xl: 22
  };

  if (imdbStyle) {
    return (
      <div 
        className={`inline-flex items-center font-['Space_Grotesk'] font-bold border ${borderColor} bg-[#0F1111]/90 backdrop-blur-md px-2 py-0.5 rounded-md text-xs tracking-wide shadow-sm ${className}`}
        title={`Opluma Clean Score: ${score}/10 (Grade ${computedGrade})`}
      >
        <span className="bg-[#FF9900] text-black font-black px-1 py-0.2 rounded text-[10px] mr-1 uppercase">Grade {computedGrade}</span>
        <Star size={11} className="text-[#FF9900] fill-[#FF9900] mr-1 inline" />
        <span className={textColor}>{score.toFixed(1)}</span>
        <span className="text-gray-400 text-[10px] ml-0.5">/10</span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center font-['Space_Grotesk'] tracking-tight ${sizeStyles[size]} ${bgColor} ${glowColor} transition-all duration-200 select-none z-10 ${className}`}
      title={`Opluma AI Rating: ${score}/10 (${label})`}
    >
      <Icon size={iconSizes[size]} className="shrink-0 stroke-[2.5]" />
      <span className="leading-none">{score.toFixed(1)}/10</span>
      {showLabel && (
        <span className="text-[11px] uppercase tracking-wider font-semibold ml-1 opacity-90 border-l border-current/30 pl-1.5">
          {label}
        </span>
      )}
    </div>
  );
};
