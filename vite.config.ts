import path from 'path';
import { defineConfig } from 'vite';

// Do NOT inject API keys via `define` or VITE_* env vars: they get embedded
// in the public JS bundle. Users supply their own key at runtime instead.
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  }
});
