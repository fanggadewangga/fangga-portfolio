import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        'primary': "#272829",
        'blue-primary': '#0298E5',
        'secondary': "#e6b867",
        'gray-secondary': '#625b71',
        'text': "#34353a",
        "gainsboro": {
          "100": "#d9dcdf",
          "200": "#d9d9d9"
        },
        orange: '#FF8660',
        purple: '#9A33FF',
      }
    },
  },
  plugins: [],
};
export default config;
