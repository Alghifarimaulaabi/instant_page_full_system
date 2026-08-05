import { defineConfig } from "vite";

export default defineConfig({
  build: {
    emptyOutDir: false,
    outDir: ".",
    rollupOptions: {
      input: {
        "puck-editor": "src/puck-editor/main.jsx",
      },
      output: {
        entryFileNames: "js/generated/[name].js",
        chunkFileNames: "js/generated/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith(".css")) {
            return "css/[name][extname]";
          }

          return "assets/generated/[name][extname]";
        },
      },
    },
  },
});
