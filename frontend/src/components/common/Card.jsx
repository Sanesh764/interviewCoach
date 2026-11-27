import React from 'react';

export const Card = ({
  children,
  className = '',
  hover = false,
  variant = 'default', // 'default' | 'warm' | 'sunken' | 'dark' | 'outline'
  onClick,
  ...props
}) => {
  const variantStyles = {
    // 1. Default: Crisp white elevated surface on warm parchment background
    default: 'bg-white text-[#1C1917] border border-[#E8D7B5] shadow-warm-xs',
    white: 'bg-white text-[#1C1917] border border-[#E8D7B5] shadow-warm-xs',
    
    // 2. Warm: Soft parchment tint for secondary panels
    warm: 'bg-[#FAF3E3] text-[#1C1917] border border-[#E8D7B5] shadow-warm-xs',
    
    // 3. Sunken: Recessed container for input areas or sub-components
    sunken: 'bg-[#F5E8CB] text-[#1C1917] border border-[#E2D1AC]',
    
    // 4. Dark: Rich obsidian feature card (used sparingly for contrast)
    dark: 'bg-[#1C1917] text-[#FFF4DE] border border-[#292524] shadow-warm-md',
    
    // 5. Outline: Transparent with warm subtle border
    outline: 'bg-transparent text-[#1C1917] border border-[#E8D7B5]',

    // Legacy aliases mapped gracefully
    charcoal: 'bg-[#FAF3E3] text-[#1C1917] border border-[#E8D7B5]',
    light: 'bg-white text-[#1C1917] border border-[#E8D7B5]',
  };

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-6 transition-all duration-200 ${variantStyles[variant] || variantStyles.default} ${
        hover ? 'hover:border-[#D4C097] hover:shadow-warm-md cursor-pointer' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
