import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { PRERENDER_PATHS } from "./src/siteRoutes.js";

const BASE = "/portfolio.alexBramwell/";

// GitHub Pages has no SPA fallback. A direct open of /work (or a refresh of
// it) looks up a real file and otherwise returns the host 404. Publishing a
// copy of index.html for each section path makes those URLs 200. 404.html is
// the same document, so an unlisted path still boots the app instead of the
// generic Pages error. Storybook is a separate build into dist/storybook and
// must not pick this up.
function githubPagesRoutes() {
  let outDir = "dist";

  return {
    name: "github-pages-routes",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      if (path.basename(outDir) === "storybook") return;

      const indexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(indexPath)) return;

      const html = fs.readFileSync(indexPath);
      for (const route of PRERENDER_PATHS) {
        const dir = path.join(outDir, route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }

      const storybookGuard =
        "<script>(function(){var p=location.pathname,b=" +
        JSON.stringify(BASE) +
        ";var prefix=b+\"storybook/\";if(p.indexOf(prefix)===0&&p.length>prefix.length){location.replace(prefix);}})();</script>";
      const notFound = html.toString().replace("<head>", "<head>" + storybookGuard);
      fs.writeFileSync(path.join(outDir, "404.html"), notFound);
    },
  };
}

export default defineConfig({
  plugins: [react(), githubPagesRoutes()],
  base: BASE,
});
