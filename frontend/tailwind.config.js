// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//      "./src/**/*.{js,ts,jsx,tsx}"
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }




/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
     "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F85A0A',
          'orange-dark': '#D94A00',
          navy: '#0A3280',
          'navy-dark': '#072260',
          light: '#FFE9DD',
        },
      },
    },
  },
  plugins: [],
}