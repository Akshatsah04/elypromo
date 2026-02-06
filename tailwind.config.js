/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#050505",
                primary: "#F59E0B", // Gold
                secondary: "#06B6D4", // Cyan
            },
            fontFamily: {
                sans: ['Orbitron', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
