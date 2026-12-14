import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { navy: '#0F172A', primary: '#2563EB', violetBrand: '#7C3AED', cyanBrand: '#06B6D4', offwhite: '#F8FAFC' } } }, plugins: [] } satisfies Config;
