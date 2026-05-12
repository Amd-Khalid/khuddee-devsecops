/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFB6A3",    // Soft peach
        secondary: "#FFD4C9",  // Light peach
        accent: "#FF8B6A",     // Deep peach
        dark: "#2A241F",       // Deep brown-black for text
        light: "#FFF5F2",      // Very light peach
        cream: "#FFF8F0",      // Soft cream background
        yellow: "#FFD97A",     // Warm yellow for highlights
        gradient: "linear-gradient(90deg, #FFD97A 0%, #FFB6A3 100%)", // Gradient for tabs/buttons
        peach: "#f7c9b6", // Custom peach color for buttons
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Quicksand', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
