import { loadNotionData } from "./notion-data.js";

function displayDate(value) {
  const text = (value || "").trim();
  if (!text || /^[—–-]+$/.test(text)) return "";
  return text;
}

function renderEntry(item) {
  const description = `<span class="research-entry__description">${escapeHtml(item.description || "")}</span>`;
  const person = escapeHtml(item.person || "");
  const date = escapeHtml(displayDate(item.date));

  return `<li>
            <a class="research-entry" href="${escapeAttr(item.href || "#")}" rel="noopener noreferrer">
              <span class="research-entry__title">${escapeHtml(item.title)}</span>
              ${description}
              <span class="research-entry__person">${person}</span>
              <span class="research-entry__date">${date}</span>
            </a>
          </li>`;
}

function renderSections(sections) {
  return sections
    .map((section) => {
      const links = section.items.map(renderEntry).join("\n          ");

      const blurb = section.blurb
        ? `<p class="section-blurb">${escapeHtml(section.blurb)}</p>`
        : "";

      return `<section class="research-section" id="${escapeAttr(section.id)}">
        <div class="research-section__intro">
          <h2 class="section-heading">${escapeHtml(section.type)}</h2>
          ${blurb}
        </div>
        <ul class="research-links">
          ${links}
        </ul>
      </section>`;
    })
    .join("\n\n      ");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("'", "&#39;");
}

async function initLibrary() {
  const root = document.getElementById("library-root");
  if (!root) return;

  try {
    const data = await loadNotionData("library", "/library.json");
    if (!data.sections?.length) {
      root.innerHTML = '<p class="library-empty">No library entries yet.</p>';
      return;
    }

    root.innerHTML = renderSections(data.sections);
    root.setAttribute("aria-busy", "false");
  } catch (error) {
    console.error("Failed to load library", error);
    root.innerHTML =
      '<p class="library-empty">Library could not be loaded. Try again later.</p>';
    root.setAttribute("aria-busy", "false");
  }
}

if (document.getElementById("library-root")) {
  initLibrary();
}