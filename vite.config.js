import { resolve } from "path";
import { defineConfig } from "vite";
import { notionLiveApiPlugin } from "./vite-notion-live.mjs";

const CLEAN_URLS = [
  ["/proposals/", "/__clean_proposals__"],
  ["/about/", "/__clean_about__"],
];

function keepCleanDirectoryUrls() {
  return {
    name: "keep-clean-directory-urls",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        for (const [from, to] of CLEAN_URLS) html = html.replaceAll(from, to);
        return html;
      },
    },
  };
}

function restoreCleanDirectoryUrls() {
  return {
    name: "restore-clean-directory-urls",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        for (const [from, to] of CLEAN_URLS) html = html.replaceAll(to, from);
        return html;
      },
    },
  };
}

export default defineConfig({
  plugins: [keepCleanDirectoryUrls(), notionLiveApiPlugin(), restoreCleanDirectoryUrls()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        research: resolve(__dirname, "research.html"),
        support: resolve(__dirname, "support.html"),
        proposals: resolve(__dirname, "proposals/index.html"),
        about: resolve(__dirname, "about/index.html"),
        proposalsRedirect: resolve(__dirname, "proposals.html"),
        aboutRedirect: resolve(__dirname, "about.html"),
      },
    },
  },
});