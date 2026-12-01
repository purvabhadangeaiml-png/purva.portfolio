/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#E50914',
          darkRed: '#B81D24',
          deepCrimson: '#831010',
          dark: '#141414',
          black: '#080808',
          card: '#181818',
        }
      },
      fontFamily: {
        cinematic: ['Cinzel', 'Cinzel Decorative', 'Trajan Pro', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Merriweather', 'Georgia', 'serif'],
        bebas: ['Bebas Neue', 'Oswald', 'sans-serif'],
        script: ['Alex Brush', 'cursive']
      },
      letterSpacing: {
        'widest-xl': '0.35em',
        'widest-2xl': '0.5em',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at 50% 35%, rgba(229, 9, 20, 0.3) 0%, rgba(131, 16, 16, 0.15) 50%, transparent 80%)',
        'vignette': 'radial-gradient(circle at center, transparent 35%, rgba(4, 4, 4, 0.88) 100%)',
        'metallic': 'linear-gradient(180deg, #FFFFFF 0%, #E2E8F0 25%, #94A3B8 50%, #CBD5E1 75%, #FFFFFF 100%)',
      },
      boxShadow: {
        'glow-red': '0 0 50px -10px rgba(229, 9, 20, 0.5)',
        'glow-red-lg': '0 0 100px -20px rgba(229, 9, 20, 0.65)',
        'glow-subtle': '0 0 25px 0 rgba(229, 9, 20, 0.3)',
      }
    },
  },
  plugins: [],
}
