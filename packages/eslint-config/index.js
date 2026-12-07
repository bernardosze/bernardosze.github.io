const eslint = require("@eslint/js");
const eslintConfigPrettier = require("eslint-config-prettier");
const prettierPluginTailwindcss = require("prettier-plugin-tailwindcss");
const tseslint = require("typescript-eslint");

module.exports = tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  eslintConfigPrettier,
  prettierPluginTailwindcss,
  {
    rules: {
      "@typescript-eslint/no-non-null-assertion": "off",
    },
  },
);
