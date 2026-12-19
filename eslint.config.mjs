// Settings for "npm run lint", which checks the code for common mistakes.
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  // Skip files that the tools create for themselves.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
