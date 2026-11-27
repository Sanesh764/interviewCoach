import React from 'react';

export const ScoreCard = ({
  title,
  score,
  maxScore = 100,
  icon: Icon,
  subtitle,
}) => {
  const percentage = Math.round((score / maxScore) * 100);

  return (
    <div className="p-5 rounded-2xl bg-white border border-[#E8D7B5] hover:border-[#D4C097] transition-all flex flex-col justify-between shadow-warm-xs hover:shadow-warm-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-bold text-[#78716C] uppercase tracking-wider font-mono">{title}</span>
        {Icon && (
          <div className="p-1.5 rounded-lg bg-[#FAF3E3] border border-[#E8D7B5]">
            <Icon className="w-4 h-4 text-[#B45309]" />
          </div>
        )}
      </div>
      
      <div className="flex items-baseline space-x-1.5 my-1">
        <span className="text-3xl font-extrabold tracking-tight text-[#1C1917]">{score}</span>
        <span className="text-xs text-[#78716C] font-mono">/{maxScore}</span>
      </div>

      {/* Progress Bar in Warm Caramel Amber */}
      <div className="w-full bg-[#FAF3E3] rounded-full h-1.5 mt-3 overflow-hidden border border-[#E8D7B5]">
        <div
          className="h-1.5 rounded-full transition-all duration-700 bg-[#B86B14]"
          style={{ width: `${Math.min(Math.max(percentage, 0), 100)}%` }}
        />
      </div>

      {subtitle && <p className="text-[11px] text-[#78716C] mt-2.5 leading-relaxed">{subtitle}</p>}
    </div>
  );
};
