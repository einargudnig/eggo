import { cloudflare } from "@cloudflare/vite-plugin";
import stylex from "@stylexjs/unplugin/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

type AssetMetadata = { viteMetadata?: { importedAssets?: Set<string> } };

/**
 * StyleX appends its CSS to `global.css` and re-emits it under a new hash, updating each chunk's
 * `importedCss` but not `importedAssets` (where `global.css?url` is recorded). Alchemy copies every
 * `importedAssets` entry out of the server build, so a stale name fails the deploy. Point it at the new file.
 */
const stylexAssetNames = (): Plugin => ({
  name: "eggo:stylex-asset-names",
  generateBundle: {
    order: "post",
    handler(_options, bundle) {
      const files = Object.keys(bundle);
      for (const file of Object.values(bundle)) {
        const assets =
          file.type === "chunk" ? (file as AssetMetadata).viteMetadata?.importedAssets : undefined;
        for (const asset of assets ?? []) {
          if (asset in bundle) continue;
          const stem = /^(.*-)[\w-]{8}\.css$/.exec(asset)?.[1];
          const renamed = stem && files.find((f) => f.startsWith(stem) && f.endsWith(".css"));
          if (!renamed) continue;
          assets?.delete(asset);
          assets?.add(renamed);
        }
      }
    },
  },
});

export default defineConfig({
  plugins: [
    // Alchemy injects its own Cloudflare plugin when it deploys (alchemy.run.ts); this one is for dev and preview.
    process.env.ALCHEMY_CLOUDFLARE_VITE_INJECTED === "1"
      ? null
      : cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart({
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
      // Agent-facing files are generated from the dictionaries and served as static assets.
      pages: ["/llms.txt", "/llms-full.txt", "/index.md", "/en.md", "/sitemap.xml"].map((path) => ({
        path,
        prerender: { enabled: true, crawlLinks: false },
      })),
    }),
    stylex({ useCSSLayers: true, devPersistToDisk: true }),
    stylexAssetNames(),
    viteReact(),
  ],
});
