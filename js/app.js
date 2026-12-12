import { AUTHORSHIP, SITE, PILLARS, PILLAR_ORDER } from "../data/content.js";

const appEl = document.getElementById("app");
const footerYear = document.getElementById("footerYear");
const lightboxEl = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

function openLightbox(src, caption = "") {
  if (!lightboxEl || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  if (lightboxCaption) {
    lightboxCaption.textContent = caption;
    lightboxCaption.hidden = !caption;
  }
  lightboxEl.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightboxEl || !lightboxImg) return;
  lightboxEl.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

lightboxClose?.addEventListener("click", closeLightbox);
lightboxEl?.addEventListener("click", (e) => {
  if (e.target === lightboxEl) closeLightbox();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightboxEl && !lightboxEl.hidden) {
    closeLightbox();
  }
});

/* ==========================================================================
   Hash Routing (#home, #mind, #mind/mentors, #body/crossfit, #spirit/sky)
   ========================================================================== */

function getRoute() {
  const raw = window.location.hash.replace(/^#\/?/, "").trim().toLowerCase();
  if (!raw || raw === "home") {
    return { tab: "home", section: null };
  }
  const [tab, section] = raw.split("/");
  if (PILLARS[tab]) {
    const validSection = PILLARS[tab].sections.some(
      (s) =>
        s.id === section ||
        (s.layout === "accordion" && s.rows?.some((r) => r.id === section))
    )
      ? section
      : null;
    return { tab, section: validSection };
  }
  return { tab: "home", section: null };
}

function updateNavAndTheme(tab) {
  document.documentElement.dataset.pillar = tab;
  document.querySelectorAll(".nav-tab").forEach((link) => {
    const active = link.dataset.tab === tab;
    link.classList.toggle("is-active", active);
    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  const titleSuffix = tab === "home" ? "" : ` — ${PILLARS[tab].title}`;
  document.title = `${SITE.name}${titleSuffix}`;
}

/* ==========================================================================
   HTML Escape & Provenance Helpers
   ========================================================================== */

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderProvenanceBadge(authoredBy = "ai") {
  const info = AUTHORSHIP[authoredBy] || AUTHORSHIP.ai;
  return `
    <div class="provenance-row">
      <p class="provenance-note">${esc(info.label)}</p>
    </div>
  `;
}

/* ==========================================================================
   Renderers
   ========================================================================== */

function renderHome() {
  const summaryHtml = (SITE.heroSummary || [])
    .map(
      (item) =>
        `<p><strong>${esc(item.label)}:</strong> ${esc(item.text)}</p>`
    )
    .join("");

  return `
    <div class="view-enter">
      <section class="hero" aria-label="Introduction">
        <div class="portrait-column">
          <div class="portrait-frame">
            <img
              src="${esc(SITE.photoPath)}"
              alt="${esc(SITE.name)}"
              class="portrait-img"
              data-fallback-initials="CG"
            />
          </div>
        </div>

        <div class="hero-content">
          <h1 class="hero-title">${esc(SITE.name)}</h1>
          ${renderProvenanceBadge(SITE.authoredBy)}
          <p class="hero-lead">${esc(SITE.heroLead)}</p>
          <div class="hero-paragraphs">
            ${summaryHtml}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderRepoIcon(kind) {
  const attrs = 'width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  switch (kind) {
    case "pyramid":
      return `<svg ${attrs}><polygon points="12 3 2 20 22 20"/><line x1="6.5" y1="12.5" x2="17.5" y2="12.5"/><line x1="4.2" y1="16.5" x2="19.8" y2="16.5"/></svg>`;
    case "constellation":
      return `<svg ${attrs}><circle cx="6" cy="7" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="17" cy="18" r="2.2"/><circle cx="7" cy="17" r="2.2"/><line x1="8" y1="6.8" x2="15.8" y2="6.2"/><line x1="17.6" y1="8.2" x2="17.2" y2="15.8"/><line x1="8.2" y1="8.4" x2="15.2" y2="16.3"/><line x1="7.8" y1="15" x2="16.2" y2="7.5"/></svg>`;
    case "tank":
      return `<svg ${attrs}><rect x="4" y="13" width="16" height="6" rx="3"/><path d="M8 13V9h7v4"/><line x1="15" y1="10.5" x2="21" y2="10.5"/><circle cx="7.5" cy="16" r="0.8"/><circle cx="12" cy="16" r="0.8"/><circle cx="16.5" cy="16" r="0.8"/></svg>`;
    case "chip":
      return `<svg ${attrs}><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><line x1="9" y1="2" x2="9" y2="6"/><line x1="15" y1="2" x2="15" y2="6"/><line x1="9" y1="18" x2="9" y2="22"/><line x1="15" y1="18" x2="15" y2="22"/><line x1="2" y1="9" x2="6" y2="9"/><line x1="2" y1="15" x2="6" y2="15"/><line x1="18" y1="9" x2="22" y2="9"/><line x1="18" y1="15" x2="22" y2="15"/></svg>`;
    case "spark":
      return `<svg ${attrs}><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>`;
    case "database":
      return `<svg ${attrs}><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5"/><path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12"/></svg>`;
    case "water":
      return `<svg ${attrs}><path d="M3 9c2.2 0 2.8-1.5 4.5-1.5S9.8 9 12 9s2.8-1.5 4.5-1.5S18.8 9 21 9"/><path d="M3 15c2.2 0 2.8-1.5 4.5-1.5S9.8 15 12 15s2.8-1.5 4.5-1.5S18.8 15 21 15"/></svg>`;
    case "route":
      return `<svg ${attrs}><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="6" r="2.2"/><path d="M7.2 18H13a3 3 0 0 0 0-6H11a3 3 0 0 1 0-6h5.8"/></svg>`;
    default:
      return `<svg ${attrs}><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17"/><path d="M12 3a13.5 13.5 0 0 1 0 18"/><path d="M12 3a13.5 13.5 0 0 0 0 18"/></svg>`;
  }
}

function renderProfileCards(list, isCover = false) {
  return `
    <div class="mentors-list">
      ${list
        .map((person) => {
          const isExternal = person.credit?.url?.startsWith("http");
          const creditHtml = person.credit
            ? isExternal
              ? `<p class="mentor-credit"><a href="${esc(person.credit.url)}" target="_blank" rel="noopener noreferrer">${esc(person.credit.license)}</a></p>`
              : `<p class="mentor-credit">${esc(person.credit.license)}</p>`
            : "";
          return `
        <article class="mentor-card" data-mentor="${esc(person.slug)}">
          <div class="mentor-photo-col">
            <div class="mentor-photo-wrap ${isCover ? "mentor-photo-wrap--cover" : ""}">
              <img
                src="${esc(person.photo)}"
                alt="${esc(person.name)}"
                class="mentor-photo ${isCover ? "mentor-photo--cover" : ""}"
                data-initials="${esc(person.initials)}"
                ${person.photoPosition ? `style="object-position: ${esc(person.photoPosition)};"` : ""}
              />
            </div>
            ${creditHtml}
          </div>
          <div class="mentor-content">
            <h3 class="mentor-name">${esc(person.name)}</h3>
            <p class="mentor-role">${esc(person.role)}</p>
            <p class="mentor-bio">${esc(person.body)}</p>
          </div>
        </article>
      `;
        })
        .join("")}
    </div>
  `;
}

function renderSectionBody(section) {
  if (section.layout === "books") {
    return renderProfileCards(section.items, true);
  }

  if (section.layout === "mentors") {
    let closingHtml = "";
    if (section.closingFeature) {
      const cf = section.closingFeature;
      const cfParagraphs = (cf.paragraphs || [])
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
      closingHtml = `
        <div class="feature-split" style="margin-top: 36px; margin-bottom: 0;">
          <figure class="feature-photo-card">
            <div class="feature-photo-frame">
              <img
                src="${esc(cf.photo)}"
                alt="${esc(cf.caption)}"
                class="feature-photo-img"
                data-fallback-initials="${esc(cf.initials || "CG")}"
              />
            </div>
            <figcaption class="feature-photo-caption">${esc(cf.caption)}</figcaption>
          </figure>

          <article class="essay-panel" style="margin-bottom: 0;">
            <h3 class="essay-headline">${esc(cf.title)}</h3>
            <div class="essay-body">
              ${cfParagraphs}
            </div>
          </article>
        </div>
      `;
    }
    return renderProfileCards(section.items) + closingHtml;
  }

  if (section.layout === "accordion" && section.rows) {
    return `
      <div class="model-rows">
        ${section.rows
          .map((row) => {
            if (row.section) {
              const bodyInner = renderSectionBody(row.section);
              return `
            <details class="model-row" id="model-${esc(row.id)}">
              <summary class="model-row-summary">
                <div class="model-row-header">
                  <h3 class="model-row-title">${esc(row.title)}</h3>
                  ${row.teaser ? `<p class="model-row-teaser">${esc(row.teaser)}</p>` : ""}
                </div>
                <span class="model-row-chevron" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </span>
              </summary>
              <div class="model-row-body">
                ${bodyInner}
              </div>
            </details>
          `;
            }

            const renderSketch = (sketch, posClass) =>
              sketch
                ? `
              <figure class="inline-sketch ${posClass}">
                <img
                  src="${esc(sketch.path)}"
                  alt="${esc(sketch.caption || row.title)}"
                  class="inline-sketch-img feature-photo-img"
                  data-fallback-initials="${esc(sketch.initials || "SK")}"
                />
              </figure>
            `
                : "";

            const rawParagraphs = row.paragraphs || [];
            let paragraphsHtml = rawParagraphs.map((p) => `<p>${esc(p)}</p>`).join("");
            if (row.inlineSketches) {
              const { topRight, bottomLeft } = row.inlineSketches;
              const pParts = rawParagraphs.map((p, idx) => {
                const prefix = idx === 0 ? renderSketch(topRight, "inline-sketch--top-right") : "";
                const mid =
                  idx === rawParagraphs.length - 1
                    ? renderSketch(bottomLeft, "inline-sketch--bottom-left")
                    : "";
                return `${prefix}${mid}<p>${esc(p)}</p>`;
              });
              paragraphsHtml = pParts.join("");
            }

            const highlightsHtml = (row.highlights || [])
              .map(
                (h) => `
              <div class="rig-spec">
                <span class="rig-spec-label">${esc(h.label)}</span>
                <span class="rig-spec-value">${esc(h.value)}</span>
                <span class="rig-spec-detail">${esc(h.detail)}</span>
              </div>
            `
              )
              .join("");
            const linksHtml = row.links?.length
              ? `
              <div class="resource-links-row">
                ${row.links
                  .map((lnk) =>
                    lnk.download
                      ? `<a href="${esc(lnk.url)}" download="${esc(lnk.download)}" class="resource-link">${esc(lnk.label)} <span aria-hidden="true">&#8595;</span></a>`
                      : `<a href="${esc(lnk.url)}" target="_blank" rel="noopener noreferrer" class="resource-link">${esc(lnk.label)} <span aria-hidden="true">&#8599;</span></a>`
                  )
                  .join("")}
              </div>
            `
              : "";

            const questionsHtml = row.questions?.length
              ? `
              <div class="focus-questions-list">
                ${row.questions
                  .map(
                    (q) => `
                  <div class="focus-question-item">
                    <h4 class="focus-question-prompt">${esc(q.question)}</h4>
                    <p class="focus-question-commentary">${esc(q.commentary)}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>
            `
              : "";

            const textPanel = `
              <article class="essay-panel">
                <div class="essay-body ${row.inlineSketches ? "essay-body--flow" : ""}">
                  ${paragraphsHtml}
                </div>
                ${questionsHtml}
                ${linksHtml}
                ${
                  highlightsHtml
                    ? `<div class="rig-specs">${highlightsHtml}</div>`
                    : ""
                }
              </article>
            `;

            const bodyInner = row.image
              ? `
              <div class="model-row-split">
                ${textPanel}
                <figure class="feature-photo-card">
                  <div class="feature-photo-frame">
                    <img
                      src="${esc(row.image.path)}"
                      alt="${esc(row.image.caption)}"
                      class="feature-photo-img"
                      data-fallback-initials="${esc(row.image.initials || "MM")}"
                    />
                  </div>
                  <figcaption class="feature-photo-caption">${esc(row.image.caption)}</figcaption>
                </figure>
              </div>
            `
              : textPanel;

            return `
            <details class="model-row" id="model-${esc(row.id)}">
              <summary class="model-row-summary">
                <div class="model-row-header">
                  <h3 class="model-row-title">${esc(row.title)}</h3>
                  ${row.teaser ? `<p class="model-row-teaser">${esc(row.teaser)}</p>` : ""}
                </div>
                <span class="model-row-chevron" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </span>
              </summary>
              <div class="model-row-body">
                ${bodyInner}
              </div>
            </details>
          `;
          })
          .join("")}
      </div>
    `;
  }

  if (section.layout === "essay" && section.essay) {
    const paragraphsHtml = section.essay.paragraphs
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");
    const cardsHtml = (section.items || [])
      .map(
        (item) => `
      <article class="entry-card">
        <h3 class="entry-title">${esc(item.title)}</h3>
        ${item.subtitle ? `<p class="entry-subtitle">${esc(item.subtitle)}</p>` : ""}
        <p class="entry-body">${esc(item.body)}</p>
      </article>
    `
      )
      .join("");

    let experimentHtml = "";
    if (section.experimentPhoto) {
      const exp = section.experimentPhoto;
      const expParagraphs = (exp.paragraphs || [])
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
      experimentHtml = `
        <div class="feature-split" style="margin-bottom: 24px;">
          <figure class="feature-photo-card">
            <div class="feature-photo-frame">
              <img
                src="${esc(exp.path)}"
                alt="${esc(exp.caption)}"
                class="feature-photo-img"
                data-fallback-initials="${esc(exp.initials || "AI")}"
              />
            </div>
            <figcaption class="feature-photo-caption">${esc(exp.caption)}</figcaption>
          </figure>

          <article class="essay-panel" style="margin-bottom: 0;">
            <h3 class="essay-headline">${esc(exp.title)}</h3>
            <div class="essay-body">
              ${expParagraphs}
            </div>
          </article>
        </div>
      `;
    }

    let builderHtml = "";
    if (section.builderSummary) {
      const bs = section.builderSummary;
      const bsParagraphs = (bs.paragraphs || [])
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
      const resumeBtn = section.essay.resume
        ? `<div class="resource-links-row"><a href="${esc(section.essay.resume.url)}" download="${esc(section.essay.resume.filename)}" class="resource-link">${esc(section.essay.resume.label)} <span aria-hidden="true">&#8595;</span></a></div>`
        : "";
      builderHtml = `
        <article class="essay-panel">
          <h3 class="essay-headline">${esc(bs.title)}</h3>
          <div class="essay-body">
            ${bsParagraphs}
          </div>
          ${resumeBtn}
        </article>
      `;
    }

    let diagramBlockHtml = "";
    if (section.diagram) {
      const d = section.diagram;
      const linkHtml = d.link
        ? `<div class="resource-links-row" style="margin-top: 16px;"><a href="${esc(d.link.url)}" target="_blank" rel="noopener noreferrer" class="resource-link">${esc(d.link.label)} <span aria-hidden="true">&#8599;</span></a></div>`
        : "";
      diagramBlockHtml = `
        <figure class="feature-photo-card" style="margin-bottom: 28px;">
          ${d.title ? `<h3 class="essay-headline" style="margin-bottom: 14px;">${esc(d.title)}</h3>` : ""}
          <div class="feature-photo-frame ${d.lightSurface ? "feature-photo-frame--diagram" : ""}">
            <img
              src="${esc(d.path)}"
              alt="${esc(d.caption)}"
              class="feature-photo-img"
              data-fallback-initials="${esc(d.initials || "DG")}"
            />
          </div>
          <figcaption class="feature-photo-caption">${esc(d.caption)}</figcaption>
          ${linkHtml}
        </figure>
      `;
    }

    let synonymShowcaseHtml = "";
    if (section.synonymShowcase && section.synonymShowcase.length) {
      synonymShowcaseHtml = `
        <div class="synonym-showcase">
          ${section.synonymShowcase
            .map((entry, idx) => {
              const isReverse = idx % 2 === 1;
              const shapeClass = entry.shape ? `synonym-feature--${esc(entry.shape)}` : "";
              const entryParagraphs = (entry.paragraphs || [])
                .map((p) => `<p>${esc(p)}</p>`)
                .join("");
              return `
                <article class="synonym-feature ${isReverse ? "synonym-feature--reverse" : ""} ${shapeClass}">
                  <figure class="synonym-feature-media">
                    <div class="synonym-photo-frame">
                      <img
                        src="${esc(entry.image.path)}"
                        alt="${esc(entry.image.caption || entry.word)}"
                        class="feature-photo-img"
                        data-fallback-initials="${esc(entry.image.initials || entry.word.slice(0, 2).toUpperCase())}"
                      />
                    </div>
                    ${entry.image.caption ? `<figcaption class="feature-photo-caption">${esc(entry.image.caption)}</figcaption>` : ""}
                  </figure>
                  <div class="synonym-feature-content">
                    <div class="synonym-feature-kicker">
                      <span class="synonym-feature-tradition">${esc(entry.tradition)}</span>
                    </div>
                    <h3 class="synonym-feature-word">${esc(entry.word)}</h3>
                    <div class="synonym-origin-box">
                      <span class="synonym-origin-label">Origin</span>
                      <span class="synonym-origin-text">${esc(entry.origin)}</span>
                    </div>
                    <div class="essay-body synonym-feature-body">
                      ${entryParagraphs}
                    </div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      `;
    }

    let extraPanelsHtml = "";
    if (section.extraPanels && section.extraPanels.length) {
      extraPanelsHtml = section.extraPanels
        .map((panel) => {
          const pHtml = (panel.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("");
          const cHtml = panel.callout
            ? `<div class="essay-callout">${esc(panel.callout)}</div>`
            : "";
          const lHtml = panel.link
            ? panel.link.download
              ? `<div class="resource-links-row"><a href="${esc(panel.link.url)}" download="${esc(panel.link.download)}" class="resource-link">${esc(panel.link.label)} <span aria-hidden="true">&#8595;</span></a></div>`
              : `<div class="resource-links-row"><a href="${esc(panel.link.url)}" target="_blank" rel="noopener noreferrer" class="resource-link">${esc(panel.link.label)} <span aria-hidden="true">&#8599;</span></a></div>`
            : "";
          const imgHtml = panel.image
            ? `
              <figure class="essay-panel-figure">
                <div class="feature-photo-frame ${panel.image.lightSurface ? "feature-photo-frame--diagram" : ""}">
                  <img
                    src="${esc(panel.image.path)}"
                    alt="${esc(panel.image.caption || panel.headline)}"
                    class="feature-photo-img"
                    data-fallback-initials="${esc(panel.image.initials || "PH")}"
                  />
                </div>
                ${panel.image.caption ? `<figcaption class="feature-photo-caption">${esc(panel.image.caption)}</figcaption>` : ""}
              </figure>
            `
            : "";
          return `
            <article class="essay-panel">
              <h3 class="essay-headline">${esc(panel.headline)}</h3>
              <div class="essay-body">${pHtml}</div>
              ${imgHtml}
              ${lHtml}
              ${cHtml}
            </article>
          `;
        })
        .join("");
    }

    let portfolioHtml = "";
    if (section.portfolio) {
      const pf = section.portfolio;
      const reposHtml = (pf.repos || [])
        .map(
          (repo) => `
        <a href="${esc(repo.url)}" target="_blank" rel="noopener noreferrer" class="repo-card">
          <div class="repo-card-top">
            <div class="repo-icon-box">${renderRepoIcon(repo.icon)}</div>
            <span class="repo-lang">${esc(repo.language)}</span>
          </div>
          <h4 class="repo-name">
            <span>${esc(repo.title)}</span>
            <span aria-hidden="true">&#8599;</span>
          </h4>
          <p class="repo-desc">${esc(repo.description)}</p>
        </a>
      `
        )
        .join("");
      portfolioHtml = `
        <section class="portfolio-panel">
          <div class="portfolio-header">
            <div>
              <h3 class="essay-headline" style="margin-bottom: 4px;">${esc(pf.title)}</h3>
              <p class="topic-desc">${esc(pf.subtitle)}</p>
            </div>
            <a href="${esc(pf.githubUrl)}" target="_blank" rel="noopener noreferrer" class="resource-link">
              ${esc(pf.githubLabel)} <span aria-hidden="true">&#8599;</span>
            </a>
          </div>
          <div class="portfolio-grid">${reposHtml}</div>
        </section>
      `;
    }

    const pageDisclaimerHtml = section.disclaimer
      ? `<p class="essay-disclaimer" style="margin-top: 8px; margin-bottom: 24px;">${esc(section.disclaimer)}</p>`
      : "";

    return `
      <article class="essay-panel">
        <h3 class="essay-headline">${esc(section.essay.headline)}</h3>
        <div class="essay-body">
          ${paragraphsHtml}
        </div>
        ${
          section.essay.callout
            ? `<div class="essay-callout">${esc(section.essay.callout)}</div>`
            : ""
        }
        ${
          section.essay.disclaimer
            ? `<p class="essay-disclaimer">${esc(section.essay.disclaimer)}</p>`
            : ""
        }
      </article>
      ${diagramBlockHtml}
      ${synonymShowcaseHtml}
      ${extraPanelsHtml}
      ${portfolioHtml}
      ${builderHtml}
      ${cardsHtml ? `<div class="cards-grid" style="margin-bottom: 28px;">${cardsHtml}</div>` : ""}
      ${experimentHtml}
      ${pageDisclaimerHtml}
    `;
  }

  if (section.layout === "coffee" || section.layout === "profile") {
    const photo = section.featurePhoto;
    const mainBlock = section.roaster || section.overview;
    const specs = section.rig || section.highlights || [];
    const initials = photo.initials || "CG";
    const mainParagraphs = (mainBlock?.paragraphs || [])
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");
    const specsHtml = specs
      .map(
        (spec) => `
        <div class="rig-spec">
          <span class="rig-spec-label">${esc(spec.label)}</span>
          <span class="rig-spec-value">${esc(spec.value)}</span>
          <span class="rig-spec-detail">${esc(spec.detail)}</span>
        </div>
      `
      )
      .join("");

    const renderFeatureFigure = (item, extraStyle = "") =>
      item
        ? `
        <figure class="feature-photo-card" ${extraStyle ? `style="${extraStyle}"` : ""}>
          <div class="feature-photo-frame">
            <img
              src="${esc(item.path)}"
              alt="${esc(item.caption)}"
              class="feature-photo-img"
              data-fallback-initials="${esc(item.initials || "IMG")}"
            />
          </div>
          <figcaption class="feature-photo-caption">${item.captionHtml || esc(item.caption)}</figcaption>
        </figure>
      `
        : "";

    const galleryItems = [
      section.roasterPhoto,
      section.collectionPhoto,
      section.stationPhoto,
      section.funnyPhoto,
      ...(section.extraPhotos || []),
    ].filter(Boolean);
    const stationHtml = galleryItems.length
      ? `<div class="photo-gallery-two">${galleryItems
          .map((item) => renderFeatureFigure(item))
          .join("")}</div>`
      : "";

    const extraCardsHtml = (section.items || [])
      .map(
        (item) => `
      <article class="entry-card">
        <h3 class="entry-title">${esc(item.title)}</h3>
        ${item.subtitle ? `<p class="entry-subtitle">${esc(item.subtitle)}</p>` : ""}
        <p class="entry-body">${esc(item.body)}</p>
      </article>
    `
      )
      .join("");

    function renderArtistGroup(list, heading) {
      if (!list?.length) return "";
      return `
        <div style="margin-top: 32px;">
          ${
            heading
              ? `
            <div class="section-heading-row" style="margin-bottom: 20px;">
              <h3 class="section-heading">${esc(heading.title)}</h3>
              <p class="topic-desc">${esc(heading.subtitle)}</p>
            </div>
          `
              : ""
          }
          ${renderProfileCards(list)}
        </div>
      `;
    }

    const artistsHtml =
      renderArtistGroup(section.artists, section.artistsHeading) +
      renderArtistGroup(section.moreArtists, section.moreArtistsHeading);

    return `
      ${artistsHtml}
      <div class="feature-split" style="${artistsHtml ? "margin-top: 32px;" : ""}">
        <figure class="feature-photo-card">
          <div class="feature-photo-frame">
            <img
              src="${esc(photo.path)}"
              alt="${esc(photo.caption)}"
              class="feature-photo-img"
              data-fallback-initials="${esc(initials)}"
            />
          </div>
          <figcaption class="feature-photo-caption">${photo.captionHtml || esc(photo.caption)}</figcaption>
        </figure>

        <article class="essay-panel" style="margin-bottom: 0;">
          <h3 class="essay-headline">${esc(mainBlock.title)}</h3>
          <div class="essay-body">
            ${mainParagraphs}
          </div>
          ${
            mainBlock.link
              ? `<a href="${esc(mainBlock.link.url)}" target="_blank" rel="noopener noreferrer" class="resource-link">${esc(mainBlock.link.label)} <span aria-hidden="true">&#8599;</span></a>`
              : ""
          }
          <div class="rig-specs">
            ${specsHtml}
          </div>
        </article>
      </div>
      ${stationHtml}
      ${extraCardsHtml ? `<div class="cards-grid" style="margin-top: 24px;">${extraCardsHtml}</div>` : ""}
    `;
  }

  if (section.layout === "synonyms") {
    return `
      <div class="cards-grid cards-grid--two">
        ${section.items
          .map(
            (item) => `
          <article class="synonym-card">
            <div class="synonym-pair">
              <span class="synonym-word">${esc(item.wordA)}</span>
              <span class="synonym-sep">vs.</span>
              <span class="synonym-word">${esc(item.wordB)}</span>
            </div>
            <p class="entry-body">${esc(item.body)}</p>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  if (section.layout === "quotes") {
    return `
      <div class="cards-grid cards-grid--two">
        ${section.items
          .map(
            (item) => `
          <article class="quote-card">
            <blockquote class="quote-text">&ldquo;${esc(item.quote)}&rdquo;</blockquote>
            <div class="quote-author">&mdash; ${esc(item.author)}</div>
            ${item.note ? `<p class="quote-note">${esc(item.note)}</p>` : ""}
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  const gridClass =
    section.layout === "two-col" ? "cards-grid cards-grid--two" : "cards-grid";

  let featuredModelHtml = "";
  if (section.featuredModel) {
    const fm = section.featuredModel;
    const book = fm.book;
    const paragraphsHtml = (fm.paragraphs || [])
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");
    const highlightsHtml = (fm.highlights || [])
      .map(
        (h) => `
        <div class="rig-spec">
          <span class="rig-spec-label">${esc(h.label)}</span>
          <span class="rig-spec-value">${esc(h.value)}</span>
          <span class="rig-spec-detail">${esc(h.detail)}</span>
        </div>
      `
      )
      .join("");

    const diagramHtml = fm.diagram
      ? `
        <figure class="feature-photo-card" style="margin-top: 24px;">
          <div class="feature-photo-frame">
            <img
              src="${esc(fm.diagram.path)}"
              alt="${esc(fm.diagram.caption)}"
              class="feature-photo-img"
              data-fallback-initials="${esc(fm.diagram.initials || "EM")}"
            />
          </div>
          <figcaption class="feature-photo-caption">${esc(fm.diagram.caption)}</figcaption>
        </figure>
      `
      : "";

    featuredModelHtml = `
      <div class="feature-split" style="margin-bottom: 24px;">
        <figure class="book-cover-card">
          <div class="book-cover" role="img" aria-label="${esc(book.title)} by ${esc(book.author)}">
            <div>
              <span class="book-cover-kicker">${esc(book.kicker)}</span>
              <div class="book-cover-rule"></div>
              <h4 class="book-cover-title">${esc(book.title)}</h4>
            </div>
            <div>
              <p class="book-cover-principle">&ldquo;${esc(book.principle)}&rdquo;</p>
              <div class="book-cover-author">${esc(book.author)}</div>
            </div>
          </div>
          <figcaption class="feature-photo-caption" style="text-align: center;">${esc(book.caption)}</figcaption>
        </figure>

        <div>
          <article class="essay-panel" style="margin-bottom: 0;">
            <h3 class="essay-headline">${esc(fm.title)}</h3>
            <div class="essay-body">
              ${paragraphsHtml}
            </div>
            <div class="rig-specs">
              ${highlightsHtml}
            </div>
          </article>
          ${diagramHtml}
        </div>
      </div>
    `;
  }

  return `
    ${featuredModelHtml}
    <div class="${gridClass}">
      ${section.items
        .map(
          (item) => `
        <article class="entry-card">
          <h3 class="entry-title">${esc(item.title)}</h3>
          ${item.subtitle ? `<p class="entry-subtitle">${esc(item.subtitle)}</p>` : ""}
          <p class="entry-body">${esc(item.body)}</p>
        </article>
      `
        )
        .join("")}
    </div>
  `;
}

function renderPillar(pillarId, activeSectionId) {
  const pillar = PILLARS[pillarId];
  let currentSectionId = activeSectionId || pillar.sections[0]?.id;
  if (
    currentSectionId &&
    !pillar.sections.some((s) => s.id === currentSectionId)
  ) {
    const parentAccordion = pillar.sections.find(
      (s) => s.layout === "accordion" && s.rows?.some((r) => r.id === currentSectionId)
    );
    if (parentAccordion) {
      currentSectionId = parentAccordion.id;
    }
  }

  const subnav = `
    <div class="subnav" role="tablist" aria-label="${esc(pillar.title)} sections">
      ${pillar.sections
        .map(
          (s) => `
        <a
          href="#${pillar.id}/${s.id}"
          class="subnav-pill ${currentSectionId === s.id ? "is-active" : ""}"
        >${esc(s.title)}</a>
      `
        )
        .join("")}
    </div>
  `;

  const visibleSections = pillar.sections.filter(
    (s) => s.id === currentSectionId
  );

  const sectionsHtml = visibleSections
    .map(
      (section) => `
      <section class="topic-section" id="section-${section.id}">
        <div class="topic-header">
          <h2 class="topic-title">${esc(section.title)}</h2>
          <p class="topic-desc">${esc(section.description)}</p>
        </div>
        ${renderProvenanceBadge(section.authoredBy)}
        ${renderSectionBody(section)}
      </section>
    `
    )
    .join("");

  return `
    <div class="view-enter">
      <header class="pillar-header">
        <h1 class="pillar-title">${esc(pillar.title)}</h1>
        <p class="pillar-intro">${esc(pillar.intro)}</p>
        ${subnav}
      </header>

      <div class="pillar-sections">
        ${sectionsHtml}
      </div>
    </div>
  `;
}

function bindImageFallbacks() {
  document.querySelectorAll(".mentor-photo").forEach((img) => {
    img.addEventListener("error", () => {
      const initials = document.createElement("span");
      initials.className = "mentor-initials";
      initials.textContent = img.dataset.initials || "";
      img.replaceWith(initials);
    });
  });

  document.querySelectorAll("[data-fallback-initials]").forEach((img) => {
    img.addEventListener("error", () => {
      const placeholder = document.createElement("div");
      placeholder.className = "portrait-placeholder";
      placeholder.innerHTML = `<div class="portrait-initials">${esc(img.dataset.fallbackInitials || "CG")}</div>`;
      img.replaceWith(placeholder);
    });
  });

  document
    .querySelectorAll(".portrait-img, .feature-photo-img, .mentor-photo")
    .forEach((img) => {
      img.addEventListener("click", () => {
        if (!img.complete || img.naturalWidth === 0) return;
        const caption =
          img.closest("figure")?.querySelector("figcaption")?.textContent?.trim() ||
          img.alt ||
          "";
        openLightbox(img.currentSrc || img.src, caption);
      });
    });
}

function render() {
  if (!appEl) return;
  const { tab, section } = getRoute();
  updateNavAndTheme(tab);

  if (tab === "home") {
    appEl.innerHTML = renderHome();
  } else {
    appEl.innerHTML = renderPillar(tab, section);
  }

  bindImageFallbacks();
  if (section) {
    const nestedRow = document.getElementById(`model-${section}`);
    if (nestedRow && nestedRow.tagName === "DETAILS") {
      nestedRow.open = true;
    }
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* ==========================================================================
   Boot
   ========================================================================== */

window.addEventListener("hashchange", render);
render();
