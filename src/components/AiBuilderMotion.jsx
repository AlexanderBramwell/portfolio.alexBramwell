import { useEffect, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { ATRIUM_EASE, ATRIUM_TIME } from "../data/atriumMotion";
import "./AiBuilderMotion.scss";

const BASE = import.meta.env.BASE_URL;

const HEXES = [
  "Open flower, magenta centre",
  "Linked hexagon cluster",
  "Isometric cube",
  "Triangle of hexagons",
  "Three cells, one filled",
  "Seven-cell cluster",
  "Large centre hexagon",
  "Wide field, small centre",
  "Solid flower",
  "Coloured apps around a centre",
  "Overlapping planes",
  "Mark inside a ring of hexagons",
];

const PLUGS = [
  { src: "01.png", label: "Isometric blocks" },
  { src: "02.png", label: "Magenta plug" },
  { src: "03.png", label: "Cyan plug" },
  { src: "04.png", label: "Plug and socket" },
];

export function HexRipple() {
  const { isReduced } = useTheme();
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || isReduced) return undefined;
    const tiles = [...grid.querySelectorAll(".hex-tile")];
    const place = () => {
      const rects = tiles.map((tile) => tile.getBoundingClientRect());
      const cx = rects.reduce((sum, r) => sum + r.left + r.width / 2, 0) / rects.length;
      const cy = rects.reduce((sum, r) => sum + r.top + r.height / 2, 0) / rects.length;
      const dists = rects.map((r) => Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy));
      const max = Math.max(...dists, 1);
      tiles.forEach((tile, i) => {
        const steps = Math.round((dists[i] / max) * 6);
        tile.style.animationDelay = `${steps * ATRIUM_TIME.stagger}ms`;
      });
    };
    place();
    const root = grid.closest(".cs-scroll-container");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        place();
        grid.classList.add("is-shown");
        observer.disconnect();
      }
    }, { root, threshold: 0.35 });
    observer.observe(grid);
    return () => observer.disconnect();
  }, [isReduced]);

  return (
    <div
      className={`hex-ripple${isReduced ? " is-reduced" : ""}`}
      ref={gridRef}
      style={{
        "--ease-spring": ATRIUM_EASE.spring,
        "--ease-hover": ATRIUM_EASE.hover,
        "--t-in": `${ATRIUM_TIME.entrance}ms`,
        "--t-hover": `${ATRIUM_TIME.hover}ms`,
      }}
    >
      {HEXES.map((label, i) => (
        <button
          key={label}
          type="button"
          className="hex-tile"
          aria-label={label}
          onAnimationEnd={(event) => {
            if (event.animationName === "hex-ripple") event.currentTarget.classList.add("is-settled");
          }}
        >
          <img src={`${BASE}case-study/hex/${String(i + 1).padStart(2, "0")}.png`} alt="" />
        </button>
      ))}
    </div>
  );
}

export function PlugMorph() {
  const { isReduced } = useTheme();
  const [index, setIndex] = useState(0);
  const rootRef = useRef(null);
  const seen = useRef(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;
    const root = node.closest(".cs-scroll-container");
    const observer = new IntersectionObserver(([entry]) => {
      seen.current = entry.isIntersecting;
    }, { root, threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isReduced) return undefined;
    const id = window.setInterval(() => {
      if (!seen.current || pausedRef.current) return;
      setIndex((current) => (current + 1) % PLUGS.length);
    }, 1680);
    return () => window.clearInterval(id);
  }, [isReduced]);

  return (
    <div
      className={`plug-morph${isReduced ? " is-reduced" : ""}`}
      ref={rootRef}
      style={{
        "--ease-spring": ATRIUM_EASE.spring,
        "--ease-exit": ATRIUM_EASE.exit,
        "--t-in": `${ATRIUM_TIME.entrance}ms`,
        "--t-out": `${ATRIUM_TIME.exit}ms`,
      }}
      onPointerEnter={() => { pausedRef.current = true; }}
      onPointerLeave={() => { pausedRef.current = false; }}
      onPointerDown={() => { pausedRef.current = true; }}
      onPointerUp={() => { pausedRef.current = false; }}
    >
      <div className="plug-stage">
        {PLUGS.map((plug, i) => (
          <img
            key={plug.src}
            className={i === index ? "is-on" : ""}
            src={`${BASE}case-study/plugs/${plug.src}`}
            alt={i === index ? plug.label : ""}
          />
        ))}
      </div>
      <p className="plug-label">{PLUGS[index].label}</p>
      <div className="plug-dots" role="tablist" aria-label="Connector sketches">
        {PLUGS.map((plug, i) => (
          <button
            key={plug.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={plug.label}
            className={i === index ? "is-on" : ""}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
