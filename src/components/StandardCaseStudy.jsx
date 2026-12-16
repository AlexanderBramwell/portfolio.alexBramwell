import { Fragment } from "react";
import CohoDiagram from "./CohoDiagrams";
import AtriumDockDemo from "./AtriumDockDemo";
import { HexRipple, PlugMorph } from "./AiBuilderMotion";

const BASE = import.meta.env.BASE_URL;

function Prose({ paragraphs }) {
  return (
    <div className="cs-prose">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

export default function StandardCaseStudy({ study, onOpenArticle, heroRef }) {
  return (
    <>
      <div className="cs-hero" ref={heroRef}>
        <div className="cs-hero-bg-layer" />
        <div className="cs-hero-content">
          <span className="cs-hero-eyebrow">{study.eyebrow}</span>
          <h1 className={`cs-hero-title${study.titleCompact ? " cs-hero-title-compact" : ""}`}>
            {study.titleLines.map((line, i) => (
              <Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </h1>
          <p className="cs-hero-subtitle">{study.subtitle}</p>
          <div className="cs-hero-chips">
            {study.chips.map((chip) => (
              <span key={chip} className="skill-chip cs-hero-chip">{chip}</span>
            ))}
          </div>
          <div className="cs-hero-links">
            {study.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener">
                &rarr; {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="cs-meta-strip">
        {study.meta.map((item) => (
          <div key={item.label} className="cs-meta-item">
            <span className="cs-meta-label">{item.label}</span>
            <span className="cs-meta-value">{item.value}</span>
          </div>
        ))}
      </div>

      {study.dockDemo && <AtriumDockDemo />}

      {study.heroImage && (
        <section className="cs-showcase-section">
          <div className="cs-showcase">
            <figure className="cs-showcase-desktop cs-reveal-card">
              <img src={BASE + study.heroImage.desktop} alt={study.heroImage.altDesktop} loading="lazy" />
            </figure>
            {study.heroImage.mobile && (
              <figure className="cs-showcase-mobile cs-reveal-card" data-delay="0.12">
                <img src={BASE + study.heroImage.mobile} alt={study.heroImage.altMobile} loading="lazy" />
              </figure>
            )}
          </div>
          <p className="cs-showcase-caption">{study.heroImage.caption}</p>
        </section>
      )}

      <section className="cs-section cs-problem-section">
        <div className="cs-section-inner">
          <span className="cs-section-eyebrow">The problem</span>
          <h2 className="cs-section-heading">{study.problem.heading}</h2>
          <Prose paragraphs={study.problem.paragraphs} />
        </div>
      </section>

      <section className="cs-section cs-objective-section">
        <div className="cs-section-inner">
          <span className="cs-section-eyebrow">My role</span>
          <h2 className="cs-section-heading">{study.role.heading}</h2>
          <Prose paragraphs={study.role.paragraphs} />
        </div>
      </section>

      <section className="cs-section cs-process-section">
        <div className="cs-section-inner">
          <span className="cs-section-eyebrow">Process</span>
          <h2 className="cs-section-heading">{study.process.heading}</h2>
          <div className="cs-process-timeline">
            <div className="cs-process-line">
              <div className="cs-process-line-fill" />
            </div>
            {study.process.steps.map((step) => (
              <div key={step.phase} className="cs-process-step" style={{ perspective: "600px" }}>
                <div className="cs-process-step-marker">{step.phase}</div>
                <div className="cs-process-step-body">
                  <h3 className="cs-process-step-title">{step.title}</h3>
                  <p className="cs-process-step-detail">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-section-inner">
          <span className="cs-section-eyebrow">What shipped</span>
          <h2 className="cs-section-heading">{study.shipped.heading}</h2>
          <ul className="cs-shipped-list">
            {study.shipped.items.map((item) => (
              <li key={item} className="cs-shipped-item cs-reveal-card">
                <span className="cs-shipped-marker" aria-hidden="true">&rarr;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {study.visuals?.length > 0 && (
        <section className="cs-section cs-screens-section">
          <div className="cs-section-inner">
            <span className="cs-section-eyebrow">Visuals</span>
            <h2 className="cs-section-heading">Inside the work</h2>
            <div className="cs-screens-grid">
              {study.visuals.map((visual) => (
                <figure key={visual.title} className="cs-screen-card cs-reveal-card">
                  <div className={`cs-screen-frame${visual.kind === "hex-ripple" || visual.kind === "plug-morph" ? " cs-screen-frame-live" : ""}`}>
                    {visual.kind === "hex-ripple" ? (
                      <HexRipple />
                    ) : visual.kind === "plug-morph" ? (
                      <PlugMorph />
                    ) : visual.kind === "image" ? (
                      <img src={BASE + visual.src} alt={visual.alt} loading="lazy" />
                    ) : (
                      <CohoDiagram id={visual.id} />
                    )}
                  </div>
                  <figcaption className="cs-screen-caption">
                    <span className="cs-screen-title">{visual.title}</span>
                    <span className="cs-screen-text">{visual.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="cs-section cs-results-section">
        <div className="cs-section-inner">
          <span className="cs-section-eyebrow">Outcome</span>
          <h2 className="cs-section-heading">{study.outcome.heading}</h2>
          <Prose paragraphs={study.outcome.paragraphs} />
        </div>
      </section>

      <section className="cs-section cs-deep-dive-section">
        <div className="cs-section-inner">
          <span className="cs-section-eyebrow">What I took from it</span>
          <h2 className="cs-section-heading">{study.takeaway.heading}</h2>
          <Prose paragraphs={study.takeaway.paragraphs} />
          {study.takeaway.articleId && (
            <button
              className="cs-deep-dive-button"
              type="button"
              onClick={() => onOpenArticle && onOpenArticle(study.takeaway.articleId)}
            >
              Read {study.takeaway.articleLabel} &rarr;
            </button>
          )}
        </div>
      </section>
    </>
  );
}
