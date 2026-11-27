/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      colors: {
        // Primary Parchment/Cream Palette built around #FFF4DE
        parchment: {
          DEFAULT: '#FFF4DE', // Primary Reference Color
          50: '#FDFBF7',
          100: '#FAF3E3',
          200: '#FFF4DE', // Base Canvas
          300: '#F7EACD',
          400: '#EED9AD',
          500: '#DEC285',
          600: '#C7A562',
          700: '#A18244',
          800: '#7A6233',
          900: '#4F3F21',
          950: '#2D2311',
        },
        // Semantic Warm Surface System
        surface: {
          canvas: '#FFF4DE',       // Base background
          card: '#FFFFFF',         // Pure clean white card on warm canvas
          warm: '#FAF3E3',         // Tinted warm panel / secondary card
          sunken: '#F5E8CB',       // Recessed wells, input background, pill background
          muted: '#EEDCBA',        // Highlight borders / muted dividers
          border: '#E8D7B5',       // Primary subtle hairline border
          borderLight: '#F2E6CE',  // Ultra-light inner border
          borderDark: '#D4C097',   // Prominent border on hover
          hover: '#FBF5E8',        // Soft interactive hover
        },
        // Sophisticated Dark Text & Dark Accents
        stone: {
          DEFAULT: '#1C1917',
          950: '#0C0A09', // Deepest black-stone
          900: '#1C1917', // Primary heading & text color (high contrast)
          800: '#292524', // Secondary dark headers
          700: '#44403C', // Body text (maximum readability)
          600: '#57534E', // Secondary text
          500: '#78716C', // Muted metadata & labels
          400: '#A8A29E', // Subtle placeholders
          300: '#D6D3D1', // Inactive icons
          200: '#E7E5E4',
          100: '#F5F5F4',
          50: '#FAFAF9',
        },
        // Warm Caramel / Amber Brand Accents
        caramel: {
          DEFAULT: '#B45309',
          light: '#F59E0B',
          dark: '#92400E',
          soft: '#FEF3C7',
          border: '#FDE68A',
        },
        // Primary Brand Accent (Sophisticated Obsidian / Warm Espresso)
        brand: {
          DEFAULT: '#1C1917',
          hover: '#292524',
          light: '#FAF3E3',
          accent: '#B45309',
        },
        // Semantic Status Colors (Soft, accessible warm tints)
        status: {
          success: '#15803D',
          'success-bg': '#F0FDF4',
          'success-border': '#BBF7D0',
          warning: '#B45309',
          'warning-bg': '#FFFBEB',
          'warning-border': '#FDE68A',
          danger: '#BE123C',
          'danger-bg': '#FFF1F2',
          'danger-border': '#FECDD3',
          info: '#0369A1',
          'info-bg': '#F0F9FF',
          'info-border': '#BAE6FD',
        },
      },
      boxShadow: {
        'warm-xs': '0 1px 2px rgba(44, 38, 28, 0.04)',
        'warm-sm': '0 2px 6px -1px rgba(44, 38, 28, 0.05), 0 1px 3px rgba(44, 38, 28, 0.03)',
        'warm-md': '0 8px 20px -3px rgba(44, 38, 28, 0.06), 0 2px 6px -1px rgba(44, 38, 28, 0.03)',
        'warm-lg': '0 16px 36px -4px rgba(44, 38, 28, 0.08), 0 4px 12px -2px rgba(44, 38, 28, 0.04)',
        'warm-xl': '0 24px 48px -6px rgba(44, 38, 28, 0.10), 0 8px 18px -4px rgba(44, 38, 28, 0.05)',
      },
      borderRadius: {
        '3xl': '1.25rem',
        '2xl': '1rem',
        'xl': '0.75rem',
      },
    },
  },
  plugins: [],
}
