import { assertPortfolio, safeHttps } from "./validation.js";
import { renderSite } from "./portfolio-view.js";

    const STORAGE_KEY = "dibe-portfolio-draft-v1";
    const $ = (selector, root = document) => root.querySelector(selector);
    const create = (tag, className, text) => {
      const element = document.createElement(tag);
      if (className) element.className = className;
      if (text !== undefined) element.textContent = text;
      return element;
    };
    const copyData = (value) => JSON.parse(JSON.stringify(value));
    const isLocalEditor = ["localhost", "127.0.0.1"].includes(window.location.hostname);
    let publishedData;
    let siteData;

    function appendText(parent, tag, className, text) {
      const child = create(tag, className, text || "");
      parent.append(child);
      return child;
    }

    const fieldSchemas = {
      skills: {
        heading: "Compétence",
        defaults: { name: "", category: "Back-end & données", level: "solid" },
        fields: [
          { key: "name", label: "Compétence", required: true },
          { key: "category", label: "Thème", required: true },
          { key: "level", label: "Niveau", type: "select", options: [["solid", "Maîtrisé"], ["learning", "En progression"]] }
        ]
      },
      projects: {
        heading: "Projet",
        defaults: { title: "", category: "Data", status: "complete", featured: false, secondary: false, context: "", role: "", stack: [], result: "", links: [], screenshotUrl: "" },
        fields: [
          { key: "title", label: "Titre", required: true },
          { key: "category", label: "Catégorie", type: "select", options: [["Back-end", "Back-end"], ["Data", "Data"], ["Web", "Web"]] },
          { key: "status", label: "Statut", type: "select", options: [["complete", "Terminé"], ["in-progress", "En cours"]] },
          { key: "context", label: "Contexte / problème", type: "textarea", required: true, wide: true },
          { key: "role", label: "Mon rôle et mes actions", type: "textarea", required: true, wide: true },
          { key: "stack", label: "Technologies (séparées par des virgules)", type: "textarea", format: "list", wide: true },
          { key: "result", label: "Résultat", type: "textarea", required: true, wide: true },
          { key: "links", label: "Liens (un par ligne : libellé | URL HTTPS)", type: "textarea", format: "links", wide: true },
          { key: "screenshotUrl", label: "URL HTTPS de la capture réelle", type: "url", wide: true },
          { key: "featured", label: "Projet phare", type: "checkbox" },
          { key: "secondary", label: "Affichage secondaire", type: "checkbox" }
        ]
      },
      experience: {
        heading: "Expérience",
        defaults: { role: "", company: "", location: "", period: "", highlights: [], metric: "" },
        fields: [
          { key: "role", label: "Poste", required: true },
          { key: "company", label: "Entreprise", required: true },
          { key: "location", label: "Lieu" },
          { key: "period", label: "Période", required: true },
          { key: "highlights", label: "Réalisations (une par ligne)", type: "textarea", format: "lines", required: true, wide: true },
          { key: "metric", label: "Résultat ou mesure à compléter", type: "textarea", wide: true }
        ]
      },
      education: {
        heading: "Formation ou certification",
        defaults: { type: "education", status: "obtained", title: "", organization: "", period: "", verification: "" },
        fields: [
          { key: "type", label: "Type", type: "select", options: [["education", "Formation"], ["certification", "Certification"]] },
          { key: "status", label: "Statut", type: "select", options: [["obtained", "Obtenue"], ["objective", "Objectif"], ["in-progress", "En cours"]] },
          { key: "title", label: "Nom", required: true },
          { key: "organization", label: "Organisme" },
          { key: "period", label: "Année / période" },
          { key: "verification", label: "Lien de vérification (URL HTTPS)", type: "url", wide: true }
        ]
      }
    };

    function refreshStatus(message) {
      const status = $("#publish-status");
      const hasDraft = JSON.stringify(siteData) !== JSON.stringify(publishedData);
      status.textContent = message || (hasDraft ? "Brouillon non publié" : "Tout est publié");
      status.classList.toggle("is-draft", hasDraft);
      $("#stat-projects").textContent = String(siteData.projects.length);
      $("#stat-skills").textContent = String(siteData.skills.length);
      $("#stat-certifications").textContent = String(siteData.education.filter((item) => item.type === "certification").length);
      $("#stat-progress").textContent = String(siteData.projects.filter((item) => item.status === "in-progress").length);
    }

    function persistDraft() {
      try {
        assertPortfolio(siteData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
        refreshStatus();
        return true;
      } catch (error) {
        $("#admin-message").textContent = error.message || "Impossible d’enregistrer le brouillon local.";
        return false;
      }
    }

    function updateSiteFromDraft() {
      renderSite(siteData);
      refreshStatus();
    }

    function fillProfileForm() {
      const form = $("#profile-form");
      for (const key of ["name", "title", "headline", "bio", "location", "search", "email", "github", "linkedin"]) {
        form.elements[key].value = siteData.profile[key] || "";
      }
      form.elements.languages.value = (siteData.profile.languages || []).join(", ");
      form.elements.interests.value = (siteData.profile.interests || []).join(", ");
    }

    function validOrPrevious(key, inputValue, oldValue) {
      if (!inputValue || safeHttps(inputValue)) return inputValue;
      $("#profile-message").textContent = `${key} : le lien doit commencer par https://. L’ancienne valeur est conservée.`;
      return oldValue || "";
    }

    function bindProfileForm() {
      const form = $("#profile-form");
      fillProfileForm();
      form.addEventListener("input", () => {
        const old = siteData.profile;
        const values = new FormData(form);
        siteData.profile = {
          ...old,
          name: String(values.get("name") || ""),
          title: String(values.get("title") || ""),
          headline: String(values.get("headline") || ""),
          bio: String(values.get("bio") || ""),
          location: String(values.get("location") || ""),
          search: String(values.get("search") || ""),
          email: String(values.get("email") || ""),
          github: validOrPrevious("GitHub", String(values.get("github") || ""), old.github),
          linkedin: validOrPrevious("LinkedIn", String(values.get("linkedin") || ""), old.linkedin),
          languages: String(values.get("languages") || "").split(",").map((value) => value.trim()).filter(Boolean),
          interests: String(values.get("interests") || "").split(",").map((value) => value.trim()).filter(Boolean)
        };
        updateSiteFromDraft();
        persistDraft();
      });
    }

    function updateManager(collection) {
      const root = $(`#manage-${collection}`);
      root.replaceChildren();
      const items = siteData[collection];
      items.forEach((item, index) => {
        const row = create("div", "admin-record");
        const summary = create("div");
        const title = item.title || item.name || item.role || "(Sans titre)";
        appendText(summary, "span", "admin-record-title", title);
        const detail = collection === "projects"
          ? `${item.category} · ${item.status === "in-progress" ? "En cours" : "Terminé"}`
          : collection === "skills"
            ? `${item.category} · ${item.level === "solid" ? "Maîtrisé" : "En progression"}`
            : collection === "education"
              ? `${item.type === "certification" ? "Certification" : "Formation"} · ${item.status}`
              : `${item.company} · ${item.period}`;
        appendText(summary, "span", "admin-record-subtitle", detail);
        const actions = create("div", "admin-record-actions");
        const edit = create("button", "admin-small-button", "Modifier");
        edit.type = "button";
        edit.addEventListener("click", () => openRecordEditor(collection, index));
        const up = create("button", "admin-small-button", "Monter");
        up.type = "button";
        up.disabled = index === 0;
        up.setAttribute("aria-label", `Monter ${title}`);
        up.addEventListener("click", () => moveRecord(collection, index, -1));
        const down = create("button", "admin-small-button", "Descendre");
        down.type = "button";
        down.disabled = index === items.length - 1;
        down.setAttribute("aria-label", `Descendre ${title}`);
        down.addEventListener("click", () => moveRecord(collection, index, 1));
        const remove = create("button", "admin-small-button", "Supprimer");
        remove.type = "button";
        remove.addEventListener("click", () => {
          if (!window.confirm(`Supprimer « ${title} » ?`)) return;
          items.splice(index, 1);
          updateManager(collection);
          updateSiteFromDraft();
          persistDraft();
        });
        actions.append(up, down, edit, remove);
        row.append(summary, actions);
        root.append(row);
      });
    }

    function moveRecord(collection, index, direction) {
      const items = siteData[collection];
      const target = index + direction;
      if (target < 0 || target >= items.length) return;
      [items[index], items[target]] = [items[target], items[index]];
      updateManager(collection);
      updateSiteFromDraft();
      persistDraft();
    }

    function fieldValue(item, field) {
      const value = item[field.key];
      if (field.format === "list") return (value || []).join(", ");
      if (field.format === "lines") return (value || []).join("\n");
      if (field.format === "links") return (value || []).map((link) => `${link.label} | ${link.url}`).join("\n");
      return value ?? "";
    }

    function createAdminField(field, item) {
      const wrapper = create("div", `admin-field${field.wide ? " admin-field-wide" : ""}`);
      const id = `record-${field.key}`;
      const label = create("label", "", field.label);
      label.htmlFor = id;
      let input;
      if (field.type === "textarea") {
        input = create("textarea");
      } else if (field.type === "select") {
        input = create("select");
        for (const [value, labelText] of field.options) {
          const option = create("option", "", labelText);
          option.value = value;
          input.append(option);
        }
      } else {
        input = create("input");
        input.type = field.type === "url" ? "url" : "text";
      }
      input.id = id;
      input.name = field.key;
      if (field.type === "checkbox") {
        input.type = "checkbox";
        input.checked = Boolean(item[field.key]);
        label.prepend(input, document.createTextNode(" "));
        wrapper.append(label);
        return wrapper;
      }
      input.value = fieldValue(item, field);
      if (field.required) input.required = true;
      wrapper.append(label, input);
      return wrapper;
    }

    function parseRecord(form, collection, current) {
      const schema = fieldSchemas[collection];
      const formData = new FormData(form);
      const result = { ...current };
      for (const field of schema.fields) {
        const input = form.elements[field.key];
        if (field.type === "checkbox") {
          result[field.key] = input.checked;
          continue;
        }
        const value = String(formData.get(field.key) || "").trim();
        if (field.format === "list") {
          result[field.key] = value.split(/,|\n/).map((item) => item.trim()).filter(Boolean);
        } else if (field.format === "lines") {
          result[field.key] = value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
        } else if (field.format === "links") {
          result[field.key] = value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
            const divider = line.indexOf("|");
            if (divider < 0) throw new Error("Chaque lien doit respecter le format « Libellé | https://… ».");
            const label = line.slice(0, divider).trim();
            const url = line.slice(divider + 1).trim();
            if (!label || !safeHttps(url)) throw new Error("Chaque lien de projet doit avoir un libellé et utiliser HTTPS.");
            return { label, url };
          });
        } else {
          result[field.key] = value;
        }
        if (field.type === "url" && value && !safeHttps(value)) throw new Error(`« ${field.label} » doit utiliser HTTPS.`);
      }
      if (collection === "projects" && result.screenshotUrl && !safeHttps(result.screenshotUrl)) {
        throw new Error("L’URL de capture doit utiliser HTTPS.");
      }
      return result;
    }

    function openRecordEditor(collection, index = -1) {
      const schema = fieldSchemas[collection];
      const existing = index >= 0;
      const record = existing ? siteData[collection][index] : copyData(schema.defaults);
      const root = $("#record-editor");
      root.replaceChildren();
      root.hidden = false;
      appendText(root, "h4", "", `${existing ? "Modifier" : "Ajouter"} : ${schema.heading}`);
      const form = create("form", "admin-profile-grid");
      for (const field of schema.fields) form.append(createAdminField(field, record));
      const message = appendText(root, "p", "admin-message", "");
      message.setAttribute("aria-live", "polite");
      const actions = create("div", "admin-actions");
      const save = create("button", "button button-primary", "Enregistrer et prévisualiser");
      save.type = "submit";
      const cancel = create("button", "button", "Annuler");
      cancel.type = "button";
      cancel.addEventListener("click", () => { root.hidden = true; root.replaceChildren(); });
      actions.append(save, cancel);
      form.append(actions);
      root.append(form);
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        try {
          const updated = parseRecord(form, collection, record);
          const candidate = copyData(siteData);
          if (existing) candidate[collection][index] = updated;
          else candidate[collection].push(updated);
          assertPortfolio(candidate);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(candidate));
          siteData = candidate;
          updateManager(collection);
          updateSiteFromDraft();
          root.hidden = true;
          root.replaceChildren();
          $("#admin-message").textContent = `${schema.heading} enregistré ; aperçu mis à jour.`;
        } catch (error) {
          message.textContent = error.message;
        }
      });
      root.scrollIntoView({ block: "nearest" });
    }

    function activateTab(tab) {
      document.querySelectorAll(".admin-tab").forEach((button) => {
        const active = button.dataset.tab === tab;
        button.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll("[data-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.panel !== tab;
      });
      $("#record-editor").hidden = true;
      $("#record-editor").replaceChildren();
    }

    function fileAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Impossible de lire ce fichier."));
        reader.readAsDataURL(file);
      });
    }

    function bindUploads() {
      $("#upload-photo").addEventListener("change", async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 1024 * 1024) {
          $("#profile-message").textContent = "Choisissez une image JPEG, PNG ou WebP de 1 Mo maximum.";
          event.target.value = "";
          return;
        }
        try {
          siteData.profile.photoDataUrl = await fileAsDataUrl(file);
          updateSiteFromDraft();
          persistDraft();
          $("#profile-message").textContent = "Photo importée dans le brouillon local.";
        } catch (error) {
          $("#profile-message").textContent = error.message;
        }
      });
      $("#upload-cv").addEventListener("change", async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        if (file.type !== "application/pdf" || file.size > 2 * 1024 * 1024) {
          $("#profile-message").textContent = "Choisissez un fichier PDF de 2 Mo maximum.";
          event.target.value = "";
          return;
        }
        try {
          siteData.profile.cvDataUrl = await fileAsDataUrl(file);
          updateSiteFromDraft();
          persistDraft();
          $("#profile-message").textContent = "CV importé dans le brouillon local.";
        } catch (error) {
          $("#profile-message").textContent = error.message;
        }
      });
    }

    function bindAdmin() {
      $("#admin-launcher").hidden = false;
      $("#admin-launcher").addEventListener("click", () => {
        fillProfileForm();
        for (const collection of Object.keys(fieldSchemas)) updateManager(collection);
        refreshStatus();
        $("#admin-dialog").showModal();
      });
      $("#close-admin").addEventListener("click", () => $("#admin-dialog").close());
      $("#admin-dialog").addEventListener("click", (event) => {
        if (event.target === $("#admin-dialog")) $("#admin-dialog").close();
      });
      document.querySelectorAll(".admin-tab").forEach((button) => {
        button.addEventListener("click", () => activateTab(button.dataset.tab));
      });
      document.querySelectorAll("[data-add]").forEach((button) => {
        button.addEventListener("click", () => openRecordEditor(button.dataset.add));
      });
      bindProfileForm();
      bindUploads();
      $("#download-cv").addEventListener("click", () => {
        if (siteData.profile.cvDataUrl) {
          const link = create("a");
          link.href = siteData.profile.cvDataUrl;
          link.download = "Dibe-Tikpentiyena-CV.pdf";
          link.click();
        } else {
          window.print();
        }
      });
      $("#export-data").addEventListener("click", () => {
        try {
          assertPortfolio(siteData);
          const blob = new Blob([`${JSON.stringify(siteData, null, 2)}\n`], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const link = create("a");
          link.href = url;
          link.download = "data.json";
          link.click();
          URL.revokeObjectURL(url);
          refreshStatus("Export prêt : remplacez data.json et poussez sur GitHub.");
          $("#admin-message").textContent = "JSON exporté. Il reste à remplacer le fichier du projet et à faire le push.";
        } catch (error) {
          $("#admin-message").textContent = error.message;
        }
      });
      $("#import-data-button").addEventListener("click", () => $("#import-data").click());
      $("#import-data").addEventListener("change", async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        try {
          const imported = JSON.parse(await file.text());
          assertPortfolio(imported);
          siteData = imported;
          persistDraft();
          fillProfileForm();
          for (const collection of Object.keys(fieldSchemas)) updateManager(collection);
          updateSiteFromDraft();
          $("#admin-message").textContent = "JSON importé et aperçu mis à jour.";
        } catch (error) {
          $("#admin-message").textContent = `Import refusé : ${error.message}`;
        } finally {
          event.target.value = "";
        }
      });
      $("#discard-draft").addEventListener("click", () => {
        if (!window.confirm("Annuler toutes les modifications locales et recharger les données du dépôt ?")) return;
        siteData = copyData(publishedData);
        localStorage.removeItem(STORAGE_KEY);
        fillProfileForm();
        for (const collection of Object.keys(fieldSchemas)) updateManager(collection);
        updateSiteFromDraft();
        $("#admin-message").textContent = "Brouillon local annulé.";
      });
    }

    async function init() {
      try {
        const response = await fetch(new URL("data.json", window.location.href), { cache: "no-store" });
        if (!response.ok) throw new Error(`Chargement des données impossible (HTTP ${response.status}).`);
        publishedData = await response.json();
        assertPortfolio(publishedData);
        siteData = copyData(publishedData);
        let draftError = "";
        try {
          const savedDraft = localStorage.getItem(STORAGE_KEY);
          if (savedDraft) {
            const parsedDraft = JSON.parse(savedDraft);
            assertPortfolio(parsedDraft);
            siteData = parsedDraft;
          }
        } catch (error) {
          draftError = `Brouillon local ignoré : ${error.message}`;
        }
        renderSite(siteData);
        if (isLocalEditor) {
          bindAdmin();
          if (draftError) $("#admin-message").textContent = draftError;
        }
      } catch (error) {
        $("#load-error").textContent = `Le portfolio n’a pas pu charger data.json : ${error.message}`;
        $("#load-error").classList.remove("visually-hidden");
      }
    }

    init();
