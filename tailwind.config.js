/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#25D366',
        secondary: '#075E54',
        tertiary: '#128C7E',
        background: '#ECE5DD',
        dark: '#0A0A0A',
        lightGray: '#F0F2F5',
        messageReceived: '#FFFFFF',
        messageSent: '#DCF8C6',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
