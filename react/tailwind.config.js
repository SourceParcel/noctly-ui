/** Noctly UI — design tokens (identical to the HTML/CDN version) */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base:   '#0A0B10',
        panel:  '#12141C',
        raised: '#191C27',
        edge:   '#262A38',
        ink:    '#E7E9F0',
        dim:    '#8A90A6',
        violet: '#8B5CF6',
        cyan:   '#22D3EE',
        ok:     '#34D399',
        warn:   '#FBBF24',
        bad:    '#F87171',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans:    ['Inter', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-violet': '0 0 0 3px rgba(139,92,246,0.15), 0 0 20px -4px rgba(139,92,246,0.45)',
        'glow-badge':  '0 0 18px -2px rgba(139,92,246,0.55)',
      },
    },
  },
  plugins: [],
}
