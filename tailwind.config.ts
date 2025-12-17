import type { Config } from "tailwindcss";

export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Custom color palette for the heritage map
                primary: {
                    50: '#e6f7fa',
                    100: '#b3e6f0',
                    200: '#80d5e6',
                    300: '#4dc4dc',
                    400: '#26b7d4',
                    500: '#0096b4', // Main brand color
                    600: '#007a95',
                    700: '#005e73',
                    800: '#004252',
                    900: '#002631',
                },
                accent: {
                    50: '#e6ffff',
                    100: '#b3ffff',
                    200: '#80ffff',
                    300: '#4dffff',
                    400: '#26e5ff',
                    500: '#00d4ff', // Accent color
                    600: '#00b3d9',
                    700: '#0091b3',
                    800: '#00708c',
                    900: '#004f66',
                },
                danger: {
                    50: '#ffe6e6',
                    100: '#ffb3b3',
                    200: '#ff8080',
                    300: '#ff4d4d',
                    400: '#ff2626',
                    500: '#ff4444', // Destruction red
                    600: '#d93636',
                    700: '#b32929',
                    800: '#8c1c1c',
                    900: '#660f0f',
                },
                surface: {
                    50: '#2a2a2a',
                    100: '#222222',
                    200: '#1a1a1a',
                    300: '#161616',
                    400: '#121212',
                    500: '#0d0d0d', // Main background
                    600: '#0a0a0a',
                    700: '#070707',
                    800: '#040404',
                    900: '#000000',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-in-right': 'slideInRight 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideInRight: {
                    '0%': { opacity: '0', transform: 'translateX(100%)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
            },
        },
    },
    plugins: [],
} satisfies Config;
