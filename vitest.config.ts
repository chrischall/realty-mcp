import { defineFleetConfig } from '@chrischall/mcp-utils/test/vitest';

export default defineFleetConfig({
  include: ['packages/*/tests/**/*.test.ts'],
});
