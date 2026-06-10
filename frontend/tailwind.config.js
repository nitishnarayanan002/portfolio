/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    theme: {
        extend: {
            fontFamily: {
                display: ['"Cabinet Grotesk"', '"Satoshi"', "sans-serif"],
                body: ['"Satoshi"', "sans-serif"],
                mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
            },
            colors: {
                ink: {
                    950: "#09090B",
                    900: "#18181B",
                    800: "#27272A",
                    700: "#3F3F46",
                    600: "#52525B",
                    500: "#71717A",
                    400: "#A1A1AA",
                    300: "#D4D4D8",
                    100: "#FAFAFA",
                },
                amber: {
                    DEFAULT: "#F59E0B",
                    hover: "#D97706",
                    soft: "rgba(245, 158, 11, 0.1)",
                },
            },
            letterSpacing: {
                tightest: "-0.05em",
            },
            keyframes: {
                "fade-up": {
                    "0%": { opacity: 0, transform: "translateY(20px)" },
                    "100%": { opacity: 1, transform: "translateY(0)" },
                },
                blink: {
                    "0%, 100%": { opacity: 1 },
                    "50%": { opacity: 0 },
                },
            },
            animation: {
                "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
                blink: "blink 1s steps(2) infinite",
            },
        },
    },
    plugins: [],
};
