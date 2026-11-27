import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  icon: Icon,
  type = 'button',
  onClick,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#FFF4DE] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer tracking-tight select-none';

  const variants = {
    // 1. Primary: Rich obsidian stone with warm ivory text (Highest prominence)
    primary: 'bg-[#1C1917] hover:bg-[#292524] text-[#FFF4DE] font-semibold shadow-warm-sm hover:shadow-warm-md focus:ring-[#1C1917] active:scale-[0.99]',
    
    // 2. Secondary: Crisp white with subtle warm border
    secondary: 'bg-white hover:bg-[#FAF3E3] text-[#1C1917] border border-[#E8D7B5] hover:border-[#D4C097] font-semibold shadow-warm-xs focus:ring-[#E8D7B5] active:scale-[0.99]',
    
    // 3. Accent / Caramel: Warm terracotta amber
    accent: 'bg-[#B45309] hover:bg-[#92400E] text-white font-semibold shadow-warm-sm hover:shadow-warm-md focus:ring-[#B45309] active:scale-[0.99]',
    caramel: 'bg-[#B45309] hover:bg-[#92400E] text-white font-semibold shadow-warm-sm hover:shadow-warm-md focus:ring-[#B45309] active:scale-[0.99]',

    // 4. Subtle / Soft: Warm cream background
    soft: 'bg-[#FAF3E3] hover:bg-[#F5E8CB] text-[#1C1917] border border-[#E8D7B5] font-semibold focus:ring-[#E8D7B5] active:scale-[0.99]',

    // 5. Outline: Clean transparent background with warm border
    outline: 'border border-[#E8D7B5] hover:border-[#1C1917] text-[#44403C] hover:text-[#1C1917] hover:bg-white/80 focus:ring-[#1C1917] active:scale-[0.99]',

    // 6. Danger: Deep rose
    danger: 'bg-[#BE123C] hover:bg-[#9F1239] text-white font-semibold shadow-warm-sm focus:ring-[#BE123C] active:scale-[0.99]',

    // 7. Ghost: Bare text with soft warm hover
    ghost: 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF3E3] focus:ring-[#E8D7B5]',

    // Legacy alias compatibility
    charcoal: 'bg-[#292524] hover:bg-[#1C1917] text-[#FFF4DE] font-semibold focus:ring-[#1C1917]',
    'lime-outline': 'border border-[#B45309] text-[#B45309] hover:bg-[#FAF3E3] font-semibold focus:ring-[#B45309]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
    md: 'px-4 py-2 text-sm gap-2 rounded-xl',
    lg: 'px-5 py-2.5 text-sm sm:text-base gap-2.5 rounded-xl font-semibold',
    xl: 'px-7 py-3 text-base sm:text-lg gap-3 rounded-xl font-bold',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-current" />
          <span>{children}</span>
        </>
      ) : (
        <>
          {Icon && <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />}
          <span>{children}</span>
        </>
      )}
    </button>
  );
};
