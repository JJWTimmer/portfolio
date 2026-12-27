import { defineConfig } from "tsdown"

export default defineConfig({
  entry: ["components/index.ts"],
  format: ["esm", "cjs"],
  dts: {
    compilerOptions: {
      incremental: false,
    },
  },
  outDir: "dist",
  deps: {
    neverBundle: ["react", "react-dom", "next"],
  },
  clean: false,
  target: false,
})
