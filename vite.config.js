import tailwind from '@tailwindcss/vite'
export default {plugins:[tailwind()],build:{modulePreload:false,rollupOptions:{output:{inlineDynamicImports:true}}},server:{proxy:{'/api':'http://127.0.0.1:8000'}}}
