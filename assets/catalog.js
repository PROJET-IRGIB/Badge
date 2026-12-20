(() => {
  const programs = [
    { code: "ABM", name: "Biologie médicale", shortName: "Biologie médicale", englishName: "Medical biology", status: "Confirmé", note: "Ancien code : BM" },
    { code: "TIC", name: "Génie informatique et télécom", shortName: "Informatique et télécom", englishName: "Computer science and telecom", status: "Confirmé", note: "Ancien code : GTIC" },
    { code: "PFMI", name: "Procédés de fabrication et maintenance des équipements industriels", shortName: "Fabrication et maintenance industrielle", englishName: "Industrial manufacturing and maintenance", status: "Confirmé", note: "Code confirmé" },
    { code: "PEA", name: "Génie des procédés d’expertises et analyses", shortName: "Expertises et analyses", englishName: "Expertise and analysis", status: "À confirmer", note: "Déduit de GPEA" },
    { code: "PP", name: "Génie des procédés de productions industrielles", shortName: "Productions industrielles", englishName: "Industrial production processes", status: "À confirmer", note: "Déduit de GPPI" },
    { code: "BBA", name: "Administration des affaires", shortName: "Administration des affaires", englishName: "Business administration", status: "À confirmer", note: "Déduit de LPAA" },
    { code: "SJ", name: "Ingénierie juridique", shortName: "Ingénierie juridique", englishName: "Legal engineering", status: "À confirmer", note: "Déduit de SPJ" },
    { code: "NUT", name: "Hygiène, nutrition, santé et environnement", shortName: "Nutrition et environnement", englishName: "Hygiene, nutrition, health and environment", status: "Code proposé", note: "Code court proposé pour la filière nutrition" }
  ];
  const sites = [
    { id: "COT-AKPAKPA", city: "Cotonou — Akpakpa", cardLabel: "Cotonou — Akpakpa", zone: "01", points: [{ name: "Akpakpa", address: "Campus Universitaire", phone: "+229 01 96 17 19 10" }] },
    { id: "CAL-CENTRE", city: "Calavi", cardLabel: "Calavi — Arconville", zone: "02", points: [{ name: "Centre d’application", address: "Centre d’application", phone: "+229 01 96 17 19 10" }] },
    { id: "PNV-CENTRE", city: "Porto-Novo", cardLabel: "Porto-Novo — Cinquantenaire", zone: "03", points: [{ name: "Centre d’application", address: "Centre d’application", phone: "+229 01 66 66 65 27" }] },
    { id: "PRK-CENTRE", city: "Parakou", cardLabel: "Parakou — Gbira", zone: "04", points: [{ name: "Centre d’application", address: "Centre d’application", phone: "+229 01 97 80 06 71" }] },
    { id: "DJG-CENTRE", city: "Djougou", cardLabel: "Djougou — Taïfa", zone: "05", points: [{ name: "Centre d’application", address: "Centre d’application", phone: "+229 55 55 08 08" }] }
  ];
  const defaultSitePoints = new Map(sites.map(site => [site.id, site.points.map(point => ({ ...point }))]));
  const levels = ["LP1", "LP2", "LP3", "M1", "M2"];
  const originCountries = "Afrique du Sud|Algérie|Angola|Bénin|Botswana|Burkina Faso|Burundi|Cabo Verde|Cameroun|Comores|Congo|Côte d’Ivoire|Djibouti|Égypte|Érythrée|Eswatini|Éthiopie|Gabon|Gambie|Ghana|Guinée|Guinée-Bissau|Guinée équatoriale|Kenya|Lesotho|Libéria|Libye|Madagascar|Malawi|Mali|Maroc|Maurice|Mauritanie|Mozambique|Namibie|Niger|Nigéria|Ouganda|République centrafricaine|République démocratique du Congo|Rwanda|Sao Tomé-et-Principe|Sénégal|Seychelles|Sierra Leone|Somalie|Soudan|Soudan du Sud|Tanzanie|Tchad|Togo|Tunisie|Zambie|Zimbabwe|Belgique|Canada|France|Royaume-Uni|États-Unis|Autre pays".split("|");
  const groupKey = (site, program, level) => `${site}-${program}-${level}`;
  const allGroups = () => sites.flatMap(site => programs.flatMap(program => levels.map(level => ({ key: groupKey(site.id, program.code, level), site: site.id, program: program.code, level }))));
  const getProgram = code => programs.find(item => item.code === code) || { code: String(code || ""), name: code ? `Filière non répertoriée (${code})` : "Filière non renseignée", shortName: code ? `Filière non répertoriée (${code})` : "Filière non renseignée", englishName: "" };
  const getSite = id => sites.find(item => item.id === id) || { id: String(id || ""), city: id ? `Site non répertorié (${id})` : "Site non renseigné", cardLabel: id ? `Site non répertorié (${id})` : "Site non renseigné", points: [] };
  const academicYear = "2026-2027";
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const formatBirth = value => {
    if (!value) return "—";
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return escapeHtml(value);
    const fr = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(date);
    const en = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(date);
    return `${fr} / ${en}`;
  };
  const cardHtml = (app, qrId) => {
    const program = getProgram(app.program);
    const esc = escapeHtml;
    const matricule = app.finalMatricule || "À APPROUVER";
    const starEdition = String(matricule).trim().toUpperCase() === "IRGIB-0001F";
    const starClass = starEdition ? " card-v2-star" : "";
    const sex = app.sex === "F" ? "F" : "M";
    const countryOfOrigin = String(app.countryOfOrigin || "À renseigner").trim() || "À renseigner";
    const photo = app.photo ? `<img src="${esc(app.photo)}" alt="Photo de ${esc(app.firstName)} ${esc(app.lastName)}">` : `<div class="card-v2-photo-placeholder">PHOTO</div>`;
    const field = (label, english, value, className = "") => `<div class="badge-v3-field ${className}"><div class="badge-v3-label">${label}<i> / ${english}</i></div><strong>${value}</strong></div>`;
    const front = `<article class="student-card card-v2 card-v2-front badge-v3-front${starClass}"><header class="badge-v3-header"><img class="badge-v3-irgib" src="../assets/irgib-seal-white.png" alt="Emblème IRGIB Africa"><div class="badge-v3-brand"><span>UNIVERSITÉ</span><strong>IRGIB-AFRICA</strong></div><img class="badge-v3-national" src="../assets/benin-coat-of-arms.png" alt="Armoiries du Bénin"></header><div class="badge-v3-title"><strong>BADGE D’ÉTUDIANT</strong><i>/</i><b>STUDENT BADGE</b></div><div class="badge-v3-top"><div class="badge-v3-photo card-v2-portrait">${photo}</div><div class="badge-v3-academics">${field("ANNÉE UNIVERSITAIRE", "Academic year", `[ ${academicYear.replace("-", " – ")} ]`, "badge-v3-year")}<div class="badge-v3-two">${field("NIVEAU", "Level", `[ ${esc(app.level || "Niveau")} ]`)}${field("SEXE", "Sex", `[ ${esc(sex)} ]`)}</div>${field("TÉLÉPHONE", "Phone", `[ ${esc(app.phone || "+229")} ]`)}</div></div><div class="badge-v3-number"><small>NUMÉRO MATRICULE / <i>Matriculation number</i></small><strong>[ ${esc(matricule)} ]</strong></div><div class="badge-v3-names">${field("NOM", "Surname", `[ ${esc(String(app.lastName || "Nom"))} ]`)}${field("PRÉNOM", "Name", `[ ${esc(String(app.firstName || "Prénom"))} ]`)}</div><div class="badge-v3-bottom"><div class="badge-v3-personal">${field("NATIONALITÉ", "Nationality", `[ ${esc(countryOfOrigin)} ]`)}${field("FILIÈRE", "Department", `[ ${esc(program.shortName)} ]`)}</div><div class="badge-v3-qr-wrap"><div class="card-v2-qr badge-v3-qr" id="${esc(qrId)}" aria-label="QR de vérification du badge"></div><strong>SCANNER / SCAN</strong></div></div><div class="badge-v3-watermark" aria-hidden="true"><img src="../assets/irgib-seal-transparent.png" alt=""><span>IRGIB AFRICA</span></div><footer class="badge-v3-footer"><span></span><span></span></footer></article>`;
    const back = `<article class="student-card card-back card-v2 card-v2-back badge-v3-back${starClass}"><div class="badge-v3-back-watermark" aria-hidden="true"><img src="../assets/irgib-seal-transparent.png" alt=""><strong>IRGIB AFRICA</strong></div><section class="badge-v3-ownership"><p>Ce badge est la propriété de cette Université. En cas de perte, veuillez contacter l’adresse ci-dessous ou le déposer dans un commissariat le plus proche.</p><hr><p lang="en">This is to certify that this badge is a property of this University. In case of loss / theft, please return it to the University or to the nearest police station.</p></section><div class="badge-v3-signature-label">SIGNATURE DU DIRECTEUR / <i>Director’s signature</i></div><div class="badge-v3-signature-space" aria-label="Emplacement réservé à la signature"></div><address class="badge-v3-contact"><b>ADRESSE</b><span>Zones résidentielles les Cocotiers, Rue Ex Assurance, Colina, derrière nouvel immeuble Air France<br><strong>07 BP 231 Cotonou – Bénin</strong></span><b>TÉL.</b><span>EN (229) 97 60 89 24 · FR (229) 95 45 77 41</span><b>E-MAIL</b><span>contact@irgibafrica.university</span><b>WEB</b><span><strong>www.irgibafrica.university</strong></span></address><footer class="badge-v3-footer"><span></span><span></span></footer></article>`;
    return `${front}${back}`;
  };
  const todayKey = (date = new Date()) => {
    const parts = new Intl.DateTimeFormat("fr-CA", { timeZone: "Africa/Porto-Novo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
    return `${parts.find(part => part.type === "year").value}-${parts.find(part => part.type === "month").value}-${parts.find(part => part.type === "day").value}`;
  };

  function applySiteContacts(rows) {
    sites.forEach(site => { site.points = (defaultSitePoints.get(site.id) || []).map(point => ({ ...point })); });
    (rows || []).forEach(row => {
      const site = sites.find(item => item.id === row.site);
      if (!site) return;
      site.points = [{ name: row.contact_name || site.city, address: row.address || "", phone: row.phone || "" }];
    });
  }
  window.IRGIB_DATA = { programs, sites, levels, originCountries, academicYear, groupKey, allGroups, getProgram, getSite, formatBirth, cardHtml, todayKey, applySiteContacts };
})();
