/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505", // Deeper black
        foreground: "#FAFAFA",
        primary: {
          DEFAULT: "#C5A059", // Bronze/muted Gold
          foreground: "#000000",
        },
        secondary: {
          DEFAULT: "#0F0F0F", // Elevated dark
          foreground: "#FAFAFA",
        },
        accent: {
          DEFAULT: "#1E293B", // Deep Slate/Blue
          foreground: "#FAFAFA",
        },
        muted: {
          DEFAULT: "#1A1A1A",
          foreground: "#71717A",
        },
        platinum: "#E5E5E5",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        sans: ["'Inter'", "sans-serif"],
        display: ["'Outfit'", "sans-serif"], // Adding a modern display font
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #0F0F0F 0%, #050505 100%)',
        'bronze-gradient': 'linear-gradient(135deg, #C5A059 0%, #E2C291 50%, #C5A059 100%)',
        'noise': "url('https://grainy-gradients.vercel.app/noise.svg')",
      },
      keyframes: {
        'subtle-zoom': {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '100%': { transform: 'scale(1.05) rotate(0.5deg)' },
        },
        'reveal': {
          '0%': { clipPath: 'inset(100% 0 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      animation: {
        'subtle-zoom': 'subtle-zoom 30s infinite alternate ease-in-out',
        'reveal': 'reveal 0.8s cubic-bezier(0.77, 0, 0.175, 1)',
        'float': 'float 6s infinite ease-in-out',
      }
    },
  },
  plugins: [],
}
