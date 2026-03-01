import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 重点：base = /你的仓库名/（比如你的仓库是 todo-list-app，就填 /todo-list-app/）
  base: '/todo-list-app/' 
});