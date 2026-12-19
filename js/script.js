(() => {
  "use strict";

  const data = window.portfolioData;
  if (!data) return;

  const get = (id) => document.getElementById(id);
  const clean = (value) => typeof value === "string" ? value.trim() : "";
  const strings = (values = []) => values.map(clean).filter(Boolean);
  const iconPaths = {
    "arrow-up-right": "M6 18 18 6M8 6h10v10",
    "arrow-up": "M12 19V5m-6 6 6-6 6 6",
    menu: "M4 6h16M4 12h16M4 18h16",
    close: "m6 6 12 12M18 6 6 18",
    download: "M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4",
    file: "M7 3h7l4 4v14H7zM14 3v5h4M10 13h5m-5 4h5",
    send: "m3 4 18 8-18 8 4-8-4-8zm4 8h14",
    image: "M4 4h16v16H4zM4 17l5-5 4 4 2-2 5 5M15 9h.01",
    code: "m8 6-6 6 6 6m8-12 6 6-6 6m-6 2 4-16",
    browser: "M3 5h18v14H3zM3 9h18m-15 3h3m-3 3h8",
    server: "M4 4h16v7H4zm0 9h16v7H4zM7 7.5h.01M7 16.5h.01",
    database: "M4 6c0-2 4-3 8-3s8 1 8 3-4 3-8 3-8-1-8-3zm0 0v12c0 2 4 3 8 3s8-1 8-3V6M4 12c0 2 4 3 8 3s8-1 8-3",
    network: "M9 3h6v5H9zM3 16h5v5H3zm13 0h5v5h-5zM12 8v4m-6.5 4v-4h13v4",
    terminal: "M3 5h18v14H3zM6 10l3 2-3 2m6 0h4",
    layers: "m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5",
    award: "M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm-4 11-2 7 6-3 6 3-2-7",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    github: "M9 20c-4 1-4-2-6-2m12 4v-3.5a3 3 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 7a4.4 4.4 0 0 0-.1-3.3S17.3 3.4 15 5a12 12 0 0 0-6 0C6.7 3.4 5.7 3.7 5.7 3.7A4.4 4.4 0 0 0 5.6 7a4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.2V22",
    linkedin: "M4 9h4v11H4zm6 11V9h4v2c1-2 6-3 6 3v6h-4v-5c0-3-2-2-2 0v5zM6 4h.01",
    facebook: "M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h1V2.5a15 15 0 0 0-2.8-.5C11 2 10 4 10 7v2H7v4h3v8",
    link: "m10 14 4-4m-6 6-1 1a3 3 0 1 1-4-4l5-5a3 3 0 0 1 4 0m0 8a3 3 0 0 0 4 0l5-5a3 3 0 1 0-4-4l-1 1",
    stem: "M4 23C10 18 13 11 13 2m0 8C9 9 7 6 7 4c4 0 6 3 6 6zm-1 4c2-5 6-6 9-6-1 4-5 6-9 6zm-2 4C6 16 4 12 4 9c5 2 6 5 6 9zm-3 3c4-3 8-3 12-3-4 4-8 5-12 3zM13 7c0-4 3-6 5-7 0 3-2 6-5 7z",
  };

  function element(tag, className = "", content = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = content;
    return node;
  }

  function icon(name) {
    const namespace = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(namespace, "svg");
    const path = document.createElementNS(namespace, "path");
    svg.setAttribute("class", "icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    path.setAttribute("d", iconPaths[name]);
    svg.append(path);
    return svg;
  }

  function webUrl(value, base) {
    const input = clean(value);
    if (!input) return "";
    try {
      const url = new URL(input, base);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  }

  function assetUrl(value) {
    return webUrl(value, document.baseURI);
  }

  function externalLink(label, url, className = "text-link") {
    const link = element("a", className, label);
    link.href = url;
    if (!url.startsWith("mailto:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    return link;
  }

  function tags(values) {
    const list = element("ul", "tags");
    list.append(...values.map((value) => element("li", "", value)));
    return list;
  }

  document.querySelectorAll("[data-icon]").forEach((node) => node.append(icon(node.dataset.icon)));

  const name = clean(data.profile.name);
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => Array.from(part)[0]).join("").toUpperCase();
  const profileFields = {
    name,
    monogram: clean(data.profile.monogram) || initials,
    role: clean(data.profile.role),
    intro: clean(data.profile.intro),
  };
  document.querySelectorAll("[data-field]").forEach((node) => {
    const value = profileFields[node.dataset.field];
    if (value) node.textContent = value;
  });
  get("copyright-year").textContent = new Date().getFullYear();

  function updateMetadata() {
    const set = (key, value) => {
      let meta = document.querySelector(`meta[property="${key}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", key);
        document.head.append(meta);
      }
      meta.content = value;
    };
    if (name) {
      document.title = `${name} | Portfolio`;
      set("og:title", document.title);
    }
    const description = clean(data.seo.description) || clean(data.profile.intro);
    if (description) {
      document.querySelector('meta[name="description"]').content = description;
      set("og:description", description);
    }
    const siteUrl = webUrl(data.seo.siteUrl);
    const socialImage = webUrl(data.seo.socialImage, siteUrl || undefined);
    if (siteUrl) set("og:url", siteUrl);
    if (socialImage) set("og:image", socialImage);
  }

  function insertImage(container, source, alt, fallback, lazy = true) {
    const url = assetUrl(source);
    if (!url) {
      container.append(fallback);
      return;
    }
    const image = element("img");
    image.alt = alt;
    image.decoding = "async";
    if (lazy) image.loading = "lazy";
    image.addEventListener("error", () => image.replaceWith(fallback), { once: true });
    image.src = url;
    container.append(image);
    return image;
  }

  const profileMedia = get("profile-media");
  if (assetUrl(data.profile.image)) {
    const placeholder = profileMedia.firstElementChild;
    placeholder.remove();
    const portrait = insertImage(profileMedia, data.profile.image, clean(data.profile.imageAlt) || (name ? `Portrait of ${name}` : "Portfolio portrait"), placeholder, false);
    portrait.className = "portrait-photo";
    portrait.fetchPriority = "high";
  }
  updateMetadata();

  const about = data.about;
  if (clean(about.introduction)) get("about-intro").textContent = clean(about.introduction);
  const aboutFields = [
    ["Academic background", clean(about.academicBackground) || "[Add your program and field of study.]"],
    ["Professional interests", clean(about.professionalInterests) || "[Add the areas of technology you want to explore.]"],
    ["Career goals", clean(about.careerGoals) || "[Add your next academic or career goal.]"],
    ["Strengths", clean(about.strengths) || "[Add your relevant strengths.]"],
    ["Interests and hobbies", clean(about.hobbies)],
  ];
  for (const [label, value] of aboutFields) {
    if (!value) continue;
    const detail = element("div");
    detail.append(element("dt", "", label), element("dd", "", value));
    get("about-details").append(detail);
  }

  for (const entry of data.education.length ? data.education : [{}]) {
    const item = element("li");
    const details = element("div");
    details.append(
      element("h3", "", clean(entry.school) || "[School or university name]"),
      element("p", "", clean(entry.degree) || "[Degree or academic program]"),
      element("p", "", clean(entry.major) || "[Major or specialization]"),
    );
    const achievements = strings(entry.achievements);
    if (achievements.length) {
      const list = element("ul", "achievements");
      list.append(...achievements.map((achievement) => element("li", "", achievement)));
      details.append(list);
    }
    item.append(element("p", "period", clean(entry.period) || "[Attendance period]"), details);
    get("education-list").append(item);
  }

  const skillGroups = [
    ["programming", "Programming Languages", "code"],
    ["frontend", "Frontend Development", "browser"],
    ["backend", "Backend Development", "server"],
    ["databases", "Database Management", "database"],
    ["networking", "Networking", "network"],
    ["tools", "Development Tools", "terminal"],
    ["other", "Other Technical Skills", "layers"],
  ];
  for (const [key, title, symbol] of skillGroups) {
    const card = element("article", "card skill-card");
    const emblem = element("span", "section-icon");
    emblem.append(icon(symbol));
    const skills = strings(data.skills[key]);
    card.append(emblem, element("h3", "", title), skills.length ? tags(skills) : element("p", "", "[Add confirmed skills]"));
    get("skills-list").append(card);
  }

  const dialog = get("preview-dialog");
  get("close-preview").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });

  function mediaPlaceholder(label, symbol) {
    const outer = element("div", "media-placeholder");
    const inner = element("div");
    inner.append(icon(symbol), element("span", "", label));
    outer.append(inner);
    return outer;
  }

  function renderGallery(entries, kind) {
    const certificate = kind === "certificate";
    const label = certificate ? "Certificate" : "Project";
    const gallery = get(certificate ? "certificates-list" : "projects-list");
    const mediaLabel = certificate ? "Certificate image placeholder" : "Project screenshot placeholder";
    const symbol = certificate ? "award" : "browser";

    for (const [index, entry] of (entries.length ? entries : [{}]).entries()) {
      const title = clean(entry.title) || `${label} placeholder ${index + 1}`;
      const alt = clean(entry.imageAlt) || `${label} image for ${title}`;
      const card = element("article", `card ${kind}-card`);
      const media = element("div", "card-media");
      insertImage(media, entry.image, alt, mediaPlaceholder(mediaLabel, symbol));
      const body = element("div", "card-content");
      body.append(element("h3", "", title));
      const detail = certificate ? clean(entry.issuer) || "[Issuing organization]" : clean(entry.description) || "[Add a short project description.]";
      body.append(element("p", "", detail));

      const tech = certificate ? [] : strings(entry.technologies);
      const dateISO = clean(entry.dateISO);
      const issued = element(dateISO ? "time" : "span", "", clean(entry.date) || dateISO);
      if (dateISO) issued.dateTime = dateISO;
      if (certificate) {
        const dateLine = element("p", "", "Issued: ");
        dateLine.append(issued.textContent ? issued : "[Date issued]");
        body.append(dateLine);
      } else {
        body.append(tags(tech.length ? tech : ["[Technologies used]"]));
      }

      const actions = element("div", "actions");
      const view = element("button", "button button-outline", `View ${label}`);
      view.type = "button";
      view.setAttribute("aria-label", `View ${label.toLowerCase()}: ${title}`);
      view.setAttribute("aria-haspopup", "dialog");
      view.append(icon("arrow-up-right"));
      const links = (certificate
        ? [["Credential", webUrl(entry.credential)]]
        : [["GitHub", webUrl(entry.repository)], ["Live demo", webUrl(entry.demo)]]
      ).filter(([, url]) => url);
      const makeLinks = () => links.map(([text, url]) => {
        const link = externalLink(text, url);
        link.setAttribute("aria-label", `${text} for ${title}`);
        return link;
      });
      view.addEventListener("click", () => {
        get("preview-title").textContent = title;
        const content = get("preview-content");
        content.replaceChildren();
        insertImage(content, entry.image, alt, mediaPlaceholder(mediaLabel, symbol), false);
        content.append(element("p", "", detail));
        if (certificate && issued.textContent) {
          const date = element("p", "", "Issued: ");
          date.append(issued.cloneNode(true));
          content.append(date);
        }
        if (tech.length) content.append(tags(tech));
        if (links.length) {
          const previewActions = element("div", "actions");
          previewActions.append(...makeLinks());
          content.append(previewActions);
        }
        dialog.showModal();
      });
      actions.append(view, ...makeLinks());
      body.append(actions);
      card.append(media, body);
      gallery.append(card);
    }
  }

  renderGallery(data.projects, "project");
  renderGallery(data.certificates, "certificate");

  const username = clean(data.github.username);
  const githubProfile = /^[a-z\d](?:[a-z\d-]{0,38})$/i.test(username) ? `https://github.com/${username}` : "";
  const email = clean(data.contact.email);
  const emailUrl = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? `mailto:${email}` : "";
  const contacts = [
    ["Email", "mail", emailUrl, emailUrl ? email : "[Add an email address]"],
    ["GitHub", "github", webUrl(data.contact.github) || githubProfile, "[Add a GitHub profile]"],
    ["LinkedIn", "linkedin", webUrl(data.contact.linkedin), "[Add a LinkedIn profile]"],
  ];
  const facebook = webUrl(data.contact.facebook);
  if (facebook) contacts.push(["Facebook", "facebook", facebook, ""]);
  for (const record of data.contact.otherLinks) {
    const url = webUrl(record.url);
    if (clean(record.label) && url) contacts.push([clean(record.label), "link", url, ""]);
  }

  for (const [label, symbol, url, details] of contacts) {
    const item = element("li");
    const badge = element("span", "section-icon");
    badge.append(icon(symbol));
    item.append(badge, url ? externalLink(label === "Email" ? details : label, url) : element("p", "", details));
    get("contact-links").append(item);

    if (!url && label === "Email") continue;
    for (const id of ["hero-socials", "footer-socials"]) {
      const badgeLink = url ? externalLink("", url, "social-link") : element("span", "social-link social-placeholder");
      if (url) badgeLink.setAttribute("aria-label", label);
      else {
        badgeLink.setAttribute("role", "img");
        badgeLink.setAttribute("aria-label", `${label} profile placeholder`);
      }
      badgeLink.append(icon(symbol));
      get(id).append(badgeLink);
    }
  }
  if (!contacts.some(([label, , url]) => label !== "Email" && url)) {
    get("hero-socials").append(element("span", "social-note", "Social link placeholders"));
  }

  async function loadGitHub() {
    if (!data.github.showRepositories || !githubProfile) return;
    get("github-panel").hidden = false;
    const status = get("github-status");
    status.textContent = "Loading public repositories…";
    const maximum = Math.min(12, Math.max(1, Math.trunc(Number(data.github.maxRepositories)) || 6));
    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=${maximum}`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error("GitHub request failed");
      const repositories = await response.json();
      const cards = [];
      for (const repository of repositories) {
        const url = webUrl(repository.html_url);
        if (!url || new URL(url).origin !== "https://github.com") continue;
        const card = element("li", "card");
        card.append(externalLink(repository.name, url));
        if (repository.description) card.append(element("p", "", repository.description));
        cards.push(card);
      }
      get("github-list").append(...cards);
      status.textContent = cards.length ? "" : "No public repositories are available.";
    } catch {
      const profileLink = externalLink("Open GitHub profile", githubProfile);
      status.replaceChildren("Public repositories could not be loaded. ", profileLink);
    }
  }

  async function setupResume() {
    if (clean(data.resume.summary)) get("resume-summary").textContent = clean(data.resume.summary);
    const url = assetUrl(data.resume.file);
    if (!url || new URL(url).origin !== location.origin) return;
    const status = get("resume-status");
    status.textContent = "Checking resume availability…";
    try {
      const response = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(8000) });
      if (!response.ok || !/^application\/pdf(?:;|$)/i.test(response.headers.get("content-type") || "") ||
        response.headers.get("content-length") === "0") throw new Error("PDF unavailable");
      document.querySelectorAll("[data-resume-download]").forEach((link) => {
        link.href = url;
        link.hidden = false;
      });
      get("resume-unavailable").hidden = true;
      status.hidden = true;
      if (data.resume.preview) {
        const link = get("resume-preview");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.hidden = false;
      }
    } catch {
      status.textContent = "The resume file is unavailable.";
    }
  }

  const form = get("contact-form");
  const submit = get("contact-submit");
  const note = get("contact-note");
  const formStatus = get("form-status");
  const endpoint = assetUrl(data.contact.formEndpoint);
  const canSend = Boolean(endpoint && (new URL(endpoint).protocol === "https:" || new URL(endpoint).origin === location.origin));
  let sending = false;
  if (canSend) {
    submit.disabled = false;
    note.textContent = "All fields are required.";
  }

  for (const field of [form.elements.name, form.elements.subject, form.elements.message]) {
    field.addEventListener("input", () => {
      field.setCustomValidity(field.value && !field.value.trim() ? "Enter a value containing more than spaces." : "");
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!canSend || sending || !form.reportValidity()) return;
    const fields = new FormData(form);
    const payload = new URLSearchParams();
    for (const [key, value] of fields) payload.set(key, value.trim());
    sending = true;
    submit.disabled = true;
    formStatus.textContent = "Sending…";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw new Error("Message rejected");
      if (response.status !== 204) {
        const result = await response.json();
        if (result.success !== true && result.ok !== true) throw new Error("Delivery unconfirmed");
      }
      form.reset();
      formStatus.textContent = "Your message was submitted.";
    } catch {
      formStatus.textContent = emailUrl
        ? "Delivery could not be confirmed. You can use the email link to get in touch."
        : "Delivery could not be confirmed. Please try again later.";
    } finally {
      sending = false;
      submit.disabled = false;
    }
  });

  const menu = document.querySelector(".menu-toggle");
  const nav = get("site-nav");
  const navLinks = Array.from(nav.querySelectorAll("a"));
  const mobile = matchMedia("(max-width: 60rem)");
  const sections = navLinks.map((link) => get(link.hash.slice(1)));

  function setMenu(open, returnFocus = false) {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menu.firstElementChild.replaceChildren(icon(open ? "close" : "menu"));
    nav.classList.toggle("is-open", open);
    nav.inert = mobile.matches && !open;
    if (returnFocus) menu.focus();
  }

  function markSection(id) {
    for (const link of navLinks) {
      if (link.hash === `#${id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  document.documentElement.classList.add("enhanced");
  menu.hidden = false;
  setMenu(false);
  mobile.addEventListener("change", () => setMenu(false));
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !mobile.matches) return;
    const section = get(link.hash.slice(1));
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) setMenu(false, true);
  });
  const header = document.querySelector(".header-inner");
  document.addEventListener("click", (event) => {
    if (nav.classList.contains("is-open") && !event.composedPath().includes(header)) setMenu(false);
  });

  let frame = 0;
  function updateSection() {
    const cutoff = document.querySelector(".site-header").offsetHeight + 48;
    const current = sections.findLast((section) => section.getBoundingClientRect().top <= cutoff);
    const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
    markSection(atBottom ? "contact" : current?.id || "home");
    frame = 0;
  }
  function queueSectionUpdate() {
    if (!frame) frame = requestAnimationFrame(updateSection);
  }
  window.addEventListener("scroll", queueSectionUpdate, { passive: true });
  window.addEventListener("resize", queueSectionUpdate);
  queueSectionUpdate();

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("pending");
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll(".reveal").forEach((node) => {
      if (node.getBoundingClientRect().top >= innerHeight) node.classList.add("pending");
      observer.observe(node);
    });
  }

  setupResume();
  loadGitHub();
})();
