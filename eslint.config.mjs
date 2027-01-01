import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // New checks that came with eslint-config-next 16. They flag patterns that work today,
      // so they are warnings until that code is next worked on.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);

export default eslintConfig;
