// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const prettier = require("eslint-plugin-prettier/recommended"); // add

module.exports = defineConfig([
  expoConfig,
  prettier, // add
  {
    ignores: ["dist/*"],
  },
]);
