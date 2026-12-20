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
    "arrow-down": "M12 5v14m-6-6 6 6 6-6",
    menu: "M4 6h16M4 12h16M4 18h16",
    close: "m6 6 12 12M18 6 6 18",
    search: "M20 20l-4-4m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
    download: "M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4",
    file: "M7 3h7l4 4v14H7zM14 3v5h4M10 13h5m-5 4h5",
    send: "m3 4 18 8-18 8 4-8-4-8zm4 8h14",
    image: "M4 4h16v16H4zM4 17l5-5 4 4 2-2 5 5M15 9h.01",
    video: "M3 5h18v14H3zM10 9l5 3-5 3z",
    play: "M8 4l13 8-13 8z",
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

  function waitForAnimation(node) {
    return Promise.allSettled(node.getAnimations().map((animation) => animation.finished));
  }

  const entry = get("portfolio-entry");
  const portfolio = get("portfolio");
  const openLetter = get("open-letter");
  const closeLetter = get("close-letter");

  function showPortfolio(skipMotion = false) {
    entry.classList.remove("is-opening", "is-closing");
    entry.hidden = true;
    portfolio.classList.toggle("skip-motion", skipMotion);
    portfolio.hidden = false;
    openLetter.setAttribute("aria-expanded", "true");
    updateHeaderOffset();

    const main = get("main");
    const requestedSection = get(location.hash.slice(1));
    const destination = main.contains(requestedSection) && requestedSection !== get("home")
      ? requestedSection : get("hero-title");
    if (destination.id === "hero-title") {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      destination.tabIndex = -1;
      destination.scrollIntoView({ behavior: "instant" });
    }
    destination.focus({ preventScroll: true });
    observeReveals();
    queueSectionUpdate();
  }

  openLetter.addEventListener("click", async () => {
    if (entry.classList.contains("is-opening")) {
      showPortfolio(true);
      return;
    }
    entry.classList.remove("is-closing");
    entry.classList.add("is-opening");
    await waitForAnimation(get("envelope-note"));
    if (entry.classList.contains("is-opening")) showPortfolio();
  });
  closeLetter.addEventListener("click", async () => {
    setMenu(false);
    portfolio.hidden = true;
    revealObserver?.disconnect();
    entry.classList.add("is-closing");
    entry.hidden = false;
    openLetter.setAttribute("aria-expanded", "false");
    if (location.hash && location.hash !== "#home") history.replaceState(history.state, "", "#home");
    window.scrollTo({ top: 0, behavior: "instant" });
    openLetter.focus({ preventScroll: true });
    await waitForAnimation(entry.querySelector(".envelope-flap"));
    entry.classList.remove("is-closing");
  });

  const about = data.about;
  if (clean(about.introduction)) get("about-intro").textContent = clean(about.introduction);
  const aboutFields = [
    ["Academic background", clean(about.academicBackground) || "[Add your program and field of study.]"],
    ["Professional interests", clean(about.professionalInterests)],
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
    );
    for (const detail of strings([entry.major, entry.yearLevel])) {
      details.append(element("p", "", detail));
    }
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
    const skills = strings(data.skills[key]);
    if (!skills.length) continue;
    const card = element("article", "card skill-card");
    const emblem = element("span", "section-icon");
    emblem.append(icon(symbol));
    card.append(emblem, element("h3", "", title), tags(skills));
    get("skills-list").append(card);
  }

  const dialog = get("preview-dialog");
  const previewContent = get("preview-content");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let previewTrigger;
  let certificatePreview;
  let openingCertificate;
  let closingPreview = false;
  let releasePreviewVideo;

  function showPreview(title, trigger, kind) {
    get("preview-title").textContent = title;
    dialog.dataset.preview = kind;
    previewTrigger = trigger;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  async function flyCertificate(tucked, opening, preview, image, returning = false) {
    // The animated copy sits in the dialog's top layer. Crop it at the pocket
    // edge until the bottom of the paper clears the envelope.
    const liftedTop = Math.max(8, opening - tucked.height - 5);
    const lifted = { ...tucked.toJSON(), top: liftedTop, bottom: liftedTop + tucked.height };
    const frame = (rect, visibleTop, visibleBottom) => {
      const top = Math.min(100, Math.max(0, (visibleTop - rect.top) / rect.height * 100));
      const bottom = Math.min(100 - top, Math.max(0, (rect.bottom - visibleBottom) / rect.height * 100));
      return {
        transform: `translate(${rect.left}px, ${rect.top}px) scale(${rect.width / tucked.width}, ${rect.height / tucked.height})`,
        clipPath: `inset(${top}% 0 ${bottom}% 0)`,
      };
    };
    const previewTop = returning ? dialog.querySelector(".dialog-header").getBoundingClientRect().bottom : 0;
    const previewBottom = Math.min(innerHeight, dialog.getBoundingClientRect().bottom);
    const flyer = image.cloneNode();
    flyer.className = "certificate-in-flight";
    flyer.alt = "";
    flyer.setAttribute("aria-hidden", "true");
    flyer.loading = "eager";
    flyer.style.width = `${tucked.width}px`;
    flyer.style.height = `${tucked.height}px`;
    dialog.append(flyer);

    const animation = flyer.animate([
      { ...frame(tucked, 0, opening), easing: "ease-in-out" },
      { ...frame(lifted, 0, opening), offset: .43, easing: "cubic-bezier(.3, 0, .22, 1)" },
      frame(preview, previewTop, previewBottom),
    ], { duration: 560, direction: returning ? "reverse" : "normal", fill: "both" });
    const finish = () => animation.finish();
    window.addEventListener("resize", finish, { once: true });
    reducedMotion.addEventListener("change", finish, { once: true });
    await waitForAnimation(flyer);
    window.removeEventListener("resize", finish);
    reducedMotion.removeEventListener("change", finish);
    flyer.remove();
  }

  function pocketOpening(trigger) {
    const pocket = trigger.querySelector(".certificate-pocket").getBoundingClientRect();
    return pocket.top + pocket.height * .025;
  }

  async function openCertificate(title, trigger, sheetImage, previewImage) {
    if (reducedMotion.matches || !sheetImage?.naturalWidth || !previewImage) {
      showPreview(title, trigger, "certificate");
      return;
    }
    // Supply the intrinsic dimensions so the destination is stable before paint.
    previewImage.width = sheetImage.naturalWidth;
    previewImage.height = sheetImage.naturalHeight;
    const tucked = sheetImage.getBoundingClientRect();
    const opening = pocketOpening(trigger);
    certificatePreview = { sheetImage, previewImage };
    trigger.classList.add("is-previewed");
    dialog.dataset.sheetMotion = "opening";
    showPreview(title, trigger, "certificate");
    await flyCertificate(tucked, opening, previewImage.getBoundingClientRect(), sheetImage);
    delete dialog.dataset.sheetMotion;
  }

  async function closePreview() {
    if (!dialog.open || closingPreview) return;
    closingPreview = true;
    if (openingCertificate) await openingCertificate;
    if (dialog.open && certificatePreview && !reducedMotion.matches) {
      const { sheetImage, previewImage } = certificatePreview;
      const tucked = sheetImage.getBoundingClientRect();
      const preview = previewImage.getBoundingClientRect();
      if (tucked.width && preview.width) {
        dialog.dataset.sheetMotion = "returning";
        await flyCertificate(tucked, pocketOpening(previewTrigger), preview, sheetImage, true);
      }
    }
    if (dialog.open) dialog.close();
  }

  get("close-preview").addEventListener("click", closePreview);
  dialog.addEventListener("cancel", (event) => {
    if (dialog.dataset.preview !== "certificate") return;
    event.preventDefault();
    closePreview();
  });
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    delete dialog.dataset.sheetMotion;
    certificatePreview = undefined;
    openingCertificate = undefined;
    closingPreview = false;
    releasePreviewVideo?.();
    releasePreviewVideo = undefined;
    previewContent.replaceChildren();
    previewTrigger.classList.remove("is-previewed");
    if (!previewTrigger.closest("[hidden]")) previewTrigger.focus({ preventScroll: true });
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) closePreview();
  });

  function mediaPlaceholder(label, symbol) {
    const outer = element("span", "media-placeholder");
    const inner = element("span");
    inner.append(icon(symbol), element("span", "", label));
    outer.append(inner);
    return outer;
  }

  function renderGallery(entries, kind, gallery, dateLabel = "Issued") {
    const certificate = kind === "certificate";
    const label = certificate ? "Certificate" : "Project";
    const mediaLabel = certificate ? "Certificate image placeholder" : "Project screenshot placeholder";
    const symbol = certificate ? "award" : "browser";

    for (const [index, entry] of (entries.length ? entries : [{}]).entries()) {
      const title = clean(entry.title) || `${label} placeholder ${index + 1}`;
      const alt = clean(entry.imageAlt) || `${label} image for ${title}`;
      const card = element("article", `card ${kind}-card`);
      const view = element("button", certificate ? "card-media" : "button button-outline", certificate ? "" : `View ${label}`);
      view.type = "button";
      view.setAttribute("aria-label", `View ${label.toLowerCase()}: ${title}`);
      view.setAttribute("aria-haspopup", "dialog");
      const media = certificate ? view : element("div", "card-media");
      const sheet = certificate ? element("span", "certificate-sheet") : media;
      const sheetImage = insertImage(sheet, entry.image, certificate ? "" : alt, mediaPlaceholder(mediaLabel, symbol));
      if (certificate) {
        const envelope = element("span", "certificate-envelope");
        envelope.setAttribute("aria-hidden", "true");
        const pocket = element("span", "certificate-pocket");
        pocket.append(element("span", "certificate-fold"));
        const action = element("span", "media-action", "Preview");
        action.append(icon("arrow-up-right"));
        envelope.append(element("span", "certificate-flap"), element("span", "certificate-back"), sheet, pocket, action);
        media.append(envelope);
      } else {
        view.append(icon("arrow-up-right"));
      }
      const body = element("div", "card-content");
      body.append(element(certificate ? "h4" : "h3", "", title));
      const detail = certificate ? clean(entry.issuer) || "[Issuing organization]" : clean(entry.description) || "[Add a short project description.]";
      const description = certificate ? clean(entry.description) : "";
      body.append(element("p", "", detail));
      if (description) body.append(element("p", "", description));

      const tech = certificate ? [] : strings(entry.technologies);
      const dateISO = clean(entry.dateISO);
      const issued = element(dateISO ? "time" : "span", "", clean(entry.date) || dateISO);
      if (dateISO) issued.dateTime = dateISO;
      if (certificate) {
        const dateLine = element("p", "", `${dateLabel}: `);
        dateLine.append(issued.textContent ? issued : "[Date issued]");
        body.append(dateLine);
      } else {
        body.append(tags(tech.length ? tech : ["[Technologies used]"]));
      }

      const actions = element("div", "actions");
      const links = (certificate
        ? [["Open PDF", assetUrl(entry.file)], ["Verify credential", webUrl(entry.credential)]]
        : [["GitHub", webUrl(entry.repository)], ["Live demo", webUrl(entry.demo)]]
      ).filter(([, url]) => url);
      const makeLinks = () => links.map(([text, url]) => {
        const link = externalLink(text, url);
        link.setAttribute("aria-label", `${text} for ${title}`);
        return link;
      });
      view.addEventListener("click", () => {
        if (dialog.open || closingPreview) return;
        previewContent.replaceChildren();
        const previewImage = insertImage(previewContent, entry.image, alt, mediaPlaceholder(mediaLabel, symbol), false);
        previewContent.append(element("p", "", detail));
        if (description) previewContent.append(element("p", "", description));
        if (certificate && issued.textContent) {
          const date = element("p", "", `${dateLabel}: `);
          date.append(issued.cloneNode(true));
          previewContent.append(date);
        }
        if (tech.length) previewContent.append(tags(tech));
        if (links.length) {
          const previewActions = element("div", "actions");
          previewActions.append(...makeLinks());
          previewContent.append(previewActions);
        }
        if (certificate) openingCertificate = openCertificate(title, view, sheetImage, previewImage);
        else showPreview(title, view, kind);
      });
      if (!certificate) actions.append(view);
      actions.append(...makeLinks());
      if (actions.childElementCount) body.append(actions);
      card.append(media, body);
      gallery.append(card);
    }
  }

  renderGallery(data.certificates, "certificate", get("certificates-list"));
  if (data.dictCertificates.length) {
    get("dict-certificates-empty").hidden = true;
    renderGallery(data.dictCertificates, "certificate", get("dict-certificates-list"), "Completed");
  }

  for (const [category, entries] of Object.entries(data.aiVideos)) {
    const gallery = get(`ai-${category}-list`);
    for (const entry of entries) {
      const source = assetUrl(entry.file);
      if (!source) continue;
      const card = element("article", "card video-card");
      const view = element("button", "card-media");
      view.type = "button";
      view.setAttribute("aria-label", `Open video: ${entry.title}`);
      view.setAttribute("aria-haspopup", "dialog");
      const thumbnail = element("span", "invitation-poster");
      const posterImage = insertImage(thumbnail, entry.poster, "", mediaPlaceholder("Video preview unavailable", "video"));
      const play = element("span", "media-action");
      play.append(icon("play"));
      view.append(thumbnail, play);

      const player = element("video");
      let resumeTime = 0;
      player.controls = true;
      player.playsInline = true;
      player.preload = "none";
      player.setAttribute("aria-label", entry.title);
      const poster = assetUrl(entry.poster);
      if (poster) player.poster = poster;
      player.addEventListener("loadedmetadata", () => {
        if (player.videoWidth) player.style.setProperty("--video-ratio", `${player.videoWidth} / ${player.videoHeight}`);
      });
      const body = element("div", "card-content");
      body.append(element("h3", "", entry.title));
      const description = clean(entry.description);
      if (description) body.append(element("p", "", description));
      view.addEventListener("click", () => {
        if (dialog.open || closingPreview) return;
        if (!player.style.getPropertyValue("--video-ratio") && posterImage?.naturalWidth) {
          player.style.setProperty("--video-ratio", `${posterImage.naturalWidth} / ${posterImage.naturalHeight}`);
        }
        player.src = source;
        if (resumeTime) player.currentTime = resumeTime;
        releasePreviewVideo = () => {
          resumeTime = player.ended ? 0 : player.currentTime;
          player.pause();
          player.removeAttribute("src");
          player.load();
        };
        previewContent.replaceChildren(player);
        if (description) previewContent.append(element("p", "", description));
        showPreview(entry.title, view, "video");
        player.play().catch(() => {
          // The native controls let the visitor start playback if the browser blocks it.
        });
      });
      card.append(view, body);
      gallery.append(card);
    }
    get(`ai-${category}-empty`).hidden = gallery.childElementCount > 0;
  }

  for (const switcher of document.querySelectorAll(".panel-switcher")) {
    const gallery = switcher.closest("section");
    const search = gallery.querySelector('input[type="search"]');
    const status = gallery.querySelector(".gallery-status");
    const tabs = Array.from(switcher.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => get(tab.getAttribute("aria-controls")));
    const itemsByPanel = panels.map((panel) => Array.from(panel.querySelectorAll(".card"), (card) => ({
      card,
      text: Array.from(card.querySelectorAll(".card-content :is(h3, h4, p)"), (part) => part.textContent)
        .join(" ").toLocaleLowerCase(),
    })));
    let active = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");

    function filterGallery() {
      const query = search.value.trim().toLocaleLowerCase();
      const terms = query ? query.split(/\s+/) : [];
      const items = itemsByPanel[active];
      let matches = 0;
      for (const { card, text } of items) {
        card.hidden = !terms.every((term) => text.includes(term));
        if (!card.hidden) matches++;
      }
      const message = matches === 0 ? "No matches found." : `${matches} ${matches === 1 ? "result" : "results"}`;
      status.textContent = query && items.length ? message : "";
    }

    function activateTab(index) {
      if (active === index) return;
      tabs[active].setAttribute("aria-selected", "false");
      tabs[active].tabIndex = -1;
      panels[active].hidden = true;
      panels[active].classList.remove("category-enter");
      active = index;
      tabs[active].setAttribute("aria-selected", "true");
      tabs[active].tabIndex = 0;
      filterGallery();
      panels[active].classList.add("category-enter");
      panels[active].hidden = false;
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(index));
      tab.addEventListener("keydown", (event) => {
        let next;
        switch (event.key) {
          case "ArrowRight": next = (index + 1) % tabs.length; break;
          case "ArrowLeft": next = (index - 1 + tabs.length) % tabs.length; break;
          case "Home": next = 0; break;
          case "End": next = tabs.length - 1; break;
          default: return;
        }
        event.preventDefault();
        activateTab(next);
        tabs[next].focus();
      });
    });
    search.addEventListener("input", filterGallery);
    filterGallery();
  }

  const username = clean(data.github.username);
  const githubProfile = /^[a-z\d](?:[a-z\d-]{0,38})$/i.test(username) ? `https://github.com/${username}` : "";
  const email = clean(data.contact.email);
  const emailUrl = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? `mailto:${email}` : "";
  const contacts = [
    ["Email", "mail", emailUrl],
    ["GitHub", "github", webUrl(data.contact.github) || githubProfile],
    ["LinkedIn", "linkedin", webUrl(data.contact.linkedin)],
    ["Facebook", "facebook", webUrl(data.contact.facebook)],
  ];
  for (const record of data.contact.otherLinks) {
    const url = webUrl(record.url);
    if (clean(record.label) && url) contacts.push([clean(record.label), "link", url]);
  }

  for (const [label, symbol, url] of contacts) {
    if (!url) continue;
    const item = element("li");
    const badge = element("span", "section-icon");
    badge.append(icon(symbol));
    const contactLink = externalLink(label === "Email" ? email : label, url);
    if (symbol === "facebook") {
      contactLink.classList.add("contact-icon-link");
      contactLink.replaceChildren(badge, element("span", "contact-link-label", label));
      item.append(contactLink);
    } else {
      item.append(badge, contactLink);
    }
    get("contact-links").append(item);

    for (const id of ["hero-socials", "footer-socials"]) {
      const badgeLink = externalLink("", url, "social-link");
      badgeLink.setAttribute("aria-label", label);
      badgeLink.append(icon(symbol));
      get(id).append(badgeLink);
    }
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
    const summary = get("resume-summary");
    summary.textContent = clean(data.resume.summary);
    summary.hidden = !summary.textContent;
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
      get("resume-actions").hidden = false;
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
  const formStatus = get("form-status");
  const endpoint = assetUrl(data.contact.formEndpoint);
  const canSend = Boolean(endpoint && (new URL(endpoint).protocol === "https:" || new URL(endpoint).origin === location.origin));
  let sending = false;
  if (canSend) {
    form.hidden = false;
    submit.disabled = false;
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
  const menuLabel = menu.querySelector(".menu-label");
  const siteHeader = document.querySelector(".site-header");
  const header = siteHeader.querySelector(".header-inner");
  const nav = get("site-nav");
  const navLinks = Array.from(nav.querySelectorAll("a"));
  const mobile = matchMedia("(max-width: 60rem)");
  const sections = navLinks.map((link) => get(link.hash.slice(1)));

  function setMenu(open, returnFocus = false) {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    menu.firstElementChild.replaceChildren(icon(open ? "close" : "menu"));
    menuLabel.textContent = open ? "Close" : "Menu";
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
  mobile.addEventListener("change", () => {
    const focus = document.activeElement;
    setMenu(false, mobile.matches && nav.contains(focus));
    if (!mobile.matches && focus === menu) nav.querySelector("[aria-current]")?.focus();
  });
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const section = get(link.hash.slice(1));
    section.tabIndex = -1;
    if (mobile.matches) setMenu(false);
    section.focus({ preventScroll: true });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      event.preventDefault();
      setMenu(false, true);
    }
  });
  header.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget) && nav.classList.contains("is-open")) setMenu(false);
  });
  document.addEventListener("click", (event) => {
    if (nav.classList.contains("is-open") && !event.composedPath().includes(header)) setMenu(false);
  });

  let frame = 0;
  function updateSection() {
    frame = 0;
    if (portfolio.hidden) return;
    const cutoff = siteHeader.offsetHeight + 20;
    const current = sections.findLast((section) => section.getBoundingClientRect().top <= cutoff);
    const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
    markSection(atBottom ? "contact" : current?.id || "home");
  }
  function queueSectionUpdate() {
    if (!frame) frame = requestAnimationFrame(updateSection);
  }
  function updateHeaderOffset() {
    if (portfolio.hidden) return;
    document.documentElement.style.setProperty("--sticky-header-height", `${siteHeader.offsetHeight}px`);
    queueSectionUpdate();
  }
  if ("ResizeObserver" in window) new ResizeObserver(updateHeaderOffset).observe(siteHeader);
  window.addEventListener("scroll", queueSectionUpdate, { passive: true });
  window.addEventListener("resize", updateHeaderOffset);
  queueSectionUpdate();

  const revealObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove("pending");
      observer.unobserve(entry.target);
    }
  }) : null;

  function observeReveals() {
    if (!revealObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".reveal").forEach((node) => {
      const belowViewport = node.getBoundingClientRect().top >= innerHeight;
      node.classList.toggle("pending", belowViewport);
      if (belowViewport) revealObserver.observe(node);
    });
  }

  function openLinkedSection() {
    const section = get(location.hash.slice(1));
    if (portfolio.hidden && (section === get("main") || sections.includes(section))) showPortfolio(true);
  }

  window.addEventListener("hashchange", openLinkedSection);
  openLinkedSection();
  setupResume();
  loadGitHub();
})();
