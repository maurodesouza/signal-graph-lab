import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import babel, { defineRolldownBabelPreset } from '@rolldown/plugin-babel'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const decoratorPreset = defineRolldownBabelPreset({
  preset: () => ({
    plugins: [
      ['@babel/plugin-proposal-decorators', { version: '2023-05' }],
    ],
  }),
  rolldown: {
    filter: {
      code: '@',
    },
  },
})

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart(),
    babel({
      presets: [decoratorPreset],
    }),
    react(),
  ],
})

export default config
