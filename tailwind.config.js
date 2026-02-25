/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    blue: '#003831',
                    accent: '#EFB21E',
                    red: '#ED1E24',
                    white: '#FEFEFE',
                    black: '#000000',
                    dark: '#121212',
                },
                navy: {
                    deep: '#050A14',
                    surface: '#0F1623',
                    light: '#1E2736',
                },
            },
            backgroundImage: {
                'brand-gradient': 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)',
                'hero-gradient': 'linear-gradient(135deg, #FFFFFF 0%, #F1F5F9 100%)',
                'accent-gradient': 'linear-gradient(135deg, #EFB21E 0%, #FFD700 100%)',
            },
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
            },
            borderRadius: {
                DEFAULT: '8px',
                md: '12px',
                lg: '16px',
            },
            letterSpacing: {
                wide: '0.3px',
                wider: '0.5px',
            }
        },
    },
    plugins: [],
}
