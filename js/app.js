import { AUTHORSHIP, SITE, PILLARS, PILLAR_ORDER } from "../data/content.js";

const appEl = document.getElementById("app");
const photoUploadInput = document.getElementById("photoUploadInput");
const footerYear = document.getElementById("footerYear");

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

/* ==========================================================================
   Portrait Resolution (assets/craig.jpg OR local browser preview)
   ========================================================================== */

const PHOTO_PREVIEW_KEY = "cg_photo_preview";
const MENTOR_PHOTO_PREFIX = "cg_mentor_photo_";
const FEATURE_PHOTO_PREFIX = "cg_feature_photo_";
let resolvedPhotoSrc = localStorage.getItem(PHOTO_PREVIEW_KEY) || null;
let activeUploadTarget = { type: "hero", slug: null };

function checkAssetPhoto(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function resolvePortrait() {
  const assetOk = await checkAssetPhoto(SITE.photoPath);
  if (assetOk) {
    resolvedPhotoSrc = assetOk;
    if (getRoute().tab === "home") {
      render();
    }
  }
}

function handlePhotoFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = reader.result;
    if (activeUploadTarget.type === "mentor" && activeUploadTarget.slug) {
      try {
        localStorage.setItem(
          MENTOR_PHOTO_PREFIX + activeUploadTarget.slug,
          dataUrl
        );
      } catch {
        // Ignore storage quota errors
      }
      render();
      return;
    }

    if (activeUploadTarget.type === "feature" && activeUploadTarget.slug) {
      try {
        localStorage.setItem(
          FEATURE_PHOTO_PREFIX + activeUploadTarget.slug,
          dataUrl
        );
      } catch {
        // Ignore storage quota errors
      }
      render();
      return;
    }

    resolvedPhotoSrc = dataUrl;
    try {
      localStorage.setItem(PHOTO_PREVIEW_KEY, resolvedPhotoSrc);
    } catch {
      // Ignore quota errors for very large images; still preview in memory
    }
    if (getRoute().tab === "home") {
      render();
    }
  };
  reader.readAsDataURL(file);
}

photoUploadInput?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  handlePhotoFile(file);
  e.target.value = "";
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
  const cls =
    info.type === "human"
      ? "provenance-badge provenance-badge--human"
      : "provenance-badge";
  return `
    <div class="provenance-row">
      <span class="${cls}">
        <span class="provenance-dot" aria-hidden="true"></span>
        ${esc(info.label)}
      </span>
    </div>
  `;
}

/* ==========================================================================
   Renderers
   ========================================================================== */

