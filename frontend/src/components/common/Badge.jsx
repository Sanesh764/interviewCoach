import React from 'react';

export const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className = '',
  icon: Icon,
  ...props
}) => {
  const variants = {
    // 1. Warm Neutral / Default
    default: 'bg-[#FAF3E3] text-[#44403C] border-[#E8D7B5]',
    neutral: 'bg-white text-[#44403C] border-[#E8D7B5] shadow-warm-xs',
    dark: 'bg-[#1C1917] text-[#FFF4DE] border-[#1C1917]',
    
    // 2. Warm Amber / Caramel
    amber: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    caramel: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    warning: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    
    // 3. Success / Emerald
    emerald: 'bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]',
    success: 'bg-[#F0FDF4] text-[#166534] border-[#BBF7D0]',

    // 4. Danger / Rose
    rose: 'bg-[#FFF1F2] text-[#9F1239] border-[#FECDD3]',
    danger: 'bg-[#FFF1F2] text-[#9F1239] border-[#FECDD3]',

    // 5. Info / Sky
    sky: 'bg-[#F0F9FF] text-[#075985] border-[#BAE6FD]',
    info: 'bg-[#F0F9FF] text-[#075985] border-[#BAE6FD]',

    // 6. Purple / Violet
    purple: 'bg-[#FAF5FF] text-[#6B21A8] border-[#E9D5FF]',
    indigo: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',

    // Legacy aliases
    lime: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    'lime-solid': 'bg-[#1C1917] text-[#FFF4DE] border-transparent font-bold',
    charcoal: 'bg-[#FAF3E3] text-[#44403C] border-[#E8D7B5]',
  };

  const dotColors = {
    default: 'bg-[#78716C]',
    neutral: 'bg-[#78716C]',
    dark: 'bg-[#FFF4DE]',
    amber: 'bg-[#D97706]',
    caramel: 'bg-[#D97706]',
    warning: 'bg-[#D97706]',
    emerald: 'bg-[#16A34A]',
    success: 'bg-[#16A34A]',
    rose: 'bg-[#E11D48]',
    danger: 'bg-[#E11D48]',
    sky: 'bg-[#0284C7]',
    info: 'bg-[#0284C7]',
    purple: 'bg-[#9333EA]',
    indigo: 'bg-[#D97706]',
    lime: 'bg-[#D97706]',
    'lime-solid': 'bg-[#FFF4DE]',
    charcoal: 'bg-[#78716C]',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[11px] font-medium tracking-tight',
    md: 'px-2.5 py-1 text-xs font-semibold tracking-tight',
    lg: 'px-3 py-1.5 text-sm font-semibold tracking-tight',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border transition-colors select-none ${
        variants[variant] || variants.default
      } ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${dotColors[variant] || dotColors.default}`}
        />
      )}
      {Icon && <Icon className="w-3.5 h-3.5" />}
      <span>{children}</span>
    </span>
  );
};
