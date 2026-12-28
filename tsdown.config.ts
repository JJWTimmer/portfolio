import { defineConfig } from "tsdown"

export default defineConfig({
  entry: ["components/index.ts"],
  // One ES module, so the icon library tree-shakes. Named .js because design-sync
  // resolves default imports from Next wrongly in an .mjs entry.
  format: ["esm"],
  outExtensions: () => ({ js: ".js", dts: ".d.ts" }),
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
