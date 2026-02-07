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
                },
                navy: {
                    deep: '#050A14',
                    surface: '#0F1623',
                    light: '#1E2736',
                },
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
