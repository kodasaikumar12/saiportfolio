/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#8B5CF6", // Violet 500
                    light: "#A78BFA", // Violet 400
                    dark: "#7C3AED",  // Violet 600
                },
                secondary: {
                    DEFAULT: "#D946EF", // Fuchsia 500
                    light: "#E879F9", // Fuchsia 400
                    dark: "#C026D3",  // Fuchsia 600
                },
                accent: {
                    DEFAULT: "#3B82F6", // Blue 500
                    light: "#60A5FA", // Blue 400
                    dark: "#2563EB",  // Blue 600
                },
                slate: {
                    950: "#020617",
                    900: "#0f172a",
                    800: "#1e293b",
                }
            },
            fontFamily: {
                sans: ["var(--font-inter)"],
                heading: ["var(--font-space-grotesk)"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
                "neon-glow": "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
                "soft-gradient": "linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(217, 70, 239, 0.05) 100%)",
            },
            animation: {
                "spin-slow": "spin 25s linear infinite",
                "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                "float": "float 8s ease-in-out infinite",
                "shimmer": "shimmer 3s linear infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-15px)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
            },
        },
    },
    plugins: [],
};
