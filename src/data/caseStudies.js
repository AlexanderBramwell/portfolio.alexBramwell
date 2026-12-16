// Case studies opened from the Work section.
//
// NoSweat keeps its own renderer (nested research, stack, and pipeline
// dossiers). Every other study is plain content rendered by the shared
// layout: hero, meta, problem, process, what shipped, screens, outcome.

export const CASE_STUDIES = {
  nosweat: {
    id: "nosweat",
    kind: "nosweat",
  },

  "coho-atrium": {
    id: "coho-atrium",
    kind: "standard",
    eyebrow: "Case Study · COHO",
    titleLines: ["COHO", "Atrium"],
    subtitle:
      "Designing and building the Atrium app dock and its motion, the store page and the AI connector panel, from a loose brief to launch.",
    dockDemo: true,
    chips: ["Product Design", "Figma", "Angular", "SCSS", "Motion", "AI-assisted build"],
    links: [
      { href: "https://coho.life/management/atrium/apps/", label: "Atrium Store" },
      { href: "https://docs.coho.life/atrium-design/", label: "Atrium design system" },
    ],
    meta: [
      { label: "Role", value: "Product Designer, design and front-end build" },
      { label: "Team", value: "Product design team, with product and engineering" },
      { label: "Timeline", value: "September to November 2026" },
      { label: "Platform", value: "Web app (Angular), desktop and mobile" },
    ],
    problem: {
      heading: "Still more idea than product",
      paragraphs: [
        "COHO is web software for managing HMOs (houses in multiple occupation) and other shared homes. Landlords and letting agents use it to run their properties, tenancies, rent and maintenance, and tenants use their own part of it to see their tenancy, pay rent and raise maintenance issues. Atrium is its next layer: a place where COHO, partners and customers can add small apps that plug into COHO, plus a way for AI tools to connect to a customer's data.",
        "When I joined the work in September, Atrium was still more idea than product. It covered an app store, AI connections and an in-app assistant, and the team didn't yet agree on what tied them together. There was a fixed launch event in November, and developers were building fast with AI. Design had to keep up without becoming the bottleneck.",
      ],
    },
    role: {
      heading: "One of two designers",
      paragraphs: [
        "I was one of two designers on Atrium, working closely with product and engineering. Early on I worked on the in-app AI assistant and on how apps open and sit alongside COHO. From mid-October my focus was the app dock, the store page and the AI connector panel, and I designed and built those in the front end. The dock is where most of the motion work went, and I built the shared motion system that the dock and panels now use.",
      ],
    },
    process: {
      heading: "From a loose brief to launch",
      steps: [
        {
          phase: "01",
          title: "The Dock",
          detail:
            "Running apps needed somewhere to live when minimised. A sidebar was considered, but a horizontal dock along the bottom, a bit like the macOS dock, won out. It's a frosted-glass bar on every manager page that holds the apps you're using and the ones you've chosen to keep. Click an icon and the app opens over COHO. Minimise it and it flies back down into its icon, still running. Close and minimise are kept separate, so closing really ends an app. When the dock runs out of room, extra apps sit behind a frosted-glass \"+N\" button. On phones, the hidden dock became a floating pill so it didn't look like it was hanging in mid-air under Safari's address bar.",
        },
        {
          phase: "02",
          title: "Making it feel physical",
          detail:
            "Most of COHO appears and disappears. I wanted the dock's things to move: fly, drop, bounce and land, so the dock feels like a place your apps live rather than a bar of buttons. Minimise an app and the window shrinks and flies into its icon while the dock gives a small bounce, so you can see where it went. Hide the dock and it lifts slightly, narrows and falls, and the \"Atrium Dock\" tab squashes as it catches it. The bounces stay small on purpose: if someone notices the bounce, it's too much.",
        },
        {
          phase: "03",
          title: "Motion with rules",
          detail:
            "The dock was tuned by eye over many rounds, and small changes kept breaking it. I pulled about 33 one-off animations into 13 shared ones and wrote down eight rules behind them: enter gently and leave quickly, don't stack bounces, never fade frosted glass from the outside, keep the moving thing in front, and switch everything off for people who prefer reduced motion.",
        },
        {
          phase: "04",
          title: "From modal to page",
          detail:
            "The store began as a modal. Leadership felt a modal undersold something as important as an app store, so we prototyped it as a full page and compared the two. The page won. I redesigned it as a search-first store with featured cards, category chips, sorting, filters and a list view, built to stay usable with 100+ apps. Early ideas like a store in a modal, \"coming soon\" placeholder cards and letter tiles were tested and dropped.",
        },
        {
          phase: "05",
          title: "Launch cut",
          detail:
            "Just before launch we trimmed the dock back to what mattered, including taking out an AI chat that wasn't ready, so version one stayed lean.",
        },
      ],
    },
    shipped: {
      heading: "What shipped",
      items: [
        "The app dock: minimise and restore flights, hover, hide and return, the \"+N\" overflow, attention badges and mobile behaviour.",
        "A shared motion system (13 shared animations in place of about 33 one-off ones), a reusable edge light, and written motion rules for the rest of the product.",
        "A full-page Atrium Store with search, categories, filters and pricing shown clearly on each card.",
        "The AI connector panel, including a clear empty state for accounts with no connections yet and mobile-friendly tabs.",
        "After launch: a tidier store app page with grouped permissions.",
      ],
    },
    visuals: [
      {
        kind: "image",
        src: "case-study/atrium-connect-side-panel.png",
        title: "Connect as a side panel",
        caption: "Connecting an app from its store page. This is my Figma design for the connect step as a side panel.",
        alt: "Store app page with the connect step as a side panel",
      },
      {
        kind: "image",
        src: "case-study/atrium-connect-modal.png",
        title: "Connect as a modal",
        caption: "The other option I explored: the connect step as a modal.",
        alt: "The same connect step shown as a modal over the store app page",
      },
      {
        kind: "diagram",
        id: "journey",
        title: "Finding and using an app",
        caption: "How a customer finds and uses an app: browse, connect, open, minimise, switch.",
      },
      {
        kind: "diagram",
        id: "motion",
        title: "Motion rules",
        caption: "Written motion rules, from \"enter gently, leave quickly\" to reduced motion. About 33 one-off animations became 13 shared ones.",
      },
    ],
    outcome: {
      heading: "Launched on 3 November 2026",
      paragraphs: [
        "Atrium launched at an event on 3 November 2026, and the founders called the launch a big success. The Atrium Store is now public, with apps from COHO and partners. The shared motion system is merged into the main product and documented for the team.",
        "I don't have public usage figures to share, so I won't claim any.",
      ],
    },
    takeaway: {
      heading: "What I took from it",
      paragraphs: [
        "Designing and building the same screens meant decisions got tested in the real product straight away, not in a handoff. The dock taught me that motion is part of the design, not decoration: every movement tells you where something went or where it came from. Writing the motion rules down mattered as much as the animations themselves, because it stopped good work being undone by the next change.",
      ],
      articleId: "how-i-build-with-ai",
      articleLabel: "How I build with AI",
    },
  },

  "designing-for-ai-builders": {
    id: "designing-for-ai-builders",
    kind: "standard",
    eyebrow: "Case Study · COHO",
    titleLines: ["Designing for", "AI builders"],
    titleCompact: true,
    subtitle: "A design system and design kit that keep apps built with AI looking like COHO.",
    chips: ["Design Systems", "Design Tokens", "Astro", "AI Tooling", "Documentation"],
    links: [
      { href: "https://docs.coho.life/atrium-design/", label: "Atrium design system" },
      { href: "https://docs.coho.life/atrium-developer/", label: "Atrium developer docs" },
    ],
    meta: [
      { label: "Role", value: "Product Designer, design system and front end" },
      { label: "Team", value: "Design and engineering" },
      { label: "Timeline", value: "October 2026" },
      { label: "Output", value: "Public design system site, internal design kit, docs" },
    ],
    heroImage: {
      desktop: "case-study/ai-honeycomb-icons.png",
      altDesktop: "Large and small Atrium honeycomb icons for the App Store",
      caption: "The Atrium honeycomb I drew for the App Store icons, large for the Store header and small for the sidebar.",
    },
    problem: {
      heading: "Thirty apps, all looking different",
      paragraphs: [
        "COHO makes web software for managing HMOs and other shared homes. Atrium lets people build apps with AI tools, including staff who aren't developers and don't have access to COHO's code. The worry in the team was simple: thirty new apps, all looking different, showing up together at launch. COHO's developers get design guidance from the code itself. Everyone else had nothing.",
      ],
    },
    role: {
      heading: "The site, and part of the kit",
      paragraphs: [
        "I built the Atrium design system site and put together the icon and sprite data for the internal kit. A colleague drafted the written guidance with Claude. It was a team effort across design and engineering.",
      ],
    },
    process: {
      heading: "Write for machines and people",
      steps: [
        {
          phase: "01",
          title: "Write for machines and people",
          detail:
            "AI tools read best from one dense, plain file. People want something they can browse. So the design system is stored as data, and that data builds both: the website people read, and files like llms.txt that an AI tool can load in one go.",
        },
        {
          phase: "02",
          title: "Plain formats",
          detail:
            "The internal kit is a Markdown guide, a CSS file, and JSON files of icons and sprites. Icons are stored as SVG text, which AI tools handle reliably, and nothing is tied to one AI tool.",
        },
        {
          phase: "03",
          title: "Guardrails, not handcuffs",
          detail:
            "Internal apps get rules. Outside developers get suggestions, so apps feel related to COHO without all looking identical.",
        },
        {
          phase: "04",
          title: "Keep design and code in step",
          detail:
            "A small Figma plugin I use pulls assets straight from the code, so the design library and the product don't drift apart. I also redrew older image-based sprites as vectors as they came up for changes.",
        },
        {
          phase: "05",
          title: "Let real apps lead",
          detail:
            "Rather than a big redesign, components get documented as apps and AI tools reach for them, so the system grows where it's actually used.",
        },
      ],
    },
    shipped: {
      heading: "What shipped",
      items: [
        "The Atrium design system site, with foundations, components, light and dark examples, states and do's and don'ts. It's live at docs.coho.life/atrium-design.",
        "An internal design kit for staff building apps with AI.",
        "Shared docs styling, including an \"AI Building\" download that gives an AI tool everything it needs in one file.",
      ],
    },
    visuals: [
      {
        kind: "hex-ripple",
        title: "Hexagon explorations",
        caption: "Ways into the Atrium hexagon. Every hexagon is its own shape with a stroke, magenta is always COHO, and everything else is an app.",
      },
      {
        kind: "plug-morph",
        title: "An icon for the AI connector",
        caption: "Options for the AI connector icon, from the Atrium blocks to plugs, each shown large and at small sizes.",
      },
      {
        kind: "image",
        src: "case-study/atrium-design-button-dark.jpg",
        title: "Button, in dark mode",
        caption: "The Button page on the Atrium design system, in dark mode, with the live example and the anatomy of a button.",
        alt: "Atrium design system Button page in dark mode, with Save changes and Cancel",
      },
      {
        kind: "image",
        src: "case-study/atrium-design-home.jpg",
        title: "The design system home",
        caption: "The public home page: browse components, download atrium.css, or hand the whole system to an AI tool.",
        alt: "Atrium design system home page, Build screens that feel at home in COHO",
      },
      {
        kind: "image",
        src: "case-study/atrium-design-for-ai.jpg",
        title: "Written for an AI tool",
        caption: "The same system as files an AI tool can read: llms-full.txt, atrium.css and the design tokens.",
        alt: "Using it with AI page, listing llms-full.txt, atrium.css and tokens.json",
      },
      {
        kind: "image",
        src: "case-study/ai-honeycomb-exports.png",
        title: "Ready for the kit",
        caption: "The honeycomb in colour, line and white versions, the kind of icon data that goes into the design kit.",
        alt: "Honeycomb icon exports in colour, line and white",
      },
      {
        kind: "image",
        src: "case-study/ai-overlap-versions.png",
        title: "Overlap versions",
        caption: "Versions of an overlapping Atrium mark, including a white version for dark backgrounds.",
        alt: "Overlapping Atrium mark versions, including a white one",
      },
      {
        kind: "diagram",
        id: "design-data",
        title: "One source, two readers",
        caption: "One source builds pages for people and files for AI.",
      },
    ],
    outcome: {
      heading: "Public, and in use by the docs",
      paragraphs: [
        "The design system and the developer docs are publicly live. I don't have figures on how many apps were built with them.",
      ],
    },
    takeaway: {
      heading: "What I took from it",
      paragraphs: [
        "A design system used to be for designers and developers. Now it's also instructions for AI. Clear names, plain formats and written rules matter more than ever, because an AI tool will follow exactly what you give it.",
      ],
      articleId: "how-i-build-with-ai",
      articleLabel: "How I build with AI",
    },
  },
};
