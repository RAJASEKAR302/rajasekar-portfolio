import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths work both locally and when published under a GitHub
// repository path (https://USERNAME.github.io/REPOSITORY/).
export default defineConfig({ base: './', plugins: [react()] });