function renderHome() {
  const portraitInner = resolvedPhotoSrc
    ? `
      <img src="${resolvedPhotoSrc}" alt="${esc(SITE.name)}" class="portrait-img" />
      <button type="button" class="portrait-overlay-btn" id="changePhotoBtn">Change photo</button>
    `
    : `
      <div class="portrait-placeholder">
        <div class="portrait-initials">CG</div>
        <p class="portrait-hint">Add your photo at <code>assets/craig.jpg</code> or preview one right now.</p>
        <button type="button" class="portrait-upload-btn" id="uploadPhotoBtn">
          <span>+ Upload Photo</span>
        </button>
      </div>
    `;

  const summaryHtml = (SITE.heroSummary || [])
    .map(
      (item) =>
        `<p><strong>${esc(item.label)}:</strong> ${esc(item.text)}</p>`
    )
    .join("");

  const pillarCards = PILLAR_ORDER.map((key) => {
    const p = PILLARS[key];
    const pills = p.sections
      .map(
        (s) =>
          `<a class="pillar-pill" href="#${p.id}/${s.id}">${esc(s.title)}</a>`
      )
      .join("");

    return `
      <article class="pillar-card">
        <div>
          <a href="#${p.id}">
            <div class="pillar-card-top">
              <span class="pillar-index">${p.index}</span>
              <span class="pillar-arrow" aria-hidden="true">&#8599;</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
          </a>
        </div>
        <div class="pillar-pills">${pills}</div>
      </article>
    `;
  }).join("");

  return `
    <div class="view-enter">
      <section class="hero" aria-label="Introduction">
        <div class="portrait-column">
          <div class="portrait-frame" id="portraitFrame">
            ${portraitInner}
          </div>
          ${
            !resolvedPhotoSrc
              ? `<p class="portrait-caption">Drag &amp; drop your photo here to preview</p>`
              : ""
          }
        </div>

        <div class="hero-content">
          <p class="eyebrow">${esc(SITE.tagline)}</p>
          <h1 class="hero-title">${esc(SITE.name)}</h1>
          ${renderProvenanceBadge(SITE.authoredBy)}
          <p class="hero-lead">${esc(SITE.heroLead)}</p>
          <div class="hero-paragraphs">
            ${summaryHtml}
          </div>
          <div class="hero-actions">
            <a href="#mind" class="btn btn-primary">Explore Mind</a>
            <a href="#body" class="btn btn-ghost">Body</a>
            <a href="#spirit" class="btn btn-ghost">Spirit</a>
            <a href="#interests" class="btn btn-ghost">Interests</a>
          </div>
        </div>
      </section>

      <section class="pillars-section" aria-label="Three Pillars">
        <div class="section-heading-row">
          <h2 class="section-heading">Explore the Site</h2>
          <p class="section-subheading">Select a tab or jump directly to any section</p>
        </div>
        <div class="pillars-grid">
          ${pillarCards}
        </div>
      </section>
    </div>
  `;
}

