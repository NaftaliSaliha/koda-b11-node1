import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
    rules: {
      "semi": ["error", "never"],
      "no-trailing-spaces": "error",
      "comma-dangle": ["error", "never"],
      "brace-style": ["error", "1tbs"],
      "block-spacing": ["error", "always"],
      "camelcase": "error",
      "default-case": "error",
      "no-dupe-else-if": "error",
      "no-duplicate-case": "error",
      "for-direction": "error"
    }
  },
  {
    files: ["**/*.js"],
    languageOptions: { sourceType: "commonjs" }
  }
]);
