export function safeHttps(value, optional = false) {
  if (optional && !value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function assertPortfolio(data) {
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const requireText = (object, key, label, allowEmpty = false) => {
    if (typeof object[key] !== "string" || (!allowEmpty && !object[key].trim())) {
      throw new Error(`${label} doit être renseigné sous forme de texte.`);
    }
  };
  const requireTextList = (value, label) => {
    if (!Array.isArray(value) || value.some((item) => typeof item !== "string" || !item.trim())) {
      throw new Error(`${label} doit être une liste de textes non vides.`);
    }
  };

  if (!isObject(data) || !isObject(data.profile)) throw new Error("Le JSON doit contenir un profil valide.");
  for (const key of ["skills", "projects", "experience", "education"]) {
    if (!Array.isArray(data[key])) throw new Error(`Le champ « ${key} » doit être une liste.`);
  }
  const profile = data.profile;
  for (const key of ["name", "title", "headline", "bio", "location", "search", "email"]) {
    requireText(profile, key, `Le champ « ${key} » du profil`);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) throw new Error("L’adresse e-mail du profil n’est pas valide.");
  requireTextList(profile.languages, "Les langues");
  requireTextList(profile.interests, "Les centres d’intérêt");
  for (const key of ["github", "linkedin"]) {
    if (profile[key] && !safeHttps(profile[key])) throw new Error(`${key} doit être une adresse HTTPS.`);
  }
  if (typeof profile.photoDataUrl !== "string" || profile.photoDataUrl.length > 1500000 ||
    (profile.photoDataUrl && !/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/i.test(profile.photoDataUrl))) {
    throw new Error("La photo doit être une image JPEG, PNG ou WebP importée dans le tableau de bord.");
  }
  if (typeof profile.cvDataUrl !== "string" || profile.cvDataUrl.length > 3000000 ||
    (profile.cvDataUrl && !/^data:application\/pdf;base64,[A-Za-z0-9+/]+={0,2}$/i.test(profile.cvDataUrl))) {
    throw new Error("Le CV importé doit être un fichier PDF.");
  }
  for (const skill of data.skills) {
    if (!isObject(skill)) throw new Error("Chaque compétence doit être un objet valide.");
    requireText(skill, "name", "Le nom de la compétence");
    requireText(skill, "category", "Le thème de la compétence");
    if (!["solid", "learning"].includes(skill.level)) throw new Error("Chaque compétence doit avoir un niveau valide.");
  }
  for (const project of data.projects) {
    if (!isObject(project)) throw new Error("Chaque projet doit être un objet valide.");
    requireText(project, "title", "Le titre du projet");
    requireText(project, "context", `Le contexte du projet « ${project.title} »`);
    requireText(project, "role", `Le rôle du projet « ${project.title} »`);
    requireText(project, "result", `Le résultat du projet « ${project.title} »`);
    if (!["Back-end", "Data", "Web"].includes(project.category)) throw new Error("Chaque projet doit avoir une catégorie valide.");
    if (!["complete", "in-progress"].includes(project.status)) throw new Error(`Statut invalide pour le projet « ${project.title} ».`);
    if (typeof project.featured !== "boolean" || typeof project.secondary !== "boolean") {
      throw new Error(`Les options d’affichage de « ${project.title} » doivent être booléennes.`);
    }
    requireTextList(project.stack, `Les technologies du projet « ${project.title} »`);
    requireText(project, "screenshotUrl", `La capture du projet « ${project.title} »`, true);
    if (project.screenshotUrl && !safeHttps(project.screenshotUrl)) throw new Error(`La capture de « ${project.title} » doit utiliser HTTPS.`);
    if (!Array.isArray(project.links)) throw new Error(`Les liens de « ${project.title} » doivent être une liste.`);
    for (const link of project.links) {
      if (!isObject(link) || typeof link.label !== "string" || !link.label.trim() || !safeHttps(link.url)) {
        throw new Error(`Chaque lien de « ${project.title} » doit avoir un libellé et utiliser HTTPS.`);
      }
    }
  }
  for (const item of data.experience) {
    if (!isObject(item)) throw new Error("Chaque expérience doit être un objet valide.");
    for (const key of ["role", "company", "location", "period", "metric"]) requireText(item, key, `Le champ « ${key} » d’une expérience`);
    requireTextList(item.highlights, "Les réalisations d’une expérience");
  }
  for (const item of data.education) {
    if (!isObject(item)) throw new Error("Chaque formation ou certification doit être un objet valide.");
    for (const key of ["title", "organization", "period"]) requireText(item, key, `Le champ « ${key} » d’une formation`);
    if (!["education", "certification"].includes(item.type) ||
      !["obtained", "objective", "in-progress"].includes(item.status)) {
      throw new Error(`Le statut de « ${item.title} » n’est pas valide.`);
    }
    requireText(item, "verification", `Le lien de vérification de « ${item.title} »`, true);
    if (item.verification && !safeHttps(item.verification)) throw new Error(`Le lien de vérification de « ${item.title} » doit utiliser HTTPS.`);
  }
}
