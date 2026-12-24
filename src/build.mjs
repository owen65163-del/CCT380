import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { official, pages } from "./content.mjs";

const output = fileURLToPath(new URL("../", import.meta.url));
const byId = new Map(pages.map(page => [page.id, page]));
const childrenOf = id => pages.filter(page => page.parent === id);
const siteTitle = byId.get("home").title;
const file = id => id === "home" ? "index.html" : id + ".html";
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function trail(page) {
  const ancestors = [];
  let current = page;
  while (current.parent) {
    current = byId.get(current.parent);
    ancestors.unshift(current);
  }
  return ancestors;
}

function header(page) {
  const branch = trail(page)[1]?.id ?? page.id;
  const menuLinks = childrenOf("home").map(destination => {
    const currentPage = page.id === destination.id ? ' aria-current="page"' : "";
    const active = branch === destination.id ? " data-active" : "";
    return `<li><a href="${file(destination.id)}"${active}${currentPage}>${escape(destination.title)}</a></li>`;
  }).join("\n          ");

  return `<header class="site-header">
    <div class="city-bar">
      <div class="shell">
        <a class="city-brand" href="${escape(official.city)}" aria-label="City of Mississauga official website">Mississauga</a>
      </div>
    </div>
    <div class="shell header-inner">
      <a href="index.html" class="brand"${page.id === "home" ? ' aria-current="page"' : ""}>
        <img src="${escape(official.recreationWordmark)}" width="283" height="27" alt="${escape(siteTitle)}">
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-navigation" hidden>Menu</button>
      <nav class="main-nav" id="main-navigation" aria-label="Main navigation">
        <ul>
          ${menuLinks}
        </ul>
      </nav>
    </div>
  </header>`;
}

function breadcrumb(page) {
  const crumbs = trail(page).map(ancestor => `<li><a href="${file(ancestor.id)}">${ancestor.id === "home" ? "Home" : escape(ancestor.title)}</a></li>`);
  crumbs.push(`<li aria-current="page">${escape(page.title)}</li>`);
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${crumbs.join("")}</ol></nav>`;
}

function action([title, href], variant = "") {
  return `<a class="button${variant ? " " + variant : ""}" href="${escape(href)}">${escape(title)}</a>`;
}

function picture(photo, {lazy = false, decorative = false} = {}) {
  const attrs = lazy ? ' loading="lazy"' : ' fetchpriority="high"';
  const dimensions = photo.dimensions ? ` width="${photo.dimensions[0]}" height="${photo.dimensions[1]}"` : "";
  return `<img src="${escape(photo.src)}" alt="${decorative ? "" : escape(photo.alt)}"${dimensions}${attrs} decoding="async">`;
}

function figure(photo, cssClass) {
  return `<figure class="${cssClass}">
        ${picture(photo)}
        <figcaption class="photo-credit">Photo © <a href="${escape(photo.source)}">City of Mississauga</a></figcaption>
      </figure>`;
}

function pageCard(page, modifiers = {}) {
  const {thumbnail = false, short = false, search = false} = modifiers;
  const img = thumbnail ? `<div class="thumb">${picture(page.photo, {lazy:true, decorative:true})}</div>` : "";
  const description = short ? "" : `<p>${escape(page.summary)}</p>`;
  const keywords = {
    arenas: "skate skating ice rink hockey",
    "community-centres": "community center gym recreation",
    "fitness-centres": "fitness center gym exercise",
    "golf-courses": "golf tee driving range",
    "heritage-halls": "historic hall venue rental",
    "outdoor-pools": "outdoor swimming water aquatic",
    "indoor-pools": "indoor swimming water lane aquatic"
  };
  const searchable = search ? ` data-facility-type="${escape(keywords[page.id] ?? "")}"` : "";
  return `<a class="${thumbnail ? "home-card" : "destination"}" href="${file(page.id)}"${searchable}>
          ${img}<div class="card-copy"><h3>${escape(page.title)}</h3>${description}</div>
        </a>`;
}

function cards(destinations, options = {}) {
  return `<div class="${options.thumbnail ? "home-categories" : "destination-grid"}">
        ${destinations.map(page => pageCard(page, options)).join("\n        ")}
      </div>`;
}

function related(info, banner = false) {
  const destinations = info.links.map(id => byId.get(id));
  return `<aside class="${banner ? "callout" : "related"}" aria-labelledby="related-heading">
      <div>
        <h2 class="section-title" id="related-heading">${escape(info.heading)}</h2>
        ${info.intro ? `<p>${escape(info.intro)}</p>` : ""}
      </div>
      ${cards(destinations, {short:true})}
    </aside>`;
}

function homePage(page) {
  return `<main id="content" class="shell home-main" tabindex="-1">
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-copy">
        <h1 id="page-title">Recreation <span>and Sports</span></h1>
        <p>${escape(page.intro)}</p>
        <div class="hero-actions">
          ${action(["Explore activities", file("programs-and-activities")], "button-primary")}
          ${action(["Find a facility", file("find-a-facility")], "button-secondary")}
        </div>
      </div>
      ${figure(page.photo, "hero-media")}
    </section>
    <section class="section-block home-links" aria-labelledby="explore-heading">
      <h2 id="explore-heading" class="section-title">Explore recreation</h2>
      ${cards(childrenOf(page.id), {thumbnail:true})}
    </section>
  </main>`;
}

function catalog(page) {
  const destinations = childrenOf(page.id);
  const filter = page.searchable ? `<div class="catalog-search" hidden>
        <label for="facility-filter">Filter facility types</label>
        <input type="search" id="facility-filter" placeholder="Try pool, gym, or ice rink" autocomplete="off" aria-describedby="facility-count">
        <p class="catalog-status" id="facility-count" role="status">${destinations.length} facility types</p>
      </div>` : "";
  return `<section class="section-block" aria-labelledby="content-heading">
      <h2 id="content-heading" class="section-title">${escape(page.section)}</h2>
      ${filter}
      ${cards(destinations, {search:page.searchable})}
      ${page.searchable ? '<p class="empty-state" id="facility-empty" hidden>No facility types match. Try a different word.</p>' : ""}
      ${page.related ? related(page.related, true) : ""}
    </section>`;
}

function detailList(page) {
  return page.details.map(item => {
    const heading = item.url ? `<a href="${escape(item.url)}">${escape(item.title)}</a>` : escape(item.title);
    return `<div class="info-item"><h3>${heading}</h3><p>${escape(item.text)}</p></div>`;
  }).join("\n        ");
}

function details(page) {
  const destinations = childrenOf(page.id);
  return `<div class="section-block content-columns">
      <section class="info-panel" aria-labelledby="content-heading">
        <h2 id="content-heading" class="section-title">${escape(page.section)}</h2>
        ${destinations.length ? cards(destinations) : ""}
        ${detailList(page)}
        <div class="panel-action">${action(page.action)}</div>
      </section>
      ${page.related ? related(page.related) : ""}
    </div>`;
}

function innerPage(page) {
  return `<main id="content" class="shell page-main" tabindex="-1">
    ${breadcrumb(page)}
    <section class="cover" aria-labelledby="page-title">
      <div class="cover-copy">
        <h1 id="page-title">${escape(page.title)}</h1>
        <p>${escape(page.intro)}</p>
      </div>
      ${figure(page.photo, "cover-media")}
    </section>
    ${page.type === "catalog" ? catalog(page) : details(page)}
  </main>`;
}

function footer(page) {
  const links = page.id === "home"
    ? [["Official recreation website", official.recreation], ["Contact recreation services", official.contact], ["Photo terms", official.terms]]
    : [["Official page", page.source], ["Contact recreation services", official.contact], ["Photo terms", official.terms]];
  return `<footer class="site-footer">
    <div class="shell footer-inner">
      <div>
        <p class="footer-title">${siteTitle}</p>
        <p class="footer-note">Website design study · Photos © <a href="${escape(official.recreation)}">www.mississauga.ca</a></p>
      </div>
      <ul class="footer-links">${links.map(([name, href]) => `<li><a href="${escape(href)}">${escape(name)}</a></li>`).join("")}</ul>
    </div>
  </footer>`;
}

function document(page) {
  const home = page.id === "home";
  return `<!doctype html>
<html lang="en-CA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(page.intro)}">
  <meta name="theme-color" content="#0077c8">
  <title>${escape(home ? siteTitle + " | Mississauga" : page.title + " | " + siteTitle)}</title>
  <link rel="stylesheet" href="styles.css">
  <script src="site.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#content">Skip to content</a>
  ${header(page)}
  ${home ? homePage(page) : innerPage(page)}
  ${footer(page)}
</body>
</html>
`;
}

await mkdir(output, {recursive:true});
await Promise.all(pages.map(page => writeFile(join(output, file(page.id)), document(page), "utf8")));
console.log(`Built ${pages.length} HTML pages.`);
