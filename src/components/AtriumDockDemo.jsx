import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import "./AtriumDockDemo.scss";

// Rebuilt from the shipped Atrium dock timings. Names and icons are generic.

const VISIBLE = 4;
const SPRING = "cubic-bezier(0.34, 1.4, 0.64, 1)";
const SMOOTH = "cubic-bezier(0.45, 0, 0.55, 1)";

const ICONS = {
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6.5h18v11H3z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 7.5 12 13l8-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  keys: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="8" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 12h10M17 12v3M20 12v2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  notes: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 4h9l4 4v12H6z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M14 4v5h5M8.5 13h7M8.5 16.5h5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  bills: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="4" width="14" height="16" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 9h8M8 12.5h8M8 16h5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  tasks: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 7h12M6 12h12M6 17h8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 7.2 5.1 8.3 7 6.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

const SEED = [
  { id: "mail", label: "Mail", tint: "#1BB3AF", ink: "#ffffff" },
  { id: "keys", label: "Keys", tint: "#293B5B", ink: "#ffffff" },
  { id: "notes", label: "Notes", tint: "#1C9BD8", ink: "#ffffff" },
];

const EXTRAS = [
  { id: "bills", label: "Bills", tint: "#89DA78", ink: "#293B5B" },
  { id: "tasks", label: "Tasks", tint: "#CC0A73", ink: "#ffffff" },
];

const CURVES = [
  { name: "Spring", easing: "cubic-bezier(0.34, 1.4, 0.64, 1)", note: "Joins and menus" },
  { name: "Settle", easing: "cubic-bezier(0.2, 0.8, 0.3, 1)", note: "Bubbles" },
  { name: "Exit", easing: "cubic-bezier(0.5, 0, 0.75, 0)", note: "Leaves" },
  { name: "Smooth", easing: "cubic-bezier(0.45, 0, 0.55, 1)", note: "Landings" },
  { name: "Hover", easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", note: "Icons" },
];

const TOKENS = [
  "shift-in", "shift-out", "spring-in", "fall-away", "land",
  "expand-x", "collapse-x", "fold-open", "fold-shut",
  "reveal-in", "fade-in", "fade-out", "pulse-ring",
];

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(t);
      reject(new DOMException("aborted", "AbortError"));
    });
  });
}

