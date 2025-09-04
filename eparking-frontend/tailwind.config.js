/** @type {import('tailwindcss').Config} */
import formsPlugin from '@tailwindcss/forms';
import flowbitePlugin from 'flowbite/plugin';

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}",
        "node_modules/flowbite/**/*.js"
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
            },
        },
    },
    plugins: [formsPlugin, flowbitePlugin], // Single array with both plugins
}
