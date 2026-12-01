import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    cache: {
      remote: {
        url: "https://vp-rc-opus-cache.wan9chi.workers.dev/projects/vp-rc-opus-demo",
      },
    },
    tasks: {
      lint: "vp lint",
      build: "vp build",
      test: "vp test run",
    },
  },
});
