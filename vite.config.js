import { defineConfig } from "vite";

// The production entry can also open from disk for offline café previews.
export default defineConfig({
  base: "./",
  build: { modulePreload: false },
  plugins: [
    {
      name: "offline-entry",
      enforce: "post",
      generateBundle(_, bundle) {
        const entry = bundle["index.html"];
        const script = Object.values(bundle).find(
          (file) => file.type === "chunk" && file.isEntry,
        );
        if (!entry || !script) return;
        entry.source = entry.source
          .replace(/ crossorigin/g, "")
          .replace(
            /<script type="module"[^>]*src="[^"]*"[^>]*><\/script>/,
            () => '<script defer src="./' + script.fileName + '"></script>',
          );
      },
    },
  ],
});
