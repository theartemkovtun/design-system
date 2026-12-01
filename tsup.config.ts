import { defineConfig } from "tsup"

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: true,
  external: ["react", "react-dom"],
  // Components use hooks and Radix; mark the bundle as client code for RSC consumers.
  banner: { js: '"use client";' },
})
