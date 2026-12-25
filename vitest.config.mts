import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['**/*.test.ts'],
    globals: true,
    coverage: {
      thresholds: {
        100: true,
      },
    },
  },
});