function Honeycomb() {
  const cells = [
    { x: 14, y: 4, fill: "#f4f4f4" },
    { x: 24, y: 10, fill: "#c5c8ce" },
    { x: 4, y: 10, fill: "#1C9BD8" },
    { x: 14, y: 16, fill: "#CC0A73" },
    { x: 24, y: 22, fill: "#CC0A73" },
    { x: 4, y: 22, fill: "#f4f4f4" },
    { x: 14, y: 28, fill: "#f7f7f7" },
  ];
  return (
    <svg className="dock-logo-mark" viewBox="0 0 36 40" aria-hidden="true">
      {cells.map((c) => (
        <polygon
          key={`${c.x}-${c.y}`}
          points="8,0 16,4.6 16,13.8 8,18.4 0,13.8 0,4.6"
          transform={`translate(${c.x} ${c.y})`}
          fill={c.fill}
          stroke="#293B5B"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

function Curve({ easing }) {
  const match = easing.match(/cubic-bezier\(([^)]+)\)/);
  const [x1, y1, x2, y2] = match[1].split(",").map((n) => parseFloat(n));
  const pts = [];
  for (let i = 0; i <= 20; i += 1) {
    const t = i / 20;
    const u = 1 - t;
    const x = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t;
    const y = 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t;
    pts.push(`${(8 + x * 72).toFixed(1)},${(58 - y * 32).toFixed(1)}`);
  }
  return (
    <svg className="motion-curve" viewBox="0 0 88 64" aria-hidden="true">
      <line x1="8" y1="58" x2="80" y2="58" stroke="currentColor" strokeOpacity="0.25" />
      <polyline points={pts.join(" ")} fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function MotionTokens() {
  return (
    <div className="motion-tokens">
      <div className="motion-tokens-count">
        <span>33</span>
        <em>one-off animations</em>
        <span className="motion-tokens-arrow">&rarr;</span>
        <span>13</span>
        <em>shared ones</em>
      </div>
      <div className="motion-curves">
        {CURVES.map((curve) => (
          <div key={curve.name} className="motion-curve-card">
            <Curve easing={curve.easing} />
            <span className="motion-curve-name">{curve.name}</span>
            <span className="motion-curve-note">{curve.note}</span>
          </div>
        ))}
      </div>
      <ul className="motion-token-list">
        {TOKENS.map((token) => (
          <li key={token}>{token}</li>
        ))}
      </ul>
    </div>
  );
}

export default function AtriumDockDemo() {
  const { isReduced } = useTheme();
  const stageRef = useRef(null);
  const dockRef = useRef(null);
  const glassRef = useRef(null);
  const winRef = useRef(null);
  const backdropRef = useRef(null);
  const iconRefs = useRef({});
  const scriptRef = useRef(null);
  const pausedRef = useRef(false);
  const apiRef = useRef({});

  const [apps, setApps] = useState(SEED);
  const [running, setRunning] = useState(["keys"]);
  const [openId, setOpenId] = useState(null);
  const [hidden, setHidden] = useState(false);
  const [dockClass, setDockClass] = useState("");
  const [tabClass, setTabClass] = useState("");
  const [hopId, setHopId] = useState(null);
  const [joining, setJoining] = useState(null);
  const [leaving, setLeaving] = useState(null);
  const [overflowOpen, setOverflowOpen] = useState(false);
  const [hoverId, setHoverId] = useState(null);
  const [live, setLive] = useState("Dock at rest");

  const visible = apps.slice(0, VISIBLE);
  const overflow = apps.slice(VISIBLE);
  const openApp = apps.find((app) => app.id === openId) || null;

  const pulse = useCallback(() => {
    const glass = glassRef.current;
    const dock = dockRef.current;
    if (!glass || !dock || isReduced) return;
    const width = dock.offsetWidth || 240;
    glass.style.setProperty("--pulse-x", String(1 + 6 / width));
    glass.style.setProperty("--pulse-xin", String(1 - 2 / width));
    glass.classList.remove("is-pulsing");
    void glass.offsetWidth;
    glass.classList.add("is-pulsing");
  }, [isReduced]);

  const hop = useCallback((id) => {
    if (isReduced) return;
    setHopId(id);
    window.setTimeout(() => setHopId((current) => (current === id ? null : current)), 920);
  }, [isReduced]);

  const fly = useCallback((id, kind) => {
    const win = winRef.current;
    const icon = iconRefs.current[id] || iconRefs.current.overflow;
    const stage = stageRef.current;
    if (!win || !icon || !stage) return;
    const s = stage.getBoundingClientRect();
    const i = icon.getBoundingClientRect();
    const w = win.getBoundingClientRect();
    const dx = i.left - w.left;
    const dy = i.top - w.top;
    const sx = Math.max(0.08, i.width / w.width);
    const sy = Math.max(0.08, i.height / w.height);
    const from = {
      transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
      borderRadius: "8px",
      opacity: 0,
    };
    const mid = { opacity: 1 };
    const to = { transform: "translate(0, 0) scale(1, 1)", borderRadius: "4px", opacity: 1 };
    const opening = kind === "open";
    const anim = win.animate(opening ? [from, { ...mid, offset: 0.35 }, to] : [to, { ...mid, offset: 0.65 }, from], {
      duration: isReduced ? 150 : opening ? 420 : 460,
      easing: opening ? "cubic-bezier(0.16, 1, 0.3, 1)" : "cubic-bezier(0.5, 0, 0.2, 1)",
      fill: "forwards",
    });
    if (backdropRef.current) {
      backdropRef.current.animate(
        opening ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }],
        { duration: isReduced ? 150 : opening ? 420 : 320, fill: "forwards" }
      );
    }
    if (!isReduced && !opening) window.setTimeout(pulse, 253);
    anim.onfinish = () => {
      if (!opening) setOpenId(null);
    };
  }, [isReduced, pulse]);

  const openAppFromDock = useCallback((id) => {
    setHidden(false);
    setDockClass("");
    setOverflowOpen(false);
    setRunning((list) => (list.includes(id) ? list : [...list, id]));
    setOpenId(id);
    setLive(`${apps.find((app) => app.id === id)?.label || "App"} opening`);
    hop(id);
    pulse();
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => fly(id, "open")));
  }, [apps, fly, hop, pulse]);

  const minimise = useCallback(() => {
    if (!openId) return;
    setLive("Minimising into the dock");
    if (hidden) {
      setHidden(false);
      setDockClass("is-springing");
    }
    window.requestAnimationFrame(() => fly(openId, "min"));
  }, [fly, hidden, openId]);

  const closeApp = useCallback(() => {
    if (!openId) return;
    const id = openId;
    setRunning((list) => list.filter((item) => item !== id));
    if (winRef.current && !isReduced) {
      winRef.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" });
      window.setTimeout(() => setOpenId(null), 180);
    } else {
      setOpenId(null);
    }
    setLive("App closed");
  }, [isReduced, openId]);

  const addApp = useCallback((app) => {
    setJoining(app.id);
    setApps((list) => (list.some((item) => item.id === app.id) ? list : [...list, app]));
    window.setTimeout(() => setJoining(null), 460);
  }, []);

  const hideDock = useCallback(() => {
    if (hidden || isReduced) {
      setHidden(true);
      setDockClass("");
      setTabClass("");
      setOverflowOpen(false);
      setLive("Dock hidden");
      return;
    }
    setOverflowOpen(false);
    setDockClass("is-falling");
    setLive("Dock falling away");
    window.setTimeout(() => setTabClass("is-landing"), 340);
    window.setTimeout(() => {
      setHidden(true);
      setDockClass("");
      setTabClass("");
    }, 900);
  }, [hidden, isReduced]);

  const showDock = useCallback(() => {
    setTabClass("");
    setHidden(false);
    setDockClass(isReduced ? "" : "is-springing");
    setLive("Dock back");
    if (!isReduced) window.setTimeout(() => setDockClass(""), 560);
  }, [isReduced]);

  useEffect(() => {
    const dock = dockRef.current;
    const stage = stageRef.current;
    if (!dock || !stage || hidden) return undefined;
    const fit = () => {
      dock.style.transform = "translateX(-50%)";
      const available = stage.clientWidth - 16;
      const needed = dock.offsetWidth;
      if (needed > available) {
        dock.style.transform = `translateX(-50%) scale(${available / needed})`;
      }
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [apps, hidden, dockClass]);

  apiRef.current = { openAppFromDock, minimise, addApp, hideDock, showDock };

  useEffect(() => {
    if (isReduced) return undefined;
    const script = new AbortController();
    scriptRef.current = script;
    const { signal } = script;

    async function hold(ms) {
      let left = ms;
      while (left > 0) {
        if (signal.aborted) throw new DOMException("aborted", "AbortError");
        if (pausedRef.current) {
          await wait(80, signal);
          continue;
        }
        const step = Math.min(80, left);
        await wait(step, signal);
        left -= step;
      }
    }

    async function loop() {
      const api = () => apiRef.current;
      while (!signal.aborted) {
        if (pausedRef.current) {
          await wait(200, signal);
          continue;
        }
        setApps(SEED);
        setRunning(["keys"]);
        setOpenId(null);
        setHidden(false);
        setOverflowOpen(false);
        setHoverId(null);
        setLive("Dock at rest");
        await hold(900);
        setHoverId("keys");
        setLive("Hovering Keys");
        await hold(800);
        setHoverId(null);
        api().openAppFromDock("keys");
        await hold(1500);
        api().minimise();
        await hold(1100);
        api().addApp(EXTRAS[0]);
        setLive("Bills joins the dock");
        await hold(800);
        api().addApp(EXTRAS[1]);
        setLive("Tasks goes behind +N");
        await hold(900);
        setOverflowOpen(true);
        setLive("Overflow open");
        await hold(1100);
        setOverflowOpen(false);
        await hold(500);
        api().hideDock();
        await hold(1700);
        api().showDock();
        await hold(1300);
      }
    }

    loop().catch(() => {});
    return () => script.abort();
    // The script calls the latest handlers via closure on each mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReduced]);

  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  return (
    <section className={`dock-demo${isReduced ? " is-reduced" : ""}`}>
      <div
        className="dock-stage"
        ref={stageRef}
        onPointerEnter={pause}
        onPointerLeave={() => { setHoverId(null); resume(); }}
      >
        <div className="dock-page" aria-hidden="true">
          <span>Properties</span>
          <div /><div />
        </div>

        {openApp && (
          <>
            <div className="dock-backdrop" ref={backdropRef} onClick={minimise} />
            <div className="dock-window" ref={winRef} role="dialog" aria-label={openApp.label}>
              <header>
                <strong>{openApp.label}</strong>
                <div>
                  <button type="button" onClick={minimise} aria-label="Minimise">–</button>
                  <button type="button" onClick={closeApp} aria-label="Close app">×</button>
                </div>
              </header>
              <div className="dock-window-body">
                <i /><i /><i />
              </div>
            </div>
          </>
        )}

        {!hidden && (
          <div className="dock-anchor" ref={dockRef}>
          <div className={`atrium-dock ${dockClass}`}>
            <div className="dock-glass" ref={glassRef} />
            <div className="dock-row">
              {visible.map((app) => (
                <div
                  key={app.id}
                  className={`dock-slot${joining === app.id ? " is-joining" : ""}${leaving === app.id ? " is-leaving" : ""}`}
                >
                  <button
                    type="button"
                    className={`dock-icon${hopId === app.id ? " is-hopping" : ""}${hoverId === app.id ? " is-hot" : ""}`}
                    style={{ background: app.tint, color: app.ink }}
                    ref={(node) => { iconRefs.current[app.id] = node; }}
                    aria-label={app.label}
                    onPointerEnter={() => setHoverId(app.id)}
                    onPointerLeave={() => setHoverId(null)}
                    onClick={() => openAppFromDock(app.id)}
                  >
                    {ICONS[app.id]}
                    {running.includes(app.id) && <span className="dock-running" />}
                    {running.includes(app.id) && (
                      <span
                        className="dock-close"
                        role="presentation"
                        onClick={(event) => {
                          event.stopPropagation();
                          setLeaving(app.id);
                          window.setTimeout(() => {
                            setApps((list) => list.filter((item) => item.id !== app.id));
                            setRunning((list) => list.filter((item) => item !== app.id));
                            setLeaving(null);
                            if (openId === app.id) setOpenId(null);
                          }, isReduced ? 0 : 560);
                        }}
                      >×</span>
                    )}
                    <span className="dock-tip">{app.label}</span>
                  </button>
                </div>
              ))}
              {overflow.length > 0 && (
                <button
                  type="button"
                  className={`dock-more${overflowOpen ? " is-open" : ""}`}
                  ref={(node) => { iconRefs.current.overflow = node; }}
                  aria-expanded={overflowOpen}
                  aria-label={`${overflow.length} more apps`}
                  onClick={() => setOverflowOpen((open) => !open)}
                >
                  <span className="dock-more-squares" aria-hidden="true">
                    <i /><i /><i /><i />
                  </span>
                  <span className="dock-more-count">+{overflow.length}</span>
                  {!overflowOpen && <span className="dock-edge dock-edge-more" />}
                  {overflowOpen && (
                    <span className="dock-bubble" role="menu">
                      {overflow.map((app) => (
                        <button key={app.id} type="button" onClick={() => openAppFromDock(app.id)}>
                          <span style={{ background: app.tint, color: app.ink }}>{ICONS[app.id]}</span>
                          {app.label}
                        </button>
                      ))}
                    </span>
                  )}
                </button>
              )}
              <span className="dock-divider" />
              <button type="button" className="dock-logo" aria-label="Atrium menu">
                <Honeycomb />
              </button>
              <button type="button" className="dock-control" aria-label="Hide dock" onClick={hideDock}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </button>
            </div>
          </div>
          </div>
        )}

        {hidden && (
          <button type="button" className={`dock-tab ${tabClass}`} onClick={showDock}>
            <span className="dock-edge dock-edge-tab" />
            Atrium Dock
          </button>
        )}
        <p className="dock-live" aria-live="polite">{live}</p>
      </div>
      <p className="cs-showcase-caption">
        The Atrium dock, rebuilt for this page from the real timings: open an app, minimise it into the dock, hide the dock into its tab, and hover the icons.
      </p>
      <MotionTokens />
    </section>
  );
}
