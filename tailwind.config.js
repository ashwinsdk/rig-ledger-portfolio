/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#EBF0F9',
                    100: '#D7E1F3',
                    200: '#B0C4E7',
                    300: '#88A6DB',
                    400: '#618DCE',
                    500: '#315D9A',
                    600: '#2A4F84',
                    700: '#252B49',
                    800: '#1A1F35',
                    900: '#0F1320',
                },
                diesel: '#F59E0B',
                pvc: '#3B82F6',
                bit: '#10B981',
                hammer: '#8B4513',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['Source Code Pro', 'monospace'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'slide-up': 'slideUp 0.5s ease-out',
                'fade-in': 'fadeIn 0.6s ease-out',
                'counter': 'counter 2s ease-out forwards',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(37, 43, 73, 0.15)',
                'glass-lg': '0 25px 50px -12px rgba(37, 43, 73, 0.25)',
                'card': '0 4px 20px rgba(37, 43, 73, 0.08)',
                'card-hover': '0 12px 40px rgba(37, 43, 73, 0.15)',
            },
            backgroundImage: {
                'gradient-brand': 'linear-gradient(90deg, #252B49, #315D9A, #618DCE)',
                'gradient-brand-vertical': 'linear-gradient(180deg, #252B49, #315D9A, #618DCE)',
            },
        },
    },
    plugins: [],
}
