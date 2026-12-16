// Diagrams drawn from the written case studies. They are not product screenshots.

const BOX = {
  fill: "var(--color-surface)",
  stroke: "var(--color-border)",
};

function Frame({ children, label }) {
  return (
    <svg className="cs-diagram" viewBox="0 0 640 280" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function JourneyDiagram() {
  const steps = ["Browse", "Connect", "Open", "Minimise", "Switch"];
  return (
    <Frame label="Journey from browsing the store to switching between minimised apps">
      {steps.map((step, i) => {
        const x = 28 + i * 124;
        return (
          <g key={step}>
            {i < steps.length - 1 && (
              <path d={`M${x + 96} 118 H${x + 116}`} stroke="var(--color-accent)" strokeWidth="1.5" />
            )}
            <rect x={x} y="78" width="96" height="80" rx="8" fill={BOX.fill} stroke={i === 0 ? "var(--color-accent)" : BOX.stroke} />
            <text x={x + 48} y="108" textAnchor="middle" fill="var(--color-text-disabled)" fontSize="11" fontFamily="var(--font-mono)">
              0{i + 1}
            </text>
            <text x={x + 48} y="132" textAnchor="middle" fill="var(--color-text-primary)" fontSize="13" fontFamily="var(--font-display)" fontWeight="700">
              {step}
            </text>
          </g>
        );
      })}
      <text x="320" y="210" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="13" fontFamily="var(--font-body)">
        Apps stay running when they are put aside
      </text>
    </Frame>
  );
}

function MotionDiagram() {
  const rules = [
    ["01", "Enter gently,", "leave quickly"],
    ["02", "Don't stack", "bounces"],
    ["03", "Don't fade glass", "from the outside"],
    ["04", "Reduced motion", "switches it off"],
  ];
  return (
    <Frame label="Four motion rules: enter gently and leave quickly, don't stack bounces, don't fade frosted glass from the outside, and respect reduced motion">
      {rules.map(([num, a, b], i) => {
        const x = 24 + (i % 4) * 154;
        return (
          <g key={num}>
            <rect x={x} y="70" width="142" height="120" rx="8" fill={BOX.fill} stroke={BOX.stroke} />
            <text x={x + 16} y="100" fill="var(--color-accent)" fontSize="12" fontFamily="var(--font-mono)">
              {num}
            </text>
            <text x={x + 16} y="132" fill="var(--color-text-primary)" fontSize="14" fontFamily="var(--font-display)" fontWeight="700">
              {a}
            </text>
            <text x={x + 16} y="154" fill="var(--color-text-primary)" fontSize="14" fontFamily="var(--font-display)" fontWeight="700">
              {b}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

function DesignDataDiagram() {
  return (
    <Frame label="Design data builds both a website for people and plain files for AI tools">
      <rect x="230" y="28" width="180" height="64" rx="8" fill={BOX.fill} stroke="var(--color-accent)" />
      <text x="320" y="56" textAnchor="middle" fill="var(--color-text-primary)" fontSize="15" fontFamily="var(--font-display)" fontWeight="700">
        Design data
      </text>
      <text x="320" y="76" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="11" fontFamily="var(--font-mono)">
        ONE SOURCE
      </text>
      <path d="M280 92 V128 H140 V150" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" />
      <path d="M360 92 V128 H500 V150" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" />
      <rect x="40" y="150" width="200" height="80" rx="8" fill={BOX.fill} stroke={BOX.stroke} />
      <text x="140" y="184" textAnchor="middle" fill="var(--color-text-primary)" fontSize="14" fontFamily="var(--font-display)" fontWeight="700">
        Website
      </text>
      <text x="140" y="206" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="11" fontFamily="var(--font-mono)">
        FOR PEOPLE
      </text>
      <rect x="400" y="150" width="200" height="80" rx="8" fill={BOX.fill} stroke={BOX.stroke} />
      <text x="500" y="184" textAnchor="middle" fill="var(--color-text-primary)" fontSize="14" fontFamily="var(--font-display)" fontWeight="700">
        Plain files
      </text>
      <text x="500" y="206" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="11" fontFamily="var(--font-mono)">
        FOR AI TOOLS
      </text>
    </Frame>
  );
}

const DIAGRAMS = {
  journey: JourneyDiagram,
  motion: MotionDiagram,
  "design-data": DesignDataDiagram,
};

export default function CohoDiagram({ id }) {
  const Diagram = DIAGRAMS[id];
  if (!Diagram) return null;
  return <Diagram />;
}
