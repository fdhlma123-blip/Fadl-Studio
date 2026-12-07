import {defineConfig} from 'vite';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const motionCanvas = require('@motion-canvas/vite-plugin');

export default defineConfig({
  plugins: [
    motionCanvas.default({
      project: './src/project.ts',
    }),
  ],
});
