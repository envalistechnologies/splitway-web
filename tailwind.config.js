/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spruce: {
          DEFAULT: '#0B6E68',
          dark: '#07514C',
          deep: '#053835',
          light: '#53C6BD',
        },
        mint: '#D6F0EC',
        terracotta: {
          DEFAULT: '#C94F32',
          soft: '#FCE7E1',
          light: '#FFB4A1',
        },
        emeraldLedger: {
          DEFAULT: '#177A54',
          soft: '#DDF3E9',
          light: '#6DD9AD',
        },
        amberGold: {
          DEFAULT: '#B57614',
          soft: '#FAF0DA',
          light: '#F2C26B',
        },
        canvas: '#F5F7F6',
        surface: '#FFFFFF',
        surfaceVariant: '#E9EEEC',
        ink: '#121C1B',
        inkMuted: '#4A5957',
        line: '#DCE4E2',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 8px 30px -12px rgba(5, 56, 53, 0.10)',
        soft: '0 4px 16px -6px rgba(5, 56, 53, 0.08)',
        hero: '0 24px 60px -20px rgba(5, 56, 53, 0.28)',
      },
    },
  },
  plugins: [],
}
