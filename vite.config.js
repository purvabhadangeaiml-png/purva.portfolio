import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function copyStaticRouteEntries() {
  const staticRoutes = [
    'contact',
    'skills',
    'skills/experience',
    'skills/tech-stack',
    'skills/hackathons',
    'skills/achievements',
  ];
  return {
    name: 'devflex-static-routes',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;
      const html = fs.readFileSync(indexHtmlPath, 'utf-8');
      for (const route of staticRoutes) {
        const targetDir = path.join(distDir, route);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyStaticRouteEntries()],
  server: {
    port: 3000,
    host: true
  }
});
