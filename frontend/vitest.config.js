import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))

function frontendPackage(name) {
  return fileURLToPath(import.meta.resolve(name))
}

export default defineConfig({
  root: projectRoot,
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^react$/,
        replacement: frontendPackage('react'),
      },
      {
        find: /^react\/jsx-dev-runtime$/,
        replacement: frontendPackage('react/jsx-dev-runtime'),
      },
      {
        find: /^react\/jsx-runtime$/,
        replacement: frontendPackage('react/jsx-runtime'),
      },
      {
        find: /^react-dom$/,
        replacement: frontendPackage('react-dom'),
      },
      {
        find: /^react-dom\/client$/,
        replacement: frontendPackage('react-dom/client'),
      },
      {
        find: /^react-dom\/test-utils$/,
        replacement: frontendPackage('react-dom/test-utils'),
      },
      {
        find: /^react-router-dom$/,
        replacement: frontendPackage('react-router-dom'),
      },
      {
        find: /^@testing-library\/react$/,
        replacement: frontendPackage('@testing-library/react'),
      },
      {
        find: /^@testing-library\/user-event$/,
        replacement: frontendPackage('@testing-library/user-event'),
      },
      {
        find: /^@testing-library\/jest-dom\/vitest$/,
        replacement: frontendPackage('@testing-library/jest-dom/vitest'),
      },
    ],
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
    include: ['tests/**/*.{test,spec}.{js,jsx}'],
    clearMocks: true,
    restoreMocks: true,
  },
})
