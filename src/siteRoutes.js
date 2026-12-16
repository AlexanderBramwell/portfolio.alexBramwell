// Section paths this site can be opened on.
//
// The page is one document. In-page navigation uses hash anchors (#projects,
// #about, …). GitHub Pages will still 404 a path like /work unless that path
// exists as a file, and a fresh load of /#projects will not scroll because the
// section is rendered by React after the browser has already looked for it.
//
// `work` is the nav label for the projects section, so both slugs open it.
// Asset directories are listed so a missing file under them is not treated
// as a section.

export const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "projects",
  "design-system",
  "thinking",
  "experience",
  "contact",
];

export const PATH_ALIASES = {
  home: "home",
  about: "about",
  skills: "skills",
  projects: "projects",
  work: "projects",
  "design-system": "design-system",
  thinking: "thinking",
  experience: "experience",
  contact: "contact",
};

export const PRERENDER_PATHS = Object.keys(PATH_ALIASES);

const RESERVED_PREFIX = /^(assets|fonts|case-study|storybook)(\/|$)/;

export function sectionIdFromLocation(loc, base) {
  const hash = decodeURIComponent((loc.hash || "").replace(/^#/, ""));
  if (hash) return SECTION_IDS.includes(hash) ? hash : null;

  let path = loc.pathname || "/";
  const basePath = base || "/";
  if (basePath !== "/" && path.startsWith(basePath)) {
    path = path.slice(basePath.length);
  } else if (path.startsWith("/")) {
    path = path.slice(1);
  }

  path = path.replace(/\/+$/, "");
  if (!path || path === "index.html") return null;
  if (RESERVED_PREFIX.test(path)) return null;

  const slug = decodeURIComponent(path.split("/")[0]).toLowerCase();
  return PATH_ALIASES[slug] || null;
}
