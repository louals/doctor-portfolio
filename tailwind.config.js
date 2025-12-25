module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a",
        secondary: "#6b21a8",
        accent: "#f59e0b",
      },
      fontFamily: {
        // Existing fonts
        sans: ["Inter", "sans-serif"],
        mono: ["Fira Code", "monospace"],

        // Classy serif fonts
        playfair: ["'Playfair Display'", "serif"],
        merriweather: ["Merriweather", "serif"],
        lora: ["Lora", "serif"],
        libreBaskerville: ["'Libre Baskerville'", "serif"],
        robotoSlab: ["'Roboto Slab'", "serif"],

        // Classy sans-serif fonts
        poppins: ["Poppins", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
        raleway: ["Raleway", "sans-serif"],
        opensans: ["'Open Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
