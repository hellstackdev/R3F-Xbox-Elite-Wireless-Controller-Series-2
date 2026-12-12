import react from "@vitejs/plugin-react";
import path from "path";
import glsl from "vite-plugin-glsl";
import { defineConfig, lazyPlugins } from "vite-plus";

/**
 * optional: import package.json to get the name of the package
 * to set the base path to the package name
 * this is useful for deploying to github pages
 *
 * import pkg from "./package.json";
 * base: `/${pkg.name}/`,
 */

// https://vite.dev/config/
export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  plugins: lazyPlugins(() => [
    react(),
    glsl({
      include: ["**/*.glsl", "**/*.wgsl", "**/*.vert", "**/*.frag"],
      defaultExtension: "glsl",
      watch: true,
    }),
  ]),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
