import { useState } from "react";
import "./AtriumDockDemo.scss";

const CATALOG = [
  {
    id: "messages",
    label: "Messages",
    tint: "blue",
    badge: "3",
    note: "3 unread",
    icon: "chat",
  },
  {
    id: "compliance",
    label: "Compliance",
    tint: "green",
    icon: "check",
  },
  {
    id: "maintenance",
    label: "Maintenance",
    tint: "pink",
    icon: "wrench",
  },
  {
    id: "tenants",
    label: "Tenants",
    tint: "lilac",
    icon: "people",
  },
  {
    id: "finance",
    label: "Finance",
    tint: "sand",
    icon: "coin",
  },
  {
    id: "documents",
    label: "Documents",
    tint: "slate",
    icon: "doc",
  },
];

const VISIBLE = 4;

function TileIcon({ name }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "chat") {
    return (
      <svg {...common}>
        <path d="M6.5 16.5 4.8 19.2c-.3.5.3 1.1.8.8L8.6 18.4A8 8 0 1 0 6.5 16.5Z" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg {...common}>
        <rect x="4.5" y="4.5" width="15" height="15" rx="3" />
        <path d="m8.2 12.2 2.4 2.4 5.2-5.4" />
      </svg>
    );
  }
  if (name === "wrench") {
    return (
      <svg {...common}>
        <path d="M14.8 6.2a3.2 3.2 0 0 0-4.3 4.2L5.2 15.7a1.6 1.6 0 0 0 2.2 2.2l5.3-5.3a3.2 3.2 0 0 0 4.2-4.3l-2.2 2.2-2-2 2.1-2.1Z" />
      </svg>
    );
  }
  if (name === "people") {
    return (
      <svg {...common}>
        <circle cx="9" cy="9" r="2.4" />
        <path d="M4.8 17.2c.6-2.2 2.3-3.4 4.2-3.4s3.6 1.2 4.2 3.4" />
        <circle cx="16" cy="9.4" r="2" />
        <path d="M15.2 13.9c1.5.2 2.8 1.1 3.4 2.8" />
      </svg>
    );
  }
  if (name === "coin") {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="7.5" rx="6.2" ry="2.6" />
        <path d="M5.8 7.5v4.2c0 1.4 2.8 2.6 6.2 2.6s6.2-1.2 6.2-2.6V7.5" />
        <path d="M5.8 11.7v4c0 1.4 2.8 2.6 6.2 2.6s6.2-1.2 6.2-2.6v-4" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M8 4.5h6.2L18.5 9v10.2a1.3 1.3 0 0 1-1.3 1.3H8A1.3 1.3 0 0 1 6.7 19.2V5.8A1.3 1.3 0 0 1 8 4.5Z" />
      <path d="M14 4.6V9h4.3M9 13h6M9 16h4" />
    </svg>
  );
}

export default function AtriumDockDemo() {
  const [openIds, setOpenIds] = useState(["messages", "compliance", "maintenance", "tenants"]);
  const [runningId, setRunningId] = useState("messages");
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const openApps = CATALOG.filter((app) => openIds.includes(app.id));
  const visible = openApps.slice(0, VISIBLE);
  const overflow = openApps.slice(VISIBLE);
  const nextApp = CATALOG.find((app) => !openIds.includes(app.id));
  const focus = CATALOG.find((app) => app.id === runningId) || openApps[0];

  const focusApp = (id) => {
    setRunningId(id);
    setMenuOpen(false);
    setHidden(false);
  };

  const closeApp = (id) => {
    setOpenIds((current) => {
      const next = current.filter((item) => item !== id);
      setRunningId((running) => (running === id ? next[0] || null : running));
      return next;
    });
  };

  const addApp = () => {
    if (!nextApp) return;
    setOpenIds((current) => [...current, nextApp.id]);
    setRunningId(nextApp.id);
    setHidden(false);
  };

  const restoreFromOverflow = (id) => {
    setOpenIds((current) => {
      const rest = current.filter((item) => item !== id);
      return [id, ...rest];
    });
    focusApp(id);
  };

  return (
    <figure className="dock-demo">
      <div className="dock-demo__stage">
        <header className="dock-demo__bar">
          <span className="dock-demo__back">&lt; Dashboard</span>
          <span className="dock-demo__brand">COHO</span>
        </header>

        <div className="dock-demo__page">
          <p className="dock-demo__title">Any Manage page</p>
          <div className="dock-demo__cards" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>

          {hidden || openApps.length === 0 ? (
            <button type="button" className="dock-tab" onClick={() => setHidden(false)}>
              <span className="dock-tab__mark" aria-hidden="true">
                <TileIcon name={focus?.icon || "chat"} />
              </span>
              <span>{focus?.label || "Atrium"}</span>
            </button>
          ) : (
            <div className="coho-dock" role="toolbar" aria-label="Atrium dock">
              {visible.map((app) => (
                <div
                  key={app.id}
                  className={`coho-dock__item${runningId === app.id ? " is-running" : ""}`}
                >
                  <button
                    type="button"
                    className="coho-dock__tile"
                    aria-label={app.label}
                    onClick={() => focusApp(app.id)}
                  >
                    <span className={`coho-dock__face coho-dock__face--${app.tint}`}>
                      <TileIcon name={app.icon} />
                    </span>
                    {app.badge ? <span className="coho-dock__badge">{app.badge}</span> : null}
                  </button>
                  <button
                    type="button"
                    className="coho-dock__close"
                    aria-label={`Close ${app.label}`}
                    onClick={() => closeApp(app.id)}
                  >
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M3 3l6 6M9 3L3 9" />
                    </svg>
                  </button>
                  <span className="coho-dock__tip" role="tooltip">
                    <strong>{app.label}</strong>
                    {app.note ? <em>{app.note}</em> : null}
                  </span>
                </div>
              ))}

              {overflow.length > 0 ? (
                <div className={`coho-dock__more${menuOpen ? " is-open" : ""}`}>
                  <button
                    type="button"
                    className="coho-dock__more-button"
                    aria-label={`${overflow.length} more apps`}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                  >
                    <span className="coho-dock__grid" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="coho-dock__dot" />
                  </button>
                  {menuOpen ? (
                    <div className="coho-dock__menu" role="menu">
                      {overflow.map((app) => (
                        <button
                          key={app.id}
                          type="button"
                          role="menuitem"
                          onClick={() => restoreFromOverflow(app.id)}
                        >
                          <span className={`coho-dock__swatch coho-dock__face--${app.tint}`} />
                          {app.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      <figcaption className="dock-demo__caption">
        <p>The Atrium dock on a manage page. Hover a tile, or use the controls underneath.</p>
        <div className="dock-demo__actions">
          <button type="button" onClick={addApp} disabled={!nextApp}>
            Open another app
          </button>
          <button type="button" onClick={() => { setHidden((value) => !value); setMenuOpen(false); }}>
            {hidden ? "Restore dock" : "Hide to tab"}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
