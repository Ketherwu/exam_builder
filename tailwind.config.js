/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // 移除暗色模式支持，只保留日间模式（Light Mode）
  // 在 Tailwind CSS v3 中，通过设置为 'class' 并永远不添加 '.dark' 类来实现禁用媒体查询（跟随系统）的暗色模式。
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 公司品牌色（如 blue-600 为主色调）
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb', // 主色调
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
          DEFAULT: '#2563eb', 
        },
        // 背景色配置（gray-50 为背景色）
        background: {
          DEFAULT: '#f9fafb', // 这里对应 gray-50
        }
      },
    },
  },
  plugins: [],
}
