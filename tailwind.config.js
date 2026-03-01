/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#F9FAFB", // Soft off-white
                surface: "#FFFFFF",
                primary: "#111827", // Almost black for text
                secondary: "#6B7280", // Gray for secondary text
                accent: "#8B5CF6", // Soft gentle purple/lavender accent
                accentLight: "#DDD6FE",
                success: "#10B981", // For whatsapp
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
