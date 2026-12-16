// useSectionDeepLink.js - Land on the right section for a shared or refreshed URL
//
// GitHub Pages serves a static file per path. The nav uses hash anchors, and
// those hashes are not in the HTML until React renders, so the browser's
// built-in hash scroll gives up and a refresh stays at the top of the page.
// Path URLs such as /work are the same document, published as extra copies of
// index.html (see vite.config.js). This hook runs after the sections exist
// and scrolls to whichever section the hash or the path names.
//
// scroll-behavior is forced to auto for that jump. The stylesheet uses smooth
// scrolling for in-page clicks, and a smooth jump of several thousand pixels
// on refresh looks like the page is broken.

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sectionIdFromLocation } from "../siteRoutes";

gsap.registerPlugin(ScrollTrigger);

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, top);
  root.style.scrollBehavior = previous;
  ScrollTrigger.update();
}

export function useSectionDeepLink() {
  useEffect(() => {
    const id = sectionIdFromLocation(window.location, import.meta.env.BASE_URL);
    if (!id) return undefined;

    // Once React has painted, in-page hash clicks scroll on their own.
    // This only covers the first load, when the target was not in the HTML
    // the browser searched, or the address is a path such as /work.
    scrollToSection(id);
    const frame = requestAnimationFrame(() => scrollToSection(id));
    return () => cancelAnimationFrame(frame);
  }, []);
}
