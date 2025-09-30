/** @type {import('tailwindcss').Config} */
module.exports = {
  // darkMode: "class",
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        transparentBlue: '#1E3A8AC7',
        primaryBlue: '#1E3A8A',
        secondaryBlue: '#60A5FA',
        lightGray: '#C4C4C4',
        darkGray: '#757575',
        primaryOrange: '#FB923C',
        primaryGreen: '#10B981',
        opaqueGray: '#C4C4C41A',
        opaqueBlue: '#4285F41A',
        opaqueGreen: '#10B9811A',
        opaqueOrange: '#FB923C1A',

        percentageGreen: '#81DEAE',
        percentageRed: '#FBA2A2',
        


      },
    },
  },
  plugins: [],
}
