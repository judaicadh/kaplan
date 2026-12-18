// astro.config.mjs
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import icon from "astro-icon";
import { rehypeHeadingIds } from "@astrojs/markdown-remark";
import partytown from "@astrojs/partytown";
import { unified } from '@astrojs/markdown-remark';

import markdoc from "@astrojs/markdoc";

export default defineConfig({
  // Canonical host must match the CNAME (www) so the sitemap, canonical tags,
  // and JSON-LD @ids all agree — see src/utils/site.ts.
  site: "https://www.kaplancollection.org",
  base: "/",

  // If you want SSR on Netlify (Functions/Edge):
  output: "server",
  adapter: netlify(),

  // If you only want a static site instead, use:
  // output: "static",
  // (and remove `adapter`)

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      // @samvera/clover-iiif ships ESM with extensionless directory imports
      // (e.g. `import Image from "./image"`) that esbuild's dependency
      // pre-bundler can't resolve. Excluding it lets Vite's own resolver
      // handle those imports at request time.
      exclude: ["@samvera/clover-iiif"],
    },
  },

  markdown: {
    processor: unified(),
    rehypePlugins: [rehypeHeadingIds],
    // Or the simpler built-in option:
    // headingIds: true,
  },

  integrations: [
    react({ experimentalReactChildren: true }),
    icon({ include: { mdi: ["magnify", "account-plus", "account-minus"] } }),
    sitemap({
      filter: (page) => {
        const pathname = page.startsWith("http") ? new URL(page).pathname : page;
        return !/\/(?:favorites|contact|404)(?:\/|\.|$)/.test(pathname);
      },
    }),
    // ❌ Do NOT put netlify() here
    partytown(),

  ],
});
