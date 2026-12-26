(function () {
  const projects = window.PROJECTS || [];
  const page = document.body.dataset.page || "profile";
  const listEl = document.getElementById("projects");
  const filtersEl = document.getElementById("project-filters");

  const PHOTO_KINDS = ["photo", "render"];
  const DRAWING_KINDS = ["drawing", "model"];

  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "text") node.textContent = v;
      else if (v !== undefined && v !== null) node.setAttribute(k, v);
    }
    children.forEach((c) => c && node.appendChild(c));
    return node;
  };

  const photosOf = (p) => p.images.filter((i) => PHOTO_KINDS.includes(i.kind));
  const drawingsOf = (p) => p.images.filter((i) => DRAWING_KINDS.includes(i.kind));
  const hashId = () => decodeURIComponent((location.hash || "").replace(/^#/, ""));

  /* ---------- Nav ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }));
  }

  /* ---------- Copy email ---------- */
  const copyBtn = document.getElementById("copy-email");
  const copyStatus = document.getElementById("copy-status");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "akhil7232tinku@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (copyStatus) copyStatus.textContent = "Email copied: " + email;
      } catch (err) {
        if (copyStatus) copyStatus.textContent = "Copy this email: " + email;
      }
    });
  }

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const stage = document.getElementById("lightbox-stage");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");
  const lbState = {
    items: [],
    index: 0,
    scale: 1,
    x: 0,
    y: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    pinchStart: 0,
    pinchScale: 1,
    opener: null,
  };

  function clampPan() {
    if (lbState.scale <= 1) {
      lbState.x = 0;
      lbState.y = 0;
      return;
    }
    const stageRect = stage.getBoundingClientRect();
    const baseW = lbImg.offsetWidth || stageRect.width;
    const baseH = lbImg.offsetHeight || stageRect.height;
    const maxX = Math.max(48, (baseW * lbState.scale - stageRect.width) / 2 + 48);
    const maxY = Math.max(48, (baseH * lbState.scale - stageRect.height) / 2 + 48);
    lbState.x = Math.min(maxX, Math.max(-maxX, lbState.x));
    lbState.y = Math.min(maxY, Math.max(-maxY, lbState.y));
  }
  function applyTransform() {
    clampPan();
    lbImg.style.transform = `translate(${lbState.x}px, ${lbState.y}px) scale(${lbState.scale})`;
  }
  function resetView() {
    lbState.scale = 1;
    lbState.x = 0;
    lbState.y = 0;
    applyTransform();
  }
  function setScale(next, cx, cy) {
    const prev = lbState.scale;
    lbState.scale = Math.min(6, Math.max(1, next));
    if (lbState.scale === 1) {
      lbState.x = 0;
      lbState.y = 0;
    } else if (cx != null && cy != null) {
      const rect = stage.getBoundingClientRect();
      const ox = cx - rect.left - rect.width / 2;
      const oy = cy - rect.top - rect.height / 2;
      const ratio = lbState.scale / prev;
      lbState.x = ox - (ox - lbState.x) * ratio;
      lbState.y = oy - (oy - lbState.y) * ratio;
    }
    applyTransform();
  }
  function showLightboxItem() {
    const item = lbState.items[lbState.index];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCap.textContent = `${item.alt}  ·  ${lbState.index + 1} / ${lbState.items.length}`;
    resetView();
  }
  function openLightbox(items, index, trigger) {
    lbState.items = items;
    lbState.index = index;
    lbState.opener = trigger || null;
    showLightboxItem();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightbox-close").focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    if (document.getElementById("drawing-drawer").hidden) document.body.style.overflow = "";
    if (lbState.opener) lbState.opener.focus();
  }
  function stepLightbox(dir) {
    if (!lbState.items.length) return;
    lbState.index = (lbState.index + dir + lbState.items.length) % lbState.items.length;
    showLightboxItem();
  }

  if (lightbox) {
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));
    document.getElementById("lb-zoom-in").addEventListener("click", () => setScale(lbState.scale + 0.35));
    document.getElementById("lb-zoom-out").addEventListener("click", () => setScale(lbState.scale - 0.35));
    document.getElementById("lb-reset").addEventListener("click", resetView);

    stage.addEventListener("wheel", (e) => {
      if (lightbox.hidden) return;
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.18 : 0.18;
      setScale(lbState.scale + delta, e.clientX, e.clientY);
    }, { passive: false });

    stage.addEventListener("pointerdown", (e) => {
      if (lbState.scale <= 1) return;
      lbState.dragging = true;
      lbState.lastX = e.clientX;
      lbState.lastY = e.clientY;
      stage.classList.add("panning");
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!lbState.dragging) return;
      lbState.x += e.clientX - lbState.lastX;
      lbState.y += e.clientY - lbState.lastY;
      lbState.lastX = e.clientX;
      lbState.lastY = e.clientY;
      applyTransform();
    });
    const endDrag = () => {
      lbState.dragging = false;
      stage.classList.remove("panning");
    };
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    stage.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        const [a, b] = e.touches;
        lbState.pinchStart = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        lbState.pinchScale = lbState.scale;
      }
    }, { passive: true });
    stage.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const [a, b] = e.touches;
        const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        if (lbState.pinchStart) setScale(lbState.pinchScale * (dist / lbState.pinchStart));
      }
    }, { passive: false });
  }

  /* ---------- Drawing drawer: one project only ---------- */
  const drawer = document.getElementById("drawing-drawer");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerNote = document.getElementById("drawer-note");
  const drawerPhotos = document.getElementById("drawer-photos");
  const drawerSheets = document.getElementById("drawer-sheets");
  let drawerOpener = null;
  let drawerProjectId = null;

  function sheetButton(img, gallery, index) {
    const btn = el("button", {
      type: "button",
      "aria-label": `Enlarge: ${img.alt}`,
      "data-src": img.src,
      "data-kind": img.kind,
    }, [
      el("img", { src: img.src, alt: img.alt, class: img.kind, loading: "lazy" }),
      el("span", { class: "shot-meta", text: img.kind === "model" ? "3D model" : img.kind === "drawing" ? "Shop drawing" : img.kind === "render" ? "3D render" : "Finished photo" }),
    ]);
    btn.addEventListener("click", () => openLightbox(gallery, index, btn));
    return btn;
  }

  function openDrawings(projectId, trigger) {
    const project = projects.find((p) => p.id === projectId);
    if (!project || !drawer) return;
    const photos = photosOf(project);
    const drawings = drawingsOf(project);
    drawerProjectId = project.id;
    drawerOpener = trigger || null;
    drawerTitle.textContent = project.title;
    drawerNote.textContent = `${drawings.length} matching sheet${drawings.length === 1 ? "" : "s"} for this job only. Finished photos stay paired above.`;
    drawerPhotos.replaceChildren(...photos.map((img, i) => sheetButton(img, photos, i)));
    drawerSheets.replaceChildren(...drawings.map((img, i) => sheetButton(img, drawings, i)));
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("drawer-close").focus();
    if (page === "drawings") history.replaceState(null, "", `#${project.id}`);
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.hidden = true;
    drawerProjectId = null;
    if (lightbox.hidden) document.body.style.overflow = "";
    if (drawerOpener) drawerOpener.focus();
  }

  if (drawer) {
    document.getElementById("drawer-close").addEventListener("click", closeDrawer);
    drawer.querySelector("[data-close-drawer]").addEventListener("click", closeDrawer);
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "+" || e.key === "=") setScale(lbState.scale + 0.35);
      if (e.key === "-" || e.key === "_") setScale(lbState.scale - 0.35);
      if (e.key === "0") resetView();
      return;
    }
    if (drawer && !drawer.hidden && e.key === "Escape") closeDrawer();
  });

  /* ---------- Project cards: photos first, then See Detailed Drawings ---------- */
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  let activeFilter = "All";

  function buildProject(p) {
    const photos = photosOf(p);
    const drawings = drawingsOf(p);
    const shots = el("div", { class: "shots" });
    photos.forEach((img, i) => shots.append(sheetButton(img, photos, i)));

    const chips = el("ul", { class: "chips", "aria-label": "Software" },
      p.software.map((s) => el("li", { text: s })));

    const drawBtn = el("button", {
      type: "button",
      class: "btn drawings-link",
      "data-project": p.id,
      "data-drawing-count": String(drawings.length),
      text: "See Detailed Drawings",
    });
    drawBtn.addEventListener("click", () => openDrawings(p.id, drawBtn));

    const article = el("article", { class: "project", id: p.id, "data-category": p.category }, [
      el("div", { class: "project-head" }, [
        el("div", {}, [
          el("p", { class: "scope", text: `${p.category}  ·  ${p.year}` }),
          el("h3", { text: p.title }),
          el("p", { class: "meta", text: p.role }),
          el("p", { class: "summary", text: p.summary }),
          chips,
        ]),
        el("p", { class: "meta", text: p.scope }),
      ]),
      shots,
      el("div", { class: "project-actions" }, [
        drawBtn,
        el("span", { class: "meta", text: `${photos.length} finished image${photos.length === 1 ? "" : "s"} · ${drawings.length} drawing sheet${drawings.length === 1 ? "" : "s"}` }),
      ]),
    ]);
    return article;
  }

  function applyFilter(category) {
    activeFilter = category;
    [...listEl.querySelectorAll(".project")].forEach((card) => {
      card.hidden = category !== "All" && card.dataset.category !== category;
    });
    [...filtersEl.querySelectorAll("button")].forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.category === category));
    });
  }

  if (listEl) {
    listEl.replaceChildren(...projects.map(buildProject));
    if (filtersEl) {
      filtersEl.replaceChildren(...categories.map((cat) => {
        const btn = el("button", { type: "button", "data-category": cat, text: cat });
        btn.addEventListener("click", () => applyFilter(cat));
        return btn;
      }));
      applyFilter("All");
    }

    const jump = () => {
      const id = hashId();
      if (!id) return;
      const card = document.getElementById(id);
      if (card) card.scrollIntoView({ block: "start", behavior: "instant" });
      if (page === "drawings" && projects.some((p) => p.id === id)) {
        const btn = card && card.querySelector(".drawings-link");
        openDrawings(id, btn);
      }
    };
    requestAnimationFrame(jump);
    window.addEventListener("load", jump, { once: true });
    window.addEventListener("hashchange", jump);
  }

  window.PORTFOLIO = {
    projects,
    photosOf,
    drawingsOf,
    openDrawings,
    getDrawerProjectId: () => drawerProjectId,
  };
})();
