/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        'bg-2': 'var(--color-bg-2)',
        'bg-3': 'var(--color-bg-3)',
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        'border-2': 'var(--color-border-2)',
        text: 'var(--color-text)',
        'text-2': 'var(--color-text-2)',
        'text-3': 'var(--color-text-3)',
        accent: 'var(--color-accent)',
        'accent-bg': 'var(--color-accent-bg)',
        'accent-text': 'var(--color-accent-text)',
        'accent-soft': 'color-mix(in srgb, var(--color-accent) 14%, transparent)',
      },
      fontFamily: {
        serif: ['Literata Variable', 'Literata', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      maxWidth: {
        measure: 'var(--measure)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography')({
      css: {
        ul: {
          paddingLeft: '1.25em',
          listStylePosition: 'outside',
        },
        ol: {
          paddingLeft: '1.75em',
          listStylePosition: 'outside',
        },
        'ol > li': {
          paddingLeft: '0.375em',
        },
        'ul > li': {
          paddingLeft: '0.375em',
        },
      },
    }),
  ],
  corePlugins: {
    preflight: true,
  },
};