function renderSectionBody(section) {
  if (section.layout === "mentors") {
    return `
      <div class="mentors-list">
        ${section.items
          .map((mentor) => {
            const cachedPreview = localStorage.getItem(
              MENTOR_PHOTO_PREFIX + mentor.slug
            );
            const imgSrc = cachedPreview || mentor.photo;
            const creditHtml =
              !cachedPreview && mentor.credit
                ? `<p class="mentor-credit"><a href="${esc(mentor.credit.url)}" target="_blank" rel="noopener noreferrer">${esc(mentor.credit.license)}</a></p>`
                : "";
            return `
          <article class="mentor-card" data-mentor="${esc(mentor.slug)}">
            <div class="mentor-photo-col">
              <div class="mentor-photo-wrap">
                <img
                  src="${esc(imgSrc)}"
                  alt="${esc(mentor.name)}"
                  class="mentor-photo"
                  data-initials="${esc(mentor.initials)}"
                />
                <button
                  type="button"
                  class="mentor-photo-btn"
                  data-upload-mentor="${esc(mentor.slug)}"
                  title="Preview a photo for ${esc(mentor.name)} (or save to ${esc(mentor.photo)})"
                >Photo</button>
              </div>
              ${creditHtml}
            </div>
            <div class="mentor-content">
              <div class="entry-meta">
                <span class="entry-tag">${esc(mentor.tag)}</span>
              </div>
              <h3 class="mentor-name">${esc(mentor.name)}</h3>
              <p class="mentor-role">${esc(mentor.role)}</p>
              <p class="mentor-bio">${esc(mentor.body)}</p>
            </div>
          </article>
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
        <div class="entry-meta">
          ${item.tag ? `<span class="entry-tag">${esc(item.tag)}</span>` : ""}
        </div>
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
      const cachedExp = localStorage.getItem(FEATURE_PHOTO_PREFIX + exp.slug);
      const expSrc = cachedExp || exp.path;
      const expParagraphs = (exp.paragraphs || [])
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
      experimentHtml = `
        <div class="feature-split" style="margin-bottom: 24px;">
          <figure class="feature-photo-card">
            <div class="feature-photo-frame" data-feature-frame="${esc(exp.slug)}">
              <img
                src="${esc(expSrc)}"
                alt="${esc(exp.caption)}"
                class="feature-photo-img"
                data-feature-slug="${esc(exp.slug)}"
                data-feature-path="${esc(exp.path)}"
                data-feature-initials="${esc(exp.initials || "AI")}"
              />
              <button
                type="button"
                class="portrait-overlay-btn"
                data-upload-feature="${esc(exp.slug)}"
              >Change photo</button>
            </div>
            <figcaption class="feature-photo-caption">${esc(exp.caption)}</figcaption>
          </figure>

          <article class="essay-panel" style="margin-bottom: 0;">
            <div class="entry-meta" style="margin-bottom: 12px;">
              <span class="entry-tag">${esc(exp.tag)}</span>
            </div>
            <h3 class="essay-headline">${esc(exp.title)}</h3>
            <div class="essay-body">
              ${expParagraphs}
            </div>
          </article>
        </div>
      `;
    }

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
      </article>
      ${experimentHtml}
      ${cardsHtml ? `<div class="cards-grid">${cardsHtml}</div>` : ""}
    `;
  }

  if (section.layout === "coffee" || section.layout === "profile") {
    const photo = section.featurePhoto;
    const cachedFeature = localStorage.getItem(
      FEATURE_PHOTO_PREFIX + photo.slug
    );
    const photoSrc = cachedFeature || photo.path;
    const mainBlock = section.roaster || section.overview;
    const specs = section.rig || section.highlights || [];
    const initials = photo.initials || "SF";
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

    const station = section.stationPhoto;
    let stationHtml = "";
    if (station) {
      const cachedStation = localStorage.getItem(
        FEATURE_PHOTO_PREFIX + station.slug
      );
      const stationSrc = cachedStation || station.path;
      stationHtml = `
        <div class="feature-split" style="margin-top: 24px;">
          <figure class="feature-photo-card">
            <div class="feature-photo-frame" data-feature-frame="${esc(station.slug)}">
              <img
                src="${esc(stationSrc)}"
                alt="${esc(station.caption)}"
                class="feature-photo-img"
                data-feature-slug="${esc(station.slug)}"
                data-feature-path="${esc(station.path)}"
                data-feature-initials="${esc(station.initials || "IMG")}"
              />
              <button
                type="button"
                class="portrait-overlay-btn"
                data-upload-feature="${esc(station.slug)}"
              >Change photo</button>
            </div>
            <figcaption class="feature-photo-caption">${esc(station.caption)}</figcaption>
          </figure>

          <article class="essay-panel" style="margin-bottom: 0;">
            <div class="entry-meta" style="margin-bottom: 12px;">
              <span class="entry-tag">Home Setup</span>
            </div>
            <h3 class="essay-headline">${esc(station.title)}</h3>
            <div class="essay-body">
              <p>${esc(station.caption)}</p>
            </div>
          </article>
        </div>
      `;
    }

    const extraCardsHtml = (section.items || [])
      .map(
        (item) => `
      <article class="entry-card">
        <div class="entry-meta">
          ${item.tag ? `<span class="entry-tag">${esc(item.tag)}</span>` : ""}
        </div>
        <h3 class="entry-title">${esc(item.title)}</h3>
        ${item.subtitle ? `<p class="entry-subtitle">${esc(item.subtitle)}</p>` : ""}
        <p class="entry-body">${esc(item.body)}</p>
      </article>
    `
      )
      .join("");

    function renderArtistGroup(list, heading) {
      if (!list?.length) return "";
      const cards = list
        .map((artist) => {
          const cachedPreview = localStorage.getItem(
            MENTOR_PHOTO_PREFIX + artist.slug
          );
          const imgSrc = cachedPreview || artist.photo;
          const isExternal = artist.credit?.url?.startsWith("http");
          const creditHtml =
            !cachedPreview && artist.credit
              ? isExternal
                ? `<p class="mentor-credit"><a href="${esc(artist.credit.url)}" target="_blank" rel="noopener noreferrer">${esc(artist.credit.license)}</a></p>`
                : `<p class="mentor-credit">${esc(artist.credit.license)}</p>`
              : "";
          return `
          <article class="mentor-card" data-mentor="${esc(artist.slug)}">
            <div class="mentor-photo-col">
              <div class="mentor-photo-wrap">
                <img
                  src="${esc(imgSrc)}"
                  alt="${esc(artist.name)}"
                  class="mentor-photo"
                  data-initials="${esc(artist.initials)}"
                />
                <button
                  type="button"
                  class="mentor-photo-btn"
                  data-upload-mentor="${esc(artist.slug)}"
                  title="Preview a photo for ${esc(artist.name)}"
                >Photo</button>
              </div>
              ${creditHtml}
            </div>
            <div class="mentor-content">
              <div class="entry-meta">
                <span class="entry-tag">${esc(artist.tag)}</span>
              </div>
              <h3 class="mentor-name">${esc(artist.name)}</h3>
              <p class="mentor-role">${esc(artist.role)}</p>
              <p class="mentor-bio">${esc(artist.body)}</p>
            </div>
          </article>
        `;
        })
        .join("");

      return `
        <div style="margin-top: 32px;">
          ${
            heading
              ? `
            <div class="section-heading-row" style="margin-bottom: 20px;">
              <div>
                <p class="topic-kicker">${esc(heading.kicker)}</p>
                <h3 class="section-heading">${esc(heading.title)}</h3>
              </div>
              <p class="topic-desc">${esc(heading.subtitle)}</p>
            </div>
          `
              : ""
          }
          <div class="mentors-list">
            ${cards}
          </div>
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
          <div class="feature-photo-frame" data-feature-frame="${esc(photo.slug)}">
            <img
              src="${esc(photoSrc)}"
              alt="${esc(photo.caption)}"
              class="feature-photo-img"
              data-feature-slug="${esc(photo.slug)}"
              data-feature-path="${esc(photo.path)}"
              data-feature-initials="${esc(initials)}"
            />
            <button
              type="button"
              class="portrait-overlay-btn"
              data-upload-feature="${esc(photo.slug)}"
            >Change photo</button>
          </div>
          <figcaption class="feature-photo-caption">${esc(photo.caption)}</figcaption>
        </figure>

        <article class="essay-panel" style="margin-bottom: 0;">
          <div class="entry-meta" style="margin-bottom: 12px;">
            <span class="entry-tag">${esc(mainBlock.tag)}</span>
          </div>
          <h3 class="essay-headline">${esc(mainBlock.title)}</h3>
          <div class="essay-body">
            ${mainParagraphs}
          </div>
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

        <article class="essay-panel" style="margin-bottom: 0;">
          <div class="entry-meta" style="margin-bottom: 12px;">
            <span class="entry-tag">${esc(fm.tag)}</span>
          </div>
          <h3 class="essay-headline">${esc(fm.title)}</h3>
          <div class="essay-body">
            ${paragraphsHtml}
          </div>
          <div class="rig-specs">
            ${highlightsHtml}
          </div>
        </article>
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
          <div class="entry-meta">
            ${item.tag ? `<span class="entry-tag">${esc(item.tag)}</span>` : ""}
            ${item.num ? `<span class="entry-num">${esc(item.num)}</span>` : ""}
          </div>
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

  const subnav = `
    <div class="subnav" role="tablist" aria-label="${esc(pillar.title)} sections">
      <a href="#${pillar.id}" class="subnav-pill ${!activeSectionId ? "is-active" : ""}">
        All ${esc(pillar.title)}
      </a>
      ${pillar.sections
        .map(
          (s) => `
        <a
          href="#${pillar.id}/${s.id}"
          class="subnav-pill ${activeSectionId === s.id ? "is-active" : ""}"
        >${esc(s.title)}</a>
      `
        )
        .join("")}
    </div>
  `;

  const visibleSections = activeSectionId
    ? pillar.sections.filter((s) => s.id === activeSectionId)
    : pillar.sections;

  const sectionsHtml = visibleSections
    .map(
      (section) => `
      <section class="topic-section" id="section-${section.id}">
        <div class="topic-header">
          <div>
            <p class="topic-kicker">${esc(pillar.title)} &middot; 0${
              pillar.sections.findIndex((s) => s.id === section.id) + 1
            }</p>
            <h2 class="topic-title">${esc(section.title)}</h2>
          </div>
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
        <p class="eyebrow">Pillar ${pillar.index}</p>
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

function bindHomeInteractions() {
  const uploadBtn = document.getElementById("uploadPhotoBtn");
  const changeBtn = document.getElementById("changePhotoBtn");
  const frame = document.getElementById("portraitFrame");

  uploadBtn?.addEventListener("click", () => {
    activeUploadTarget = { type: "hero", slug: null };
    photoUploadInput?.click();
  });
  changeBtn?.addEventListener("click", () => {
    activeUploadTarget = { type: "hero", slug: null };
    photoUploadInput?.click();
  });

  if (frame) {
    frame.addEventListener("dragover", (e) => {
      e.preventDefault();
      frame.classList.add("is-dragover");
    });
    frame.addEventListener("dragleave", () => {
      frame.classList.remove("is-dragover");
    });
    frame.addEventListener("drop", (e) => {
      e.preventDefault();
      frame.classList.remove("is-dragover");
      activeUploadTarget = { type: "hero", slug: null };
      const file = e.dataTransfer?.files?.[0];
      handlePhotoFile(file);
    });
  }
}

function bindMentorInteractions() {
  document.querySelectorAll(".mentor-photo").forEach((img) => {
    img.addEventListener("error", () => {
      const wrap = img.parentElement;
      if (!wrap) return;
      const initials = document.createElement("span");
      initials.className = "mentor-initials";
      initials.textContent = img.dataset.initials || "";
      img.replaceWith(initials);
    });
  });

  document.querySelectorAll("[data-upload-mentor]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeUploadTarget = {
        type: "mentor",
        slug: btn.dataset.uploadMentor,
      };
      photoUploadInput?.click();
    });
  });

  document.querySelectorAll(".feature-photo-img").forEach((img) => {
    img.addEventListener("error", () => {
      const wrap = img.parentElement;
      if (!wrap) return;
      const slug = img.dataset.featureSlug;
      const path = img.dataset.featurePath;
      const badgeText = img.dataset.featureInitials || "IMG";
      const placeholder = document.createElement("div");
      placeholder.className = "portrait-placeholder";
      placeholder.innerHTML = `
        <div class="portrait-initials" style="font-size: 18px;">${esc(badgeText)}</div>
        <p class="portrait-hint">Save photo at <code>${esc(path)}</code> or preview it now.</p>
        <button type="button" class="portrait-upload-btn" data-upload-feature="${esc(slug)}">+ Upload Photo</button>
      `;
      img.replaceWith(placeholder);
      placeholder
        .querySelector("[data-upload-feature]")
        ?.addEventListener("click", () => {
          activeUploadTarget = { type: "feature", slug };
          photoUploadInput?.click();
        });
    });
  });

  document.querySelectorAll("[data-upload-feature]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeUploadTarget = {
        type: "feature",
        slug: btn.dataset.uploadFeature,
      };
      photoUploadInput?.click();
    });
  });
}

function render() {
  if (!appEl) return;
  const { tab, section } = getRoute();
  updateNavAndTheme(tab);

  if (tab === "home") {
    appEl.innerHTML = renderHome();
    bindHomeInteractions();
  } else {
    appEl.innerHTML = renderPillar(tab, section);
    bindMentorInteractions();
  }

  window.scrollTo({ top: 0, behavior: "instant" });
}

/* ==========================================================================
   Boot — render immediately, then check for assets/craig.jpg
   ========================================================================== */

window.addEventListener("hashchange", render);
render();
resolvePortrait();
