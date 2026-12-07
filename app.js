(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));

  function renderSkills() {
    const root = document.getElementById("skills-list");
    root.innerHTML = data.skills.map((group, index) => `
      <article class="skill-card ${group.level === "learning" ? "skill-card-learning" : ""}">
        <div class="skill-card-top"><span class="skill-number">0${index + 1}</span><span class="level-badge ${group.level}">${group.level === "solid" ? "Socle solide" : "En progression"}</span></div>
        <h3>${escapeHTML(group.title)}</h3>
        <ul class="skill-tags">${group.items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
      </article>
    `).join("");
  }

  function projectLinks(project) {
    const links = [];
    if (project.website) links.push(`<a href="${escapeHTML(project.website)}" target="_blank" rel="noopener noreferrer">Visiter le site <span aria-hidden="true">↗</span></a>`);
    if (project.demo) links.push(`<a href="${escapeHTML(project.demo)}" target="_blank" rel="noopener noreferrer">Voir la démo <span aria-hidden="true">↗</span></a>`);
    if (project.github) links.push(`<a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer">Code source <span aria-hidden="true">↗</span></a>`);
    if (!links.length) links.push(`<span class="link-pending">${project.category === "Data" ? "Dépôt / démo à ajouter" : "Lien à ajouter"}</span>`);
    return links.join("");
  }

  function renderProjects(filter) {
    const root = document.getElementById("projects-list");
    const filtered = data.projects.filter((project) => filter === "Tous" || project.category === filter);
    root.innerHTML = filtered.map((project, index) => `
      <article class="project-card ${project.featured ? "project-featured" : ""} ${project.secondary ? "project-secondary" : ""}" style="--card-index:${index}">
        <div class="project-art project-art-${escapeHTML(project.visual || "default")}" aria-hidden="true">
          <span class="art-label">${project.featured ? "PROJET PHARE" : escapeHTML(project.category.toUpperCase())}</span>
          ${project.visual === "map" ? '<div class="map-art"><i></i><i></i><i></i><span class="map-route"></span><b>+</b></div>' : ""}
          ${project.visual === "performance" ? '<div class="metric-art"><span>SQL / CACHE</span><b>↗</b><i></i><i></i><i></i></div>' : ""}
          ${project.visual === "editorial" ? '<div class="editorial-art"><i></i><i></i><i></i></div>' : ""}
          ${project.visual === "magazine" ? '<div class="magazine-art"><i></i><i></i><i></i><b>SM</b></div>' : ""}
          ${project.visual === "schedule" ? '<div class="schedule-art"><i></i><i></i><i></i><i></i><i></i><i></i></div>' : ""}
          ${project.visual === "restaurant" ? '<div class="restaurant-art"><i></i><i></i><b>MENU</b></div>' : ""}
        </div>
        <div class="project-body">
          <div class="project-title-line"><span class="project-category">${escapeHTML(project.category)}</span>${project.featured ? '<span class="project-star" aria-label="Projet phare">✳</span>' : ""}</div>
          <h3>${escapeHTML(project.title)}</h3>
          <div class="project-detail"><span>PROBLÈME</span><p>${escapeHTML(project.problem)}</p></div>
          <div class="project-detail"><span>MON RÔLE</span><p>${escapeHTML(project.role)}</p></div>
          <div class="project-detail"><span>RÉSULTAT</span><p>${escapeHTML(project.result)}</p></div>
          <ul class="project-stack" aria-label="Technologies utilisées">${project.stack.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
          <div class="project-links">${projectLinks(project)}</div>
        </div>
      </article>
    `).join("");
  }

  function renderFilters() {
    const categories = ["Tous", ...new Set(data.projects.map((project) => project.category))];
    const root = document.getElementById("project-filters");
    root.innerHTML = categories.map((category, index) => `
      <button class="filter-button ${index === 0 ? "active" : ""}" type="button" data-filter="${escapeHTML(category)}" aria-pressed="${index === 0}">${escapeHTML(category)}</button>
    `).join("");
    root.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;
      root.querySelectorAll("button").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderProjects(button.dataset.filter);
    });
  }

  function renderRoadmap() {
    document.getElementById("roadmap-list").innerHTML = data.roadmap.map((project, index) => `
      <article class="roadmap-card">
        <div class="roadmap-card-head"><span class="roadmap-index">0${index + 1}</span><span class="roadmap-status"><i></i> En cours</span></div>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <ul class="project-stack">${project.stack.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
        <div class="roadmap-progress" role="progressbar" aria-label="Avancement : ${escapeHTML(project.title)}" aria-valuetext="Projet en cours, progression non chiffrée"><span></span></div>
        <span class="roadmap-footnote">Progression non chiffrée · dépôt à ajouter</span>
      </article>
    `).join("");
  }

  function renderExperience() {
    document.getElementById("experience-list").innerHTML = data.experience.map((item) => `
      <article class="timeline-item">
        <span class="timeline-marker" aria-hidden="true"></span>
        <p class="timeline-period">${escapeHTML(item.period)}</p>
        <h4>${escapeHTML(item.role)}</h4>
        <p class="timeline-company">${escapeHTML(item.company)} <span>·</span> ${escapeHTML(item.location)}</p>
        <ul>${item.highlights.map((highlight) => `<li>${escapeHTML(highlight)}</li>`).join("")}</ul>
        <p class="metric-pending"><span>À mesurer</span> ${escapeHTML(item.metric)}</p>
      </article>
    `).join("");
  }

  function renderEducation() {
    document.getElementById("education-list").innerHTML = data.education.map((item) => {
      const title = item.verification
        ? `<a href="${escapeHTML(item.verification)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.title)} ↗</a>`
        : escapeHTML(item.title);
      return `<article class="education-item"><span class="education-type">${escapeHTML(item.type)}</span><div><h4>${title}</h4><p>${escapeHTML(item.organization)}</p><span class="education-period">${escapeHTML(item.period)}</span></div></article>`;
    }).join("");
  }

  function renderSocials() {
    document.getElementById("social-links").innerHTML = data.socials.map((item) => item.url
      ? `<a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.label)} <span aria-hidden="true">↗</span></a>`
      : `<span class="social-pending">${escapeHTML(item.label)} <small>lien à ajouter</small></span>`
    ).join("");
  }

  renderSkills();
  renderFilters();
  renderProjects("Tous");
  renderRoadmap();
  renderExperience();
  renderEducation();
  renderSocials();

  document.getElementById("current-year").textContent = String(new Date().getFullYear());

  document.getElementById("theme-toggle").addEventListener("click", (event) => {
    const button = event.currentTarget;
    const isLight = document.documentElement.dataset.theme !== "light";
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    button.setAttribute("aria-pressed", String(isLight));
    button.setAttribute("aria-label", isLight ? "Passer en mode sombre" : "Passer en mode clair");
  });

  document.getElementById("print-cv").addEventListener("click", () => window.print());

  document.getElementById("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const subject = `Prise de contact — ${values.get("name")}`;
    const body = `Bonjour Dibé,\n\n${values.get("message")}\n\n${values.get("name")}\n${values.get("email")}`;
    const mailto = `mailto:dibetikpentiyena@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.getElementById("form-note").textContent = "Votre application de messagerie va s’ouvrir avec le message prérempli.";
    window.location.href = mailto;
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section-heading, .skill-card, .project-card, .roadmap-card, .timeline-item, .education-item").forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
})();
