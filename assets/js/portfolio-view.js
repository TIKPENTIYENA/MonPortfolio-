import { safeHttps } from "./validation.js";

const $ = (selector, root = document) => root.querySelector(selector);
const create = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};
function appendText(parent, tag, className, text) {
  const child = create(tag, className, text || "");
  parent.append(child);
  return child;
}
let filterCategory = "Tous";

function makeExternalLink(label, url) {
  if (!safeHttps(url)) return null;
  const link = create("a", "", label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function setVisibleText(selector, value) {
  const element = $(selector);
  element.textContent = value || "";
}

function renderProfile(data) {
  const profile = data.profile;
  document.title = `${profile.name} | ${profile.title.split("|")[0].trim()}`;
  $('meta[name="description"]').content = `${profile.name}, ${profile.title}. ${profile.headline}`;
  setVisibleText("#wordmark", profile.name);
  setVisibleText("#hero-name", profile.name);
  setVisibleText("#hero-title", profile.title);
  setVisibleText("#hero-headline", profile.headline);
  setVisibleText("#profile-bio", profile.bio);
  setVisibleText("#profile-bio-lead", profile.bio.split(/[.!?]\s/)[0] + ".");
  setVisibleText("#contact-email", profile.email);
  const photo = $("#profile-photo");
  const portrait = $("#profile-photo-frame");
  if (profile.photoDataUrl) {
    photo.src = profile.photoDataUrl;
    photo.hidden = false;
    portrait.classList.remove("is-empty");
    portrait.removeAttribute("role");
    portrait.removeAttribute("aria-label");
  } else {
    photo.removeAttribute("src");
    photo.hidden = true;
    portrait.classList.add("is-empty");
    portrait.setAttribute("role", "img");
    portrait.setAttribute("aria-label", "Emplacement réservé à la photo de profil");
  }
  const links = $("#contact-links");
  links.replaceChildren();
  for (const [label, url] of [["GitHub", profile.github], ["LinkedIn", profile.linkedin]]) {
    const link = url && makeExternalLink(label, url);
    if (link) links.append(link);
  }
}

function renderSkills(data) {
  const root = $("#skills-list");
  root.replaceChildren();
  const categories = [...new Set(data.skills.map((skill) => skill.category))];
  for (const category of categories) {
    const group = create("section", "skill-group");
    appendText(group, "h3", "skill-category", category);
    const levels = create("div", "skill-levels");
    for (const [level, label, className] of [["solid", "Maîtrisé", ""], ["learning", "En progression", "learning"]]) {
      const names = data.skills.filter((skill) => skill.category === category && skill.level === level).map((skill) => skill.name);
      if (!names.length) continue;
      const line = create("p", `skill-level ${className}`);
      appendText(line, "strong", "", label);
      line.append(document.createTextNode(names.join(", ")));
      levels.append(line);
    }
    group.append(levels);
    root.append(group);
  }
}

function createProjectField(label, text) {
  const field = create("div", "project-field");
  appendText(field, "h4", "", label);
  appendText(field, "p", "", text);
  return field;
}

function renderProjectFilters(data) {
  const root = $("#project-filters");
  root.replaceChildren();
  const categories = ["Tous", ...new Set(data.projects.filter((project) => project.status === "complete").map((project) => project.category))];
  for (const category of categories) {
    const button = create("button", "filter-button", category);
    button.type = "button";
    button.setAttribute("aria-pressed", String(filterCategory === category));
    button.addEventListener("click", () => {
      filterCategory = category;
      renderProjectFilters(data);
      renderProjects(data);
    });
    root.append(button);
  }
}

function renderProjects(data) {
  const root = $("#projects-list");
  root.replaceChildren();
  const items = data.projects.filter((project) => project.status === "complete" && (filterCategory === "Tous" || project.category === filterCategory));
  for (const project of items) {
    const article = create("article", `project${project.featured ? " project-featured" : ""}${project.secondary ? " project-secondary" : ""}`);
    let preview;
    if (project.screenshotUrl && safeHttps(project.screenshotUrl)) {
      preview = create("div", "project-preview");
      const image = create("img");
      image.src = project.screenshotUrl;
      image.alt = `Capture d’écran du projet ${project.title}`;
      image.loading = "lazy";
      preview.append(image);
    }
    const body = create("div", "project-content");
    const meta = create("div", "project-meta");
    appendText(meta, "span", "", project.category);
    appendText(meta, "span", "project-status", "Terminé");
    body.append(meta);
    appendText(body, "h3", "project-title", project.title);
    const fields = create("div", "project-fields");
    fields.append(createProjectField("Description", project.context));
    body.append(fields);
    const stack = create("ul", "project-stack");
    stack.setAttribute("aria-label", "Technologies utilisées");
    for (const technology of project.stack || []) appendText(stack, "li", "", technology);
    body.append(stack);
    const links = create("div", "project-links");
    for (const item of project.links || []) {
      const link = makeExternalLink(item.label || "Voir le projet", item.url);
      if (link) links.append(link);
    }
    if (links.childElementCount) body.append(links);
    if (preview) article.append(preview, body);
    else {
      article.classList.add("project-no-preview");
      article.append(body);
    }
    root.append(article);
  }
  renderProjectFilters(data);
}

function renderRoadmap(data) {
  const root = $("#roadmap-list");
  root.replaceChildren();
  for (const project of data.projects.filter((item) => item.status === "in-progress")) {
    const item = create("article", "roadmap-item");
    appendText(item, "h4", "", project.title);
    appendText(item, "p", "", project.context);
    const stack = create("ul", "project-stack");
    for (const technology of project.stack || []) appendText(stack, "li", "", technology);
    item.append(stack);
    appendText(item, "span", "roadmap-label", "En cours");
    root.append(item);
  }
}

function renderExperience(data) {
  const root = $("#experience-list");
  root.replaceChildren();
  for (const item of data.experience) {
    const article = create("article", "timeline-item");
    appendText(article, "p", "timeline-date", item.period);
    const body = create("div");
    appendText(body, "h3", "timeline-role", item.role);
    appendText(body, "p", "timeline-company", `${item.company}, ${item.location}`);
    const list = create("ul");
    for (const point of item.highlights || []) appendText(list, "li", "", point);
    body.append(list);
    appendText(body, "p", "timeline-metric", item.metric);
    article.append(body);
    root.append(article);
  }
}

function renderEducation(data) {
  const root = $("#education-list");
  root.replaceChildren();
  for (const item of data.education) {
    const article = create("article", "education-item");
    const kind = item.type === "certification" ? (item.status === "objective" ? "Objectif" : "Certification") : "Formation";
    appendText(article, "span", "education-kind", kind);
    const details = create("div");
    appendText(details, "h3", "", item.title);
    appendText(details, "p", "", item.organization);
    appendText(details, "p", "education-period", item.period);
    if (item.verification && safeHttps(item.verification)) {
      const link = makeExternalLink("Vérifier l’attestation", item.verification);
      if (link) details.append(link);
    }
    article.append(details);
    root.append(article);
  }
}

function bindContactForm() {
  const form = $("#contact-form");
  if (form.dataset.mailtoBound === "true") return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const recipient = $("#contact-email").textContent.trim();
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = `Message depuis le portfolio - ${name}`;
    const body = `Nom : ${name}\nAdresse e-mail : ${email}\n\n${message}`;
    $("#contact-form-status").textContent = "Votre messagerie va s’ouvrir avec le message prérempli. Vérifiez-le puis envoyez-le.";
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  form.dataset.mailtoBound = "true";
}

export function renderSite(data) {
  renderProfile(data);
  bindContactForm();
  renderSkills(data);
  renderProjects(data);
  renderRoadmap(data);
  renderExperience(data);
  renderEducation(data);
  $("#current-year").textContent = String(new Date().getFullYear());
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section, .project, .roadmap-item, .timeline-item, .education-item").forEach((element) => {
    element.classList.remove("is-visible");
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}
