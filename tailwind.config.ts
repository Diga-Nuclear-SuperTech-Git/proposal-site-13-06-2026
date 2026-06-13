import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#03030a',
        night: '#090a12',
        aurora: '#7d5fff',
        shimmer: '#e5efff'
      },
      boxShadow: {
        glow: '0 0 80px rgba(125, 95, 255, 0.16)',
        soft: '0 20px 80px rgba(0, 0, 0, 0.35)'
      },
      backgroundImage: {
        aurora: 'radial-gradient(circle at top left, rgba(124, 95, 255, .18), transparent 34%), radial-gradient(circle at 20% 10%, rgba(3, 250, 189, .12), transparent 28%), radial-gradient(circle at 80% 20%, rgba(255, 114, 176, .12), transparent 32%)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'serif']
      }
    }
  },
  plugins: []
}

export default config
