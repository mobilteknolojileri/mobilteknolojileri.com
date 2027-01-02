import fs from "node:fs";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Built, but kept out of the sitemap (the CV for now, the study pages for good)
const UNLISTED_PATHS = new Set(["/cv", "/calisma/plan", "/calisma/olasilik"]);

// Sitemap lastmod only where the content carries a real date (updated, else date);
// a list page takes its newest entry's date
function contentDates(dir, route) {
  const dates = new Map();
  for (const file of fs.readdirSync(new URL(dir, import.meta.url))) {
    if (!/\.mdx?$/.test(file)) continue;
    const source = fs.readFileSync(new URL(dir + file, import.meta.url), "utf8");
    const frontmatter = source.split(/^---\s*$/m)[1] ?? "";
    if (/^draft:\s*true/m.test(frontmatter)) continue;
    const date =
      frontmatter.match(/^updated:\s*(\d{4}-\d{2}-\d{2})/m)?.[1] ??
      frontmatter.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m)?.[1];
    if (date) dates.set(`${route}/${file.replace(/\.mdx?$/, "")}`, date);
  }
  const newest = [...dates.values()].sort().at(-1);
  if (newest) dates.set(route, newest);
  return dates;
}

const LASTMOD = new Map([
  ...contentDates("./src/content/blog/", "/blog"),
  ...contentDates("./src/content/case-studies/", "/vaka-calismalari"),
]);

export default defineConfig({
  site: "https://mobilteknolojileri.com",
  output: "static",
  trailingSlash: "never",
  // The default ("jsx") drops the space between inline elements on separate lines
  compressHTML: true,
  integrations: [
    // MDX for the case studies (figures, diagrams)
    mdx(),
    react(),
    sitemap({
      filter: (page) => !UNLISTED_PATHS.has(new URL(page).pathname),
      serialize(item) {
        const lastmod = LASTMOD.get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light-default",
        dark: "github-dark-default",
      },
      wrap: true,
    },
  },
});
