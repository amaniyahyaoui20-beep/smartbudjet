import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import tailwindcss from "eslint-plugin-tailwindcss";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
  },
  pluginReact.configs.flat.recommended,
  ...tailwindcss.configs["flat/recommended"],
  {
    settings: {
      react: {
        version: "detect",
      },
      tailwindcss: {
        config: {}, // Empty config for Tailwind v4 (CSS-based config)
      },
    },
    rules: {
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "tailwindcss/no-custom-classname": "off",
    },
  },
]);
