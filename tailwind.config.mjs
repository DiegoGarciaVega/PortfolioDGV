/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,ts}'],
  darkMode: 'class',
  theme: {
    // Major third on a 17 px base.
    fontSize: {
      sm: ['0.85rem', '1.5'],
      base: ['1.0625rem', '1.6'],
      lg: ['1.328rem', '1.4'],
      xl: ['1.6625rem', '1.25'],
      '2xl': ['2.075rem', '1.2'],
      '3xl': ['2.594rem', '1.1'],
      '4xl': ['clamp(2.4rem, 5vw, 3.6rem)', '1.05'],
      '5xl': ['clamp(2.9rem, 7.4vw, 5.6rem)', '0.98'],
    },
    extend: {
      screens: { nav: '1024px' },
      fontFamily: { sans: ['"Onest Variable"', 'system-ui', 'sans-serif'] },
      colors: Object.fromEntries(
        ['bg', 'surface', 'raised', 'ink', 'ink-2', 'rule', 'accent', 'bright'].map((name) => [name, `var(--${name})`]),
      ),
      maxWidth: { text: '72ch', site: '1180px' },
    },
  },
  plugins: [],
};
