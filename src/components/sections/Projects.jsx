import ScrollReveal from "../ScrollReveal";
import SplitHeading from "../SplitHeading";
import "./Projects.scss";

export default function Projects({ onOpenCaseStudy, onOpenArticle }) {
  return (
    <section className="page-section projects-section" id="projects">
      <div className="page-container">
        <ScrollReveal>
          <div className="section-meta-row">
            <span className="section-number-label">03</span>
            <span className="section-eyebrow-label">Selected work</span>
          </div>
          <SplitHeading className="section-main-heading">Projects <br />that <em>ship</em></SplitHeading>
        </ScrollReveal>
        <div className="project-card-layout-grid">
          <ScrollReveal direction="left">
            <div className="featured-project-card">
              <p className="featured-project-type-label">Featured · Open source · Full-stack SaaS</p>
              <h3 className="featured-project-name">NoSweat Fitness</h3>
              <p className="featured-project-description">
                Multi-tenant SaaS platform for gyms. Each gym gets a fully branded site with
                class booking, WOD programming, Stripe payments, coach profiles, and a member
                dashboard, designed and built end-to-end as a solo project.
              </p>
              <div className="project-tech-stack-tag-row">
                {["React 19", "TypeScript", "SCSS Modules", "Supabase", "Stripe", "Docker", "Vercel"].map((tech) => (
                  <span key={tech} className="skill-chip">{tech}</span>
                ))}
              </div>
              <div className="project-external-link-row">
                <a href="https://github.com/AlexanderBramwell/nosweat" className="project-external-link project-external-link-primary" target="_blank" rel="noopener">&uarr; GitHub repo</a>
                <a href="https://nosweat.fitness" className="project-external-link" target="_blank" rel="noopener">&rarr; Live demo</a>
                <a href="https://www.figma.com/design/3XVEpFw6C9uTOu9EnjPw42/Untitled?node-id=0-1&t=GEyxAtsXUJJYUBY2-1" className="project-external-link" target="_blank" rel="noopener">
                  <svg className="project-external-link-icon" viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true">
                    <path d="M8 24a4 4 0 0 0 4-4v-4H8a4 4 0 0 0 0 8z" />
                    <path d="M4 12a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" />
                    <path d="M4 4a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" />
                    <path d="M12 0h4a4 4 0 0 1 0 8h-4V0z" />
                    <path d="M20 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
                  </svg>
                  View in Figma
                </a>
              </div>
              <div className="featured-project-button-row">
                <button className="featured-project-case-study-button" onClick={() => onOpenCaseStudy("nosweat")}>
                  View full case study &darr;
                </button>
                <button className="featured-project-deep-dive-button" onClick={() => onOpenArticle("nosweat-fitness-deep-dive")}>
                  Read the deep dive &rarr;
                </button>
              </div>
            </div>
          </ScrollReveal>
          <div className="secondary-project-card-stack">
            <ScrollReveal direction="right" stagger={1}>
              <div className="secondary-project-card">
                <div className="secondary-project-icon-box">&#x25C8;</div>
                <div className="secondary-project-name">MailMetrics Design System</div>
                <p className="secondary-project-description">
                  Built and maintained the token-based Storybook component library powering the full
                  MailMetrics product suite. Established a single source of truth for colours, spacing,
                  and typography, cutting UI inconsistencies and onboarding time for new developers.
                  Full WCAG 2.1 AA compliance across every component.
                </p>
                <div className="skill-chip-list">
                  {["Storybook", "React", "SCSS", "TypeScript"].map((t) => (
                    <span key={t} className="skill-chip">{t}</span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" stagger={2}>
              <div className="secondary-project-card">
                <div className="secondary-project-icon-box">&#x2726;</div>
                <div className="secondary-project-name">ESB Networks · 18-Screen Spec</div>
                <p className="secondary-project-description">
                  Translated a complex requirements catalogue into an 18-screen wireframe specification
                  for ESB Networks' stock management system. Delivered responsive, WCAG-compliant UI
                  from initial discovery through to client-approved handoff, bridging stakeholder needs
                  and engineering constraints.
                </p>
                <div className="skill-chip-list">
                  {["Figma", "Balsamiq", "UX Spec", "WCAG 2.1"].map((t) => (
                    <span key={t} className="skill-chip">{t}</span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="project-card-layout-grid coho-project-grid">
          <ScrollReveal direction="left">
            <div className="featured-project-card">
              <p className="featured-project-type-label">Case study · COHO · Product design</p>
              <h3 className="featured-project-name">COHO Atrium</h3>
              <p className="featured-project-description">
                Core parts of an app store and AI platform: the store page, the app dock,
                the AI connector panel and a shared motion system, designed and built ahead
                of the November 2026 launch.
              </p>
              <div className="project-tech-stack-tag-row">
                {["Product Design", "Figma", "Angular", "SCSS", "Motion"].map((tech) => (
                  <span key={tech} className="skill-chip">{tech}</span>
                ))}
              </div>
              <div className="project-external-link-row">
                <a href="https://coho.life/management/atrium/apps/" className="project-external-link project-external-link-primary" target="_blank" rel="noopener">&rarr; Atrium Store</a>
                <a href="https://docs.coho.life/atrium-design/" className="project-external-link" target="_blank" rel="noopener">&rarr; Design system</a>
              </div>
              <div className="featured-project-button-row">
                <button className="featured-project-case-study-button" onClick={() => onOpenCaseStudy("coho-atrium")}>
                  View full case study &darr;
                </button>
              </div>
            </div>
          </ScrollReveal>
          <div className="secondary-project-card-stack">
            <ScrollReveal direction="right">
              <div className="secondary-project-card">
                <div className="secondary-project-icon-box">&#x25C8;</div>
                <div className="secondary-project-name">Designing for AI builders</div>
                <p className="secondary-project-description">
                  A design system and design kit that keep apps built with AI looking like COHO.
                  The public site is generated from the same data an AI tool can load in one file.
                </p>
                <div className="skill-chip-list">
                  {["Design Systems", "Astro", "AI Tooling", "Docs"].map((t) => (
                    <span key={t} className="skill-chip">{t}</span>
                  ))}
                </div>
                <div className="project-external-link-row coho-secondary-links">
                  <a href="https://docs.coho.life/atrium-design/" className="project-external-link project-external-link-primary" target="_blank" rel="noopener">&rarr; Design system</a>
                  <a href="https://docs.coho.life/atrium-developer/" className="project-external-link" target="_blank" rel="noopener">&rarr; Developer docs</a>
                </div>
                <button className="featured-project-case-study-button" onClick={() => onOpenCaseStudy("designing-for-ai-builders")}>
                  View full case study &darr;
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal>
          <div className="coho-also">
            <div className="projects-experience-header coho-also-header">
              <span className="section-eyebrow-label">Also at COHO</span>
            </div>
            <div className="coho-also-grid">
              {[
                {
                  title: "WhatsApp and SMS usage",
                  text: "Designed and built a clearer billing and usage panel, so managers can see what they send and what it costs.",
                },
                {
                  title: "Zero Deposit flows",
                  text: "Designed clearer guarantor and deposit-replacement choices for tenants and managers, and built them in the front end.",
                },
              ].map((item) => (
                <div key={item.title} className="coho-also-card">
                  <div className="coho-also-title">{item.title}</div>
                  <p className="coho-also-text">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="coho-fixes">
              <div className="coho-also-title">Small fixes</div>
              <p className="coho-also-text">Alongside the bigger projects, I pick up small design fixes and build them myself.</p>
              <ul>
                {[
                  "Shortened a tenant home page button that had grown too long, to match the shorter wording of its neighbour.",
                  "Gave the stacked pricing cards on mobile sign-up a gap, and kept the order summary as a proper table on phones.",
                  "Narrowed a number field on the property form that stretched across the whole width, reusing the sizing pattern used for small fields elsewhere.",
                  "Fixed a property owners table where an action link was cut off mid-word, and lined the columns up from row to row.",
                  "Stopped a modal close button from painting over the line under the modal title on tablet and desktop, in light and dark.",
                  "On iPhone, made the hidden dock tab a floating pill, kept the app search list attached below its search box when the keyboard opens, and hid the dock while the side menu is open.",
                  "Made the store app page calmer: fewer, clearer facts, publisher details in their own card, a shorter connect step and permissions grouped into drop-downs.",
                ].map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="projects-experience-header">
            <span className="section-number-label">03.1</span>
            <span className="section-eyebrow-label">Work experience</span>
          </div>
        </ScrollReveal>
        <div className="projects-experience-list">
          {[
            {
              company: "COHO",
              summary: "COHO makes web software for managing HMOs and other shared homes. At COHO I'm a Product Designer who builds. I design features in Figma and ship them in the Angular front end, including core parts of COHO Atrium, the app store and AI platform that launched in November 2026. I also work with AI agents day to day, with shared notes, clear rules and proper review before anything ships.",
              tags: ["Product Design", "Angular", "SCSS", "Figma", "Design Systems", "AI Agents"],
              articleId: "how-i-build-with-ai",
            },
            {
              company: "MailMetrics",
              summary: "At MailMetrics I was a UX Engineer on a seven-module enterprise SaaS platform for document management, composition, and data processing for large postal clients across Europe. I was designing across the whole product, writing production React, and maintaining a Storybook component library backed by a Figma design system. Genuinely sitting between design and engineering rather than just handing work over the fence.",
              tags: ["React", "TypeScript", "Storybook", "Figma", "Design Systems", "SCSS"],
            },
            {
              company: "Adare SEC",
              summary: "At Adare I was working on customer communications management tooling for enterprise clients, which is where I started getting deeper into the design-to-engineering handoff side of things.",
              tags: ["CCM Tooling", "Enterprise", "Design Handoff"],
            },
            {
              company: "Imosphere",
              summary: "At Imosphere I moved into UX on care management software. Very technical, regulated workflows, users who need clarity over anything else.",
              tags: ["UX Design", "Regulated Software", "Care Management"],
            },
            {
              company: "inspHire",
              summary: "At inspHire I was doing UI design on ERP software for the plant hire industry. Complex, workflow-heavy tracks for operations teams alongside developing the marketing website.",
              tags: ["UI Design", "ERP", "Marketing Site"],
            },
          ].map((job, index) => (
            <ScrollReveal key={job.company} stagger={index + 1}>
              <div className="projects-experience-item">
                <div className="projects-experience-company">{job.company}</div>
                <p className="projects-experience-summary">{job.summary}</p>
                <div className="skill-chip-list">
                  {job.tags.map((t) => (
                    <span key={t} className="skill-chip">{t}</span>
                  ))}
                </div>
                {job.articleId && (
                  <button
                    type="button"
                    className="experience-article-link"
                    onClick={() => onOpenArticle && onOpenArticle(job.articleId)}
                  >
                    How I build with AI &rarr;
                  </button>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
