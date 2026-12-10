/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { blogContent } from './plugins/blog-content';

export default defineConfig({
    plugins: [blogContent(), react()],
    test: {
        include: ['plugins/**/*.test.ts', 'src/**/*.test.ts'],
    },
});
