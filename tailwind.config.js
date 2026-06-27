/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    { pattern: /^(bg|text|border|ring|from|to)-(blue|red|emerald|purple|orange|lime|teal|indigo|pink|amber|cyan|rose)-(50|100|400|500|600|700)$/ },
  ],
  theme: { extend: {} },
  plugins: [],
}
