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
    const validSection = PILLARS[tab].sections.some((s) => s.id === section)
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

function renderProfileCards(list) {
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
            <div class="mentor-photo-wrap">
              <img
                src="${esc(person.photo)}"
                alt="${esc(person.name)}"
                class="mentor-photo"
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
            const paragraphsHtml = (row.paragraphs || [])
              .map((p) => `<p>${esc(p)}</p>`)
              .join("");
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

            const textPanel = `
              <article class="essay-panel">
                <div class="essay-body">
                  ${paragraphsHtml}
                </div>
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

    let extraPanelsHtml = "";
    if (section.extraPanels && section.extraPanels.length) {
      extraPanelsHtml = section.extraPanels
        .map((panel) => {
          const pHtml = (panel.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("");
          const cHtml = panel.callout
            ? `<div class="essay-callout">${esc(panel.callout)}</div>`
            : "";
          return `
            <article class="essay-panel">
              <h3 class="essay-headline">${esc(panel.headline)}</h3>
              <div class="essay-body">${pHtml}</div>
              ${cHtml}
            </article>
          `;
        })
        .join("");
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
      ${extraPanelsHtml}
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

    const funny = section.funnyPhoto;
    const funnyHtml = funny
      ? `
        <figure class="feature-photo-card" style="margin-top: 24px;">
          <div class="feature-photo-frame">
            <img
              src="${esc(funny.path)}"
              alt="${esc(funny.caption)}"
              class="feature-photo-img"
              data-fallback-initials="${esc(funny.initials || "IMG")}"
            />
          </div>
          <figcaption class="feature-photo-caption">${esc(funny.caption)}</figcaption>
        </figure>
      `
      : "";

    const station = section.stationPhoto;
    let stationHtml = "";
    if (station) {
      stationHtml = `
        <div class="photo-gallery-two">
          <figure class="feature-photo-card">
            <div class="feature-photo-frame">
              <img
                src="${esc(station.path)}"
                alt="${esc(station.caption)}"
                class="feature-photo-img"
                data-fallback-initials="${esc(station.initials || "RIG")}"
              />
            </div>
            <figcaption class="feature-photo-caption">${esc(station.caption)}</figcaption>
          </figure>
          ${funny ? funnyHtml.replace('style="margin-top: 24px;"', "") : ""}
        </div>
      `;
    }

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
          <figcaption class="feature-photo-caption">${esc(photo.caption)}</figcaption>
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
  const currentSectionId = activeSectionId || pillar.sections[0]?.id;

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
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* ==========================================================================
   Boot
   ========================================================================== */

window.addEventListener("hashchange", render);
render();
