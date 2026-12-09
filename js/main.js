(function () {
  const projects = window.PROJECTS || [];
  // Which image kinds this page shows, from <body data-show="photo"> or "drawing model".
  const kinds = (document.body.dataset.show || "photo").split(/\s+/);
  const listEl = document.getElementById("projects");
  const tabsEl = document.getElementById("job-tabs");

  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "text") node.textContent = v;
      else node.setAttribute(k, v);
    }
    children.forEach((c) => c && node.appendChild(c));
    return node;
  };

  // Lightbox (shared by both pages)
  const box = document.getElementById("lightbox");
  const boxImg = document.getElementById("lightbox-img");
  const boxCap = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  let opener = null;
  function openBox(img, trigger) {
    opener = trigger;
    boxImg.src = img.src;
    boxImg.alt = img.alt;
    boxCap.textContent = img.alt;
    box.classList.add("open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }
  function closeBox() {
    box.classList.remove("open");
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  if (box) {
    closeBtn.addEventListener("click", closeBox);
    box.addEventListener("click", (e) => { if (e.target === box) closeBox(); });
    document.addEventListener("keydown", (e) => {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") closeBox();
      if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); } // keep focus in the dialog
    });
  }

  // Project sections
  const onPhotosPage = kinds.includes("photo");
  const shown = projects
    .map((p) => ({ ...p, images: p.images.filter((i) => kinds.includes(i.kind)
      || (!onPhotosPage && p.photosOnDrawings && i.kind === "photo")) }))
    .filter((p) => p.images.length);

  function buildArticle(p) {
    const shots = el("div", { class: "shots" });
    p.images.forEach((img) => {
      const btn = el("button", { type: "button", "aria-label": `Enlarge: ${img.alt}` }, [
        el("img", { src: img.src, alt: img.alt, class: img.kind, "data-kind": img.kind, loading: "lazy" }),
      ]);
      btn.addEventListener("click", () => openBox(img, btn));
      shots.append(btn);
    });
    const chips = el("ul", { class: "chips", "aria-label": "Software" },
      p.software.map((s) => el("li", { text: s })));
    // Cross-links: photos page -> this job's drawings tab; drawings page -> back to its photos.
    const full = projects.find((q) => q.id === p.id);
    const hasDrawings = full.images.some((i) => i.kind === "drawing" || i.kind === "model");
    const hasPhotos = full.images.some((i) => i.kind === "photo" || i.kind === "render");
    let jump = null;
    if (onPhotosPage && hasDrawings) {
      jump = el("a", { class: "btn drawings-link", href: `drawings.html#${p.id}`, text: "See detailed drawings" });
    }
    const head = [el("h3", { text: p.title }),
      el("p", { class: "meta", text: [p.role, p.year].filter(Boolean).join(", ") }),
      el("p", { class: "summary", text: p.summary })];
    const body = onPhotosPage ? [...head, shots, jump] : [...head, chips, jump, shots];
    return el("article", { class: "project", id: p.id }, body);
  }

  const hashId = () => decodeURIComponent(location.hash.slice(1));

  if (listEl) {
    const articles = shown.map(buildArticle);
    listEl.replaceChildren(...articles);

    if (onPhotosPage) {
      // Sections are built after the browser tried to follow #job-id, so jump now.
      const target = location.hash && document.getElementById(hashId());
      if (target) {
        const go = () => target.scrollIntoView({ block: "start", behavior: "instant" });
        requestAnimationFrame(go);
        window.addEventListener("load", go, { once: true }); // again once images settle
      }
    } else if (tabsEl) {
      // Drawings page: one tab per job; only the selected job's drawings are shown.
      const tabs = shown.map((p) => el("a", {
        class: "tab", role: "tab", id: `tab-${p.id}`, href: `#${p.id}`, "aria-controls": p.id, text: p.title,
      }));
      tabsEl.replaceChildren(...tabs);
      articles.forEach((a) => { a.setAttribute("role", "tabpanel"); a.setAttribute("aria-labelledby", `tab-${a.id}`); });
      const select = (id, scroll) => {
        const pick = shown.some((p) => p.id === id) ? id : shown[0].id;
        articles.forEach((a) => { a.hidden = a.id !== pick; });
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t.getAttribute("aria-controls") === pick)));
        const active = tabs.find((t) => t.getAttribute("aria-controls") === pick);
        active.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
        const back = document.getElementById("back-to-photos");
        if (back) back.href = `index.html#${pick}`;
        if (scroll) {
          // Put the job's title just below the pinned header + tab bar.
          const article = articles.find((a) => a.id === pick);
          const header = document.querySelector(".site-header");
          const bar = document.getElementById("tabbar") || tabsEl;
          const offset = (header ? header.offsetHeight : 0) + bar.offsetHeight + 12;
          const y = article.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
        }
      };
      select(hashId(), Boolean(location.hash));
      window.addEventListener("hashchange", () => select(hashId(), true));
      if (location.hash) {
        // Fonts and images change the layout above the job after first paint: re-align once settled.
        const settle = () => select(hashId(), true);
        window.addEventListener("load", settle, { once: true });
        if (document.fonts) document.fonts.ready.then(settle);
      }
    }
  }

  // Size the hero dimension line to the widest line of the wrapped headline.
  const headline = document.getElementById("headline");
  const dim = document.querySelector(".dim");
  function fitDimension() {
    if (!headline || !dim) return;
    dim.style.width = "";
    const range = document.createRange();
    range.selectNodeContents(headline);
    const widest = Math.max(...[...range.getClientRects()].map((r) => r.width));
    if (Number.isFinite(widest) && widest > 0) dim.style.width = `${Math.ceil(widest)}px`;
  }
  fitDimension();
  window.addEventListener("resize", fitDimension);
  if (document.fonts) document.fonts.ready.then(fitDimension);
})();
