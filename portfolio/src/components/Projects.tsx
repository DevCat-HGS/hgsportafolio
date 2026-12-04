import { useState } from "react";
import type { Copy, Project, ProjectCategory } from "../content";
import { lineStyle, METRO_LINES } from "../lib/metro";
import { asset } from "../lib/asset";

/** Compact entry of the client work: a short card with its category already given by the group it sits in. */
function CompactCard({ p, idx, t }: { p: Project; idx: number; t: Copy }) {
  const live = p.href && !p.offline ? p.href : undefined;
  return (
    <article className="compact" style={lineStyle(idx)}>
      <div className="compact-top">
        <span className="badge" aria-hidden="true">
          {METRO_LINES[idx % METRO_LINES.length].letter}
        </span>
        <span className="tag">{p.tag}</span>
      </div>
      <h4>{p.title}</h4>
      <p className="dek">{p.dek}</p>
      <p className="result">
        <span>{t.resultLabel}</span>
        {p.result}
      </p>
      {p.client ? (
        <p className="client">
          <span>{p.institutional ? t.institutionalLabel : t.clientLabel}</span>
          {p.clientHref && !p.href ? (
            <a href={p.clientHref} target="_blank" rel="noreferrer">
              {p.client}
            </a>
          ) : (
            p.client
          )}
        </p>
      ) : null}
      <div className="tags">
        {p.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      {p.offline ? <div className="offline">{t.offline}</div> : null}
      {live || p.caseHref || p.codeHref ? (
        <div className="card-links">
          {live ? (
            <a className="visit" href={live} target="_blank" rel="noreferrer" data-umami-event={`project-${p.id}`}>
              {t.visit}
            </a>
          ) : null}
          {p.caseHref ? (
            <a className="visit case" href={p.caseHref} data-umami-event={`case-${p.id}`}>
              {t.caseLink} →
            </a>
          ) : null}
          {p.codeHref ? (
            <a
              className="visit code"
              href={p.codeHref}
              target="_blank"
              rel="noreferrer"
              data-umami-event={`code-${p.id}`}
            >
              {t.codeLink} ↗
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

/** One of my own products: a dark band with its pitch, highlights and every way in (case, code, download). */
function OwnProject({ p, t }: { p: Project; t: Copy }) {
  return (
    <article className="own-project" id={`own-${p.id}`} aria-labelledby={`own-${p.id}-title`}>
      <div className="own-project-copy">
        <p className="own-project-eyebrow">{p.tag}</p>
        <h4 className="display" id={`own-${p.id}-title`}>
          {p.title}
        </h4>
        <p className="lede">{p.dek}</p>
        {p.points ? (
          <ul className="own-project-points">
            {p.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : null}
        <div className="own-project-links">
          {p.trialHref ? (
            <a
              className="side-cta primary"
              href={p.trialHref}
              target="_blank"
              rel="noreferrer"
              data-umami-event={`trial-${p.id}`}
            >
              {t.trialLabel} ↗
            </a>
          ) : null}
          {p.href ? (
            <a
              className={p.trialHref ? "side-cta" : "side-cta primary"}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              data-umami-event={`project-${p.id}`}
            >
              {t.visit} ↗
            </a>
          ) : null}
          {p.caseHref ? (
            <a className="side-cta primary" href={p.caseHref} data-umami-event={`case-${p.id}`}>
              {t.caseLink} →
            </a>
          ) : null}
          {p.codeHref ? (
            <a
              className="side-cta"
              href={p.codeHref}
              target="_blank"
              rel="noreferrer"
              data-umami-event={`code-${p.id}`}
            >
              {t.codeLink} ↗
            </a>
          ) : null}
          {p.healthHref ? (
            <a className="side-cta" href={p.healthHref} target="_blank" rel="noreferrer" data-umami-event="health">
              {t.healthLabel} ↗
            </a>
          ) : null}
          {p.downloadHref ? (
            <a
              className="side-cta"
              href={p.downloadHref}
              target="_blank"
              rel="noreferrer"
              data-umami-event={`${p.id}-download`}
            >
              {t.downloadLabel} ↗
            </a>
          ) : null}
        </div>
        <div className="tags">
          {p.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
      {p.shot ? (
        <figure className="own-project-shot">
          <img
            src={asset(p.shot)}
            srcSet={`${asset(p.shot.replace(".webp", "-480.webp"))} 480w, ${asset(p.shot)} 960w`}
            sizes="(max-width: 900px) 92vw, 560px"
            alt={p.alt ?? ""}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
          />
        </figure>
      ) : null}
    </article>
  );
}

const CATEGORIES: readonly ProjectCategory[] = ["empresas", "microempresas", "academicos"];

export function Projects({ t }: { t: Copy }) {
  const [active, setActive] = useState<ProjectCategory>("empresas");
  const own = t.projects.filter((p) => p.own);
  const [activeOwn, setActiveOwn] = useState(own[0]?.id);
  const shownOwn = own.find((p) => p.id === activeOwn) ?? own[0];
  // El índice sale de la lista de clientes completa para que cada tarjeta conserve su línea de metro.
  const cards = t.projects.filter((p) => !p.own).map((p, idx) => ({ p, idx }));

  return (
    <section className="section" id="selected">
      <div className="wrap">
        <div className="section-head">
          <h2 className="display">{t.selectedTitle}</h2>
          <p className="lede">{t.selectedLead}</p>
        </div>
        {own.length > 0 ? (
          <div className="work-group" aria-labelledby="own-title">
            <div className="work-group-head">
              <h3 id="own-title">{t.ownTitle}</h3>
              <p>{t.ownLead}</p>
            </div>
            {own.length > 1 ? (
              <div className="cat-tabs plain" role="tablist" aria-label={t.ownTitle}>
                {own.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    id={`own-tab-${p.id}`}
                    aria-selected={shownOwn?.id === p.id}
                    aria-controls={`own-${p.id}`}
                    className="cat-tab"
                    onClick={() => setActiveOwn(p.id)}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            ) : null}
            <div className="own-projects">{shownOwn ? <OwnProject key={shownOwn.id} p={shownOwn} t={t} /> : null}</div>
          </div>
        ) : null}
        <div className="work-group">
          <div className="cat-tabs" role="tablist" aria-label={t.selectedTitle}>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                id={`tab-${c}`}
                aria-selected={active === c}
                aria-controls={`panel-${c}`}
                className="cat-tab"
                onClick={() => setActive(c)}
              >
                {t.categories[c].title}
                <span>{cards.filter(({ p }) => p.category === c).length}</span>
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`}>
            <p className="cat-lead">{t.categories[active].lead}</p>
            <div className="work compact-grid">
              {cards
                .filter(({ p }) => p.category === active)
                .map(({ p, idx }) => (
                  <CompactCard key={p.id} p={p} idx={idx} t={t} />
                ))}
            </div>
          </div>
        </div>
        <p className="legal">{t.trademarkNote}</p>
      </div>
    </section>
  );
}
