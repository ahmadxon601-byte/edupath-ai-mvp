const config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    900: '#101326', // Sidebar
                    950: '#0B0D1A', // Main bg
                },
                indigo: {
                    900: '#1A1440', // Highlight
                },
                slate: {
                    400: '#B7BEDA', // Text secondary
                    50: '#FFFFFF', // Text primary
                }
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'navy-gradient': 'linear-gradient(to right, #101326, #0B0D1A)',
            },
        },
    },
    corePlugins: {
        preflight: false,
    },
    plugins: [],
};

module.exports = config;
