const CONFIG = {
  email: "info@dinushachamikara.com",
  whatsapp: "94721377149",
  whatsappLabel: "+94 72 1377 149"
};

let PROJECTS = [];
let FEATURED_ITEM = {
  title: "Apteral",
  label: "Film · 2023",
  media: "https://youtu.be/ibuRbjv6IG8",
  credits: "Director: Dinusha Chamikara\nCast: Keshan Shashindra, Dharmapriya Dias, Ranga Herath, Awanthi Aponsu\nProducer: Thilanka Fernando · AD: Sahan Dahanayake\nMusic: Ryo Hera · PM: Sawindi Mapalagama"
};
let activeFilter = "film";
let portfolioLabels = { film: "Films", music: "Music Videos", corp: "Corporate" };

const byId = id => document.getElementById(id);

function safeUrl(raw, { allowRelative = true, allowMailto = false, allowTel = false } = {}) {
  if (typeof raw !== "string") return "";
  const val = raw.trim();
  if (!val || /[\x00-\x1f\x7f]/.test(val)) return "";
  if (allowMailto && /^mailto:[^\s<>]+$/i.test(val)) return val;
  if (allowTel && /^tel:[+\d().\-\s]+$/i.test(val)) return val;
  if (allowRelative && (val.startsWith("/assets/") || val.startsWith("assets/")) && !val.includes("..")) {
    return val;
  }
  try {
    const parsed = new URL(val);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch {
    return "";
  }
  return "";
}

function parseMedia(raw) {
  if (typeof raw !== "string") return { kind: "invalid" };
  const val = raw.trim();
  if (!val) return { kind: "invalid" };

  if (val.startsWith("yt:")) {
    const id = val.slice(3).trim();
    if (/^[A-Za-z0-9_-]{6,20}$/.test(id)) {
      return {
        kind: "yt",
        id,
        embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
        autoThumb: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
        fallbackThumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
      };
    }
  }

  if (val.startsWith("vm:")) {
    const id = val.slice(3).trim();
    if (/^[0-9]{5,15}$/.test(id)) {
      return {
        kind: "vm",
        id,
        embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&transparent=0`
      };
    }
  }

  const cleanUrl = safeUrl(val, { allowRelative: true });
  if (!cleanUrl) return { kind: "invalid" };

  if (/\.(mp4|webm)(\?|#|$)/i.test(cleanUrl)) {
    return { kind: "video", videoUrl: cleanUrl };
  }

  try {
    const u = new URL(cleanUrl, location.origin);
    const host = u.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = u.pathname.split("/").filter(Boolean)[0] || "";
      if (/^[A-Za-z0-9_-]{6,20}$/.test(id)) {
        return {
          kind: "yt",
          id,
          embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
          autoThumb: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
          fallbackThumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
        };
      }
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const parts = u.pathname.split("/").filter(Boolean);
      let id = u.searchParams.get("v") || "";
      if (!id && parts.length >= 2 && ["embed", "shorts", "live", "v"].includes(parts[0])) {
        id = parts[1];
      }
      if (/^[A-Za-z0-9_-]{6,20}$/.test(id)) {
        return {
          kind: "yt",
          id,
          embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
          autoThumb: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
          fallbackThumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
        };
      }
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const parts = u.pathname.split("/").filter(Boolean);
      const idIdx = parts.findIndex(p => /^[0-9]{5,15}$/.test(p));
      if (idIdx >= 0) {
        const id = parts[idIdx];
        const maybeHash = parts[idIdx + 1] && /^[A-Za-z0-9]{6,24}$/.test(parts[idIdx + 1])
          ? parts[idIdx + 1]
          : (u.searchParams.get("h") || "");
        const hParam = /^[A-Za-z0-9]{6,24}$/.test(maybeHash) ? `&h=${maybeHash}` : "";
        return {
          kind: "vm",
          id,
          embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&transparent=0${hParam}`,
          vimeoUrl: `https://vimeo.com/${id}`
        };
      }
    }
  } catch {
    return { kind: "invalid" };
  }

  return { kind: "invalid" };
}

function resolveThumb(thumb, mediaInfo) {
  const safeThumb = safeUrl(thumb, { allowRelative: true });
  if (safeThumb) return safeThumb;
  if (mediaInfo && mediaInfo.autoThumb) return mediaInfo.autoThumb;
  return "assets/logo-full.webp";
}

function setText(id, value) {
  const el = byId(id);
  if (el && typeof value === "string") el.textContent = value;
}

function appendInlineFormatted(parent, text) {
  if (typeof text !== "string") return;
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      const b = document.createElement("b");
      b.textContent = token.slice(2, -2);
      parent.appendChild(b);
    } else {
      const i = document.createElement("i");
      i.textContent = token.slice(1, -1);
      parent.appendChild(i);
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < text.length) {
    parent.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

// Capture preset partner SVG templates from initial DOM
const brandPresetTemplates = new Map();
document.querySelectorAll("#brandsLogos .logo-item[data-preset]").forEach(node => {
  brandPresetTemplates.set(node.dataset.preset, node.cloneNode(true));
});

function setHeroVideo(videoUrl, posterUrl) {
  const videoEl = byId("heroVideo");
  if (!videoEl) return;
  const cleanPoster = safeUrl(posterUrl, { allowRelative: true });
  if (cleanPoster) videoEl.poster = cleanPoster;
  const cleanVideo = safeUrl(videoUrl, { allowRelative: true });
  if (!cleanVideo) return;
  const existing = videoEl.querySelector("source");
  if (existing && existing.getAttribute("src") === cleanVideo) return;
  videoEl.textContent = "";
  const src = document.createElement("source");
  src.src = cleanVideo;
  src.type = cleanVideo.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";
  videoEl.appendChild(src);
  videoEl.load();
  const playPromise = videoEl.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function applySeo(seo) {
  if (!seo) return;
  if (seo.title) {
    document.title = seo.title;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", seo.title);
  }
  if (seo.description) {
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", seo.description);
  }
  const ogImgUrl = safeUrl(seo.og_image, { allowRelative: true });
  if (ogImgUrl) {
    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg) ogImg.setAttribute("content", ogImgUrl);
  }
}

function applyHeader(header) {
  if (!header) return;
  setText("brandName", header.brand_name);
  setText("navCta", header.cta_label);
  const logoSrc = safeUrl(header.logo, { allowRelative: true });
  const logoEl = byId("brandLogo");
  if (logoEl && logoSrc) logoEl.src = logoSrc;
}

function applyHero(hero) {
  if (!hero) return;
  const videoChoice = (hero.video_url || "").trim() || (hero.video_file || "").trim() || "/assets/hero-bg.mp4";
  setHeroVideo(videoChoice, hero.poster);
  setText("heroEyebrow", hero.eyebrow);

  const h1Span = byId("heroTitle");
  if (h1Span) {
    h1Span.textContent = "";
    if (hero.headline_before) {
      h1Span.appendChild(document.createTextNode(hero.headline_before + " "));
    }
    if (hero.headline_highlight) {
      const em = document.createElement("em");
      em.textContent = hero.headline_highlight;
      h1Span.appendChild(em);
    }
    if (hero.headline_line2) {
      h1Span.appendChild(document.createElement("br"));
      h1Span.appendChild(document.createTextNode(hero.headline_line2));
    }
  }

  const subEl = byId("heroSub");
  if (subEl) {
    subEl.textContent = "";
    if (hero.sub_bold) {
      const b = document.createElement("b");
      b.textContent = hero.sub_bold;
      subEl.appendChild(b);
      subEl.appendChild(document.createTextNode(" "));
    }
    if (hero.sub_text) {
      subEl.appendChild(document.createTextNode(hero.sub_text));
    }
  }

  setText("heroCtaPrimary", hero.cta_primary_label);
  setText("heroCtaSecondary", hero.cta_secondary_label);
}

function applySocials(socials) {
  if (!socials) return;
  ["instagram", "facebook", "tiktok", "youtube"].forEach(key => {
    const url = safeUrl(socials[key], { allowRelative: false });
    document.querySelectorAll(`a[data-social="${key}"]`).forEach(link => {
      if (url) {
        link.href = url;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    });
  });
}

function applyBrands(brands) {
  if (!brands) return;
  setText("brandsLabel", brands.label);
  const wrap = byId("brandsLogos");
  if (!wrap || !Array.isArray(brands.items)) return;

  wrap.textContent = "";
  brands.items.forEach(item => {
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const customImg = safeUrl(item.logo_image, { allowRelative: true });
    if (customImg) {
      const div = document.createElement("div");
      div.className = "logo-item";
      if (name) div.title = name;
      const img = document.createElement("img");
      img.src = customImg;
      img.alt = name || "Brand partner";
      img.loading = "lazy";
      div.appendChild(img);
      wrap.appendChild(div);
      return;
    }

    if (item.preset && brandPresetTemplates.has(item.preset)) {
      const clone = brandPresetTemplates.get(item.preset).cloneNode(true);
      if (name) clone.title = name;
      wrap.appendChild(clone);
      return;
    }

    if (name) {
      const div = document.createElement("div");
      div.className = "logo-item";
      div.title = name;
      const span = document.createElement("span");
      span.className = "logo-item-text";
      span.textContent = name;
      div.appendChild(span);
      wrap.appendChild(div);
    }
  });
}

function applyFeatured(featured) {
  if (!featured) return;
  setText("reelKicker", featured.kicker);
  setText("reelBadge", featured.badge);
  const badgeEl = byId("reelBadge");
  if (badgeEl) badgeEl.hidden = !featured.badge;

  const reelImg = byId("reelImg");
  const mediaInfo = parseMedia(featured.media);
  const posterUrl = resolveThumb(featured.poster, mediaInfo);
  if (reelImg && posterUrl) {
    reelImg.src = posterUrl;
    reelImg.alt = featured.title ? `${featured.title} — Directed by Dinusha Chamikara` : "Featured film";
  }

  const playText = byId("reelPlayText");
  if (playText) {
    playText.textContent = "";
    if (featured.action_prefix) {
      playText.appendChild(document.createTextNode(featured.action_prefix + " "));
    }
    if (featured.title) {
      const em = document.createElement("em");
      em.textContent = featured.title;
      playText.appendChild(em);
    }
    if (featured.year_suffix) {
      playText.appendChild(document.createTextNode(" " + featured.year_suffix));
    }
  }

  const reelBtn = byId("reel");
  if (reelBtn && featured.title) {
    reelBtn.setAttribute("aria-label", `Play featured film ${featured.title}`);
  }

  FEATURED_ITEM = {
    title: featured.title || "Featured Film",
    label: featured.label || "Film",
    media: featured.media || "",
    credits: featured.credits || "",
    gallery: Array.isArray(featured.gallery) ? featured.gallery : []
  };
}

function applyAbout(about) {
  if (!about) return;
  setText("aboutKicker", about.kicker);
  setText("aboutLead", about.lead);

  const bodyEl = byId("aboutBody");
  if (bodyEl && Array.isArray(about.paragraphs)) {
    bodyEl.textContent = "";
    about.paragraphs.forEach(text => {
      if (typeof text !== "string" || !text.trim()) return;
      const p = document.createElement("p");
      appendInlineFormatted(p, text);
      bodyEl.appendChild(p);
    });
  }

  const photoEl = byId("aboutPhoto");
  const photoUrl = safeUrl(about.photo, { allowRelative: true });
  if (photoEl && photoUrl) photoEl.src = photoUrl;
  if (photoEl && about.photo_alt) photoEl.alt = about.photo_alt;

  const numsEl = byId("aboutNums");
  if (numsEl && Array.isArray(about.stats)) {
    numsEl.textContent = "";
    about.stats.forEach(stat => {
      const box = document.createElement("div");
      const b = document.createElement("b");
      b.textContent = stat.value || "";
      const span = document.createElement("span");
      span.textContent = stat.label || "";
      box.appendChild(b);
      box.appendChild(span);
      numsEl.appendChild(box);
    });
  }
}

function applyServices(services) {
  if (!services) return;
  setText("servicesKicker", services.kicker);
  setText("servicesHeading", services.heading);
  const listEl = byId("servicesList");
  if (!listEl || !Array.isArray(services.items)) return;

  listEl.textContent = "";
  services.items.forEach(item => {
    const a = document.createElement("a");
    a.href = "#book";
    const h3 = document.createElement("h3");
    h3.textContent = item.title || "";
    const p = document.createElement("p");
    p.textContent = item.description || "";
    a.appendChild(h3);
    a.appendChild(p);
    listEl.appendChild(a);
  });
}

function applyBooking(booking) {
  if (!booking) return;
  setText("bookKicker", booking.kicker);
  setText("bookHeading", booking.heading);
  setText("bookIntro1", booking.intro_1);
  setText("bookIntro2", booking.intro_2);
}

function applyContact(contact) {
  if (!contact) return;
  setText("contactKicker", contact.kicker);
  setText("contactHeading", contact.heading);
  setText("contactIntro", contact.intro);
  setText("contactLoc", contact.location);

  if (contact.email) {
    CONFIG.email = contact.email.trim();
    const emEl = byId("em");
    if (emEl) {
      emEl.textContent = CONFIG.email;
      const mailHref = safeUrl(`mailto:${CONFIG.email}`, { allowRelative: false, allowMailto: true });
      if (mailHref) emEl.href = mailHref;
    }
  }

  if (contact.whatsapp_digits) {
    CONFIG.whatsapp = String(contact.whatsapp_digits).replace(/\D+/g, "");
  }
  if (contact.phone_label) {
    CONFIG.whatsappLabel = contact.phone_label.trim();
  }

  const waEl = byId("wa");
  if (waEl) {
    waEl.textContent = CONFIG.whatsappLabel;
    if (CONFIG.whatsapp) waEl.href = `https://wa.me/${CONFIG.whatsapp}`;
  }

  const clEl = byId("cl");
  if (clEl) {
    clEl.textContent = CONFIG.whatsappLabel;
    const telHref = safeUrl(`tel:+${CONFIG.whatsapp}`, { allowRelative: false, allowTel: true });
    if (telHref) clEl.href = telHref;
  }
}

function applyPortfolioLabels(portfolio) {
  if (!portfolio) return;
  setText("workKicker", portfolio.kicker);
  setText("workHeading", portfolio.heading);
  portfolioLabels = {
    film: portfolio.tab_film || "Films",
    music: portfolio.tab_music || "Music Videos",
    corp: portfolio.tab_corp || "Corporate"
  };
  updateTabCounts();
}

function applyFooter(footer) {
  if (!footer) return;
  setText("footerCopy", footer.copyright);
}

// Uniform 16:9 Portfolio Grid
const grid = byId("grid");

function updateTabCounts() {
  const counts = { film: 0, music: 0, corp: 0 };
  PROJECTS.forEach(p => {
    if (counts[p.category] !== undefined) counts[p.category] += 1;
  });
  document.querySelectorAll("#tabs button").forEach(btn => {
    const key = btn.dataset.f;
    const label = portfolioLabels[key] || key;
    btn.textContent = `${label} (${counts[key] || 0})`;
  });
}

function draw(filter) {
  activeFilter = filter;
  if (!grid) return;
  grid.textContent = "";

  PROJECTS.forEach((p, idx) => {
    if (p.category !== filter) return;
    const mediaInfo = parseMedia(p.media);
    const thumbSrc = resolveThumb(p.thumb, mediaInfo);

    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.dataset.idx = String(idx);

    const img = document.createElement("img");
    img.src = thumbSrc;
    img.alt = p.title || "";
    img.loading = "lazy";
    if (!p.thumb && mediaInfo.kind === "yt" && mediaInfo.fallbackThumb) {
      img.addEventListener("error", () => {
        if (img.src !== mediaInfo.fallbackThumb) img.src = mediaInfo.fallbackThumb;
      }, { once: true });
      img.addEventListener("load", () => {
        if (img.naturalWidth === 120 && img.src !== mediaInfo.fallbackThumb) {
          img.src = mediaInfo.fallbackThumb;
        }
      }, { once: true });
    } else if (!p.thumb && mediaInfo.kind === "vm" && mediaInfo.vimeoUrl) {
      fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(mediaInfo.vimeoUrl)}&width=1280`)
        .then(r => (r.ok ? r.json() : null))
        .then(meta => {
          if (meta && meta.thumbnail_url) {
            img.src = meta.thumbnail_url.replace(/_\d+x\d+/, "_1280");
          }
        })
        .catch(() => {});
    }
    card.appendChild(img);

    const shade = document.createElement("span");
    shade.className = "shade";
    shade.setAttribute("aria-hidden", "true");
    card.appendChild(shade);

    if (p.badge) {
      const tag = document.createElement("span");
      tag.className = "card-tag";
      tag.textContent = p.badge;
      card.appendChild(tag);
    }

    const go = document.createElement("span");
    go.className = "go";
    go.setAttribute("aria-hidden", "true");
    go.textContent = "↗";
    card.appendChild(go);

    const meta = document.createElement("span");
    meta.className = "card-meta";
    const small = document.createElement("small");
    small.textContent = p.label || "";
    const h3 = document.createElement("h3");
    h3.textContent = p.title || "";
    meta.appendChild(small);
    meta.appendChild(h3);
    card.appendChild(meta);

    grid.appendChild(card);
  });
}

function setActiveTab(filter, { push = false } = {}) {
  if (!["film", "music", "corp"].includes(filter)) filter = "film";
  document.querySelectorAll("#tabs button").forEach(b => {
    const isOn = b.dataset.f === filter;
    b.classList.toggle("on", isOn);
    b.setAttribute("aria-selected", String(isOn));
  });
  draw(filter);
  saveScrollState();
  if (push) {
    history.pushState({ view: "tab", filter }, "", `#work=${filter}`);
  }
}

byId("tabs").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  setActiveTab(btn.dataset.f, { push: true });
});

// Modal + Capturing Photographs Gallery + Lightbox + History Routing
const overlay = byId("overlay");
const ovFrame = byId("ovFrame");
const ovTitle = byId("ovTitle");
const ovSub = byId("ovSub");
const ovDetails = byId("ovDetails");
const ovDesc = byId("ovDesc");
const ovGallerySec = byId("ovGallerySec");
const ovGallery = byId("ovGallery");
const ovGalleryCount = byId("ovGalleryCount");

const lightbox = byId("lightbox");
const lbImg = byId("lbImg");
const lbCounter = byId("lbCounter");
const backTopBtn = byId("backTop");
let currentGallery = [];
let lbIndex = 0;
let currentModalSlug = "";

function projectSlug(item, idx = -1) {
  if (!item) return "";
  if (item === FEATURED_ITEM || item._isFeatured) return "featured";
  const base = (item.title || `project-${idx}`)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const cat = item.category || "item";
  return base ? `${cat}-${base}` : `${cat}-${idx >= 0 ? idx : "item"}`;
}

function findProjectBySlug(slug) {
  if (!slug) return null;
  if (slug === "featured") return FEATURED_ITEM;
  for (let i = 0; i < PROJECTS.length; i++) {
    if (projectSlug(PROJECTS[i], i) === slug) return PROJECTS[i];
  }
  return null;
}

function saveScrollState() {
  try {
    sessionStorage.setItem("dc_nav_state", JSON.stringify({
      y: window.scrollY,
      filter: activeFilter,
      hash: location.hash
    }));
  } catch {}
}

function readScrollState() {
  try {
    const raw = sessionStorage.getItem("dc_nav_state");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function updateBackTopVisibility() {
  if (!backTopBtn) return;
  const show = window.scrollY > 360 && (!overlay || overlay.hidden);
  backTopBtn.classList.toggle("show", show);
}

function extractGalleryUrls(item) {
  const raw = Array.isArray(item.gallery) ? item.gallery : [];
  return raw
    .map(entry => (typeof entry === "string" ? entry : (entry && typeof entry.image === "string" ? entry.image : "")))
    .map(u => safeUrl(u, { allowRelative: true }))
    .filter(Boolean);
}

function renderCredits(raw) {
  ovDesc.textContent = "";
  if (typeof raw !== "string" || !raw.trim()) {
    if (ovDetails) ovDetails.hidden = true;
    return;
  }
  if (ovDetails) ovDetails.hidden = false;
  const parts = raw
    .split(/\n|·/)
    .map(s => s.trim())
    .filter(Boolean);

  parts.forEach(item => {
    const box = document.createElement("div");
    box.className = "ov-credit-item";
    const small = document.createElement("small");
    const span = document.createElement("span");
    const colon = item.indexOf(":");
    if (colon > 0) {
      small.textContent = item.slice(0, colon).trim();
      span.textContent = item.slice(colon + 1).trim();
    } else {
      small.textContent = "Credit";
      span.textContent = item;
    }
    box.appendChild(small);
    box.appendChild(span);
    ovDesc.appendChild(box);
  });
}

function renderGallery(urls, title) {
  currentGallery = urls;
  if (!ovGallery || !ovGallerySec) return;
  ovGallery.textContent = "";
  if (!urls.length) {
    ovGallerySec.hidden = true;
    return;
  }
  ovGallerySec.hidden = false;
  if (ovGalleryCount) {
    ovGalleryCount.textContent = `${urls.length} ${urls.length === 1 ? "photograph" : "photographs"}`;
  }
  urls.forEach((src, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ov-still";
    btn.setAttribute("aria-label", `View photograph ${i + 1} of ${title || "project"}`);
    const img = document.createElement("img");
    img.src = src;
    img.alt = `${title || "Project"} still ${i + 1}`;
    img.loading = "lazy";
    btn.appendChild(img);
    btn.addEventListener("click", () => openLightbox(i, { push: true }));
    ovGallery.appendChild(btn);
  });
}

function showLightboxSlide(idx, { replaceHash = false } = {}) {
  if (!currentGallery.length || !lbImg) return;
  lbIndex = (idx + currentGallery.length) % currentGallery.length;
  lbImg.src = currentGallery[lbIndex];
  if (lbCounter) lbCounter.textContent = `${lbIndex + 1} / ${currentGallery.length}`;
  if (replaceHash && currentModalSlug) {
    history.replaceState(
      { view: "lightbox", slug: currentModalSlug, photo: lbIndex + 1, filter: activeFilter },
      "",
      `#project=${currentModalSlug}&photo=${lbIndex + 1}`
    );
  }
}

function openLightbox(idx, { push = true } = {}) {
  if (!lightbox || !currentGallery.length) return;
  showLightboxSlide(idx);
  lightbox.hidden = false;
  if (push && currentModalSlug) {
    history.pushState(
      { view: "lightbox", slug: currentModalSlug, photo: lbIndex + 1, filter: activeFilter },
      "",
      `#project=${currentModalSlug}&photo=${lbIndex + 1}`
    );
  }
}

function closeLightboxDOM() {
  if (!lightbox) return;
  lightbox.hidden = true;
  if (lbImg) lbImg.removeAttribute("src");
}

function requestCloseLightbox() {
  if (history.state && history.state.view === "lightbox") {
    history.back();
  } else {
    closeLightboxDOM();
    if (currentModalSlug) {
      history.replaceState({ view: "project", slug: currentModalSlug, filter: activeFilter }, "", `#project=${currentModalSlug}`);
    }
  }
}

function openModal(item, { push = true, slugOverride = "" } = {}) {
  if (!item) return;
  const idx = PROJECTS.indexOf(item);
  currentModalSlug = slugOverride || projectSlug(item, idx);

  ovTitle.textContent = item.title || "";
  ovSub.textContent = item.label || "";
  renderCredits(item.credits || "");
  ovFrame.textContent = "";

  let galleryUrls = extractGalleryUrls(item);
  if (!galleryUrls.length && item.title) {
    const matched = PROJECTS.find(p => p.title === item.title && Array.isArray(p.gallery) && p.gallery.length);
    if (matched) galleryUrls = extractGalleryUrls(matched);
  }
  renderGallery(galleryUrls, item.title || "");

  const mediaInfo = parseMedia(item.media);
  if (mediaInfo.kind === "yt" || mediaInfo.kind === "vm") {
    const iframe = document.createElement("iframe");
    iframe.src = mediaInfo.embedUrl;
    iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture");
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.title = item.title || "Project video";
    ovFrame.appendChild(iframe);
  } else if (mediaInfo.kind === "video") {
    const video = document.createElement("video");
    video.src = mediaInfo.videoUrl;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    ovFrame.appendChild(video);
  }

  overlay.scrollTop = 0;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  updateBackTopVisibility();

  if (push && currentModalSlug) {
    saveScrollState();
    history.pushState(
      { view: "project", slug: currentModalSlug, filter: activeFilter },
      "",
      `#project=${currentModalSlug}`
    );
  }
}

function closeModalDOM() {
  closeLightboxDOM();
  overlay.hidden = true;
  ovFrame.textContent = "";
  if (ovGallery) ovGallery.textContent = "";
  currentGallery = [];
  currentModalSlug = "";
  document.body.style.overflow = "";
  updateBackTopVisibility();
}

function requestCloseModal() {
  if (history.state && (history.state.view === "project" || history.state.view === "lightbox")) {
    history.back();
  } else {
    closeModalDOM();
    history.replaceState({ view: "tab", filter: activeFilter }, "", `#work=${activeFilter}`);
  }
}

grid.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (!card) return;
  openModal(PROJECTS[Number(card.dataset.idx)], { push: true });
});
byId("reel").addEventListener("click", () => openModal(FEATURED_ITEM, { push: true, slugOverride: "featured" }));
byId("ovClose").addEventListener("click", requestCloseModal);
overlay.addEventListener("click", e => { if (e.target === overlay) requestCloseModal(); });

if (lightbox) {
  byId("lbClose").addEventListener("click", requestCloseLightbox);
  byId("lbPrev").addEventListener("click", () => showLightboxSlide(lbIndex - 1, { replaceHash: true }));
  byId("lbNext").addEventListener("click", () => showLightboxSlide(lbIndex + 1, { replaceHash: true }));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) requestCloseLightbox(); });
}

if (backTopBtn) {
  backTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (location.hash && location.hash !== "#top") {
      history.pushState(null, "", "#top");
    }
  });
}

document.addEventListener("keydown", e => {
  if (lightbox && !lightbox.hidden) {
    if (e.key === "Escape") requestCloseLightbox();
    else if (e.key === "ArrowLeft") showLightboxSlide(lbIndex - 1, { replaceHash: true });
    else if (e.key === "ArrowRight") showLightboxSlide(lbIndex + 1, { replaceHash: true });
    return;
  }
  if (e.key === "Escape" && !overlay.hidden) requestCloseModal();
});

function applyRouteFromHash({ isInitialLoad = false } = {}) {
  const h = location.hash || "";

  if (h.startsWith("#project=")) {
    const params = new URLSearchParams(h.slice(1));
    const slug = params.get("project") || "";
    const photoNum = Number(params.get("photo") || "0");
    const item = findProjectBySlug(slug);
    if (item) {
      if (item.category && ["film", "music", "corp"].includes(item.category) && activeFilter !== item.category) {
        setActiveTab(item.category, { push: false });
      }
      if (overlay.hidden || currentModalSlug !== slug) {
        openModal(item, { push: false, slugOverride: slug });
      }
      if (photoNum >= 1 && currentGallery.length) {
        openLightbox(photoNum - 1, { push: false });
      } else {
        closeLightboxDOM();
      }
      return;
    }
  }

  closeModalDOM();

  if (h.startsWith("#work=")) {
    const tab = h.slice(6);
    setActiveTab(tab, { push: false });
    if (!isInitialLoad) {
    const fallbackTab = history.state && ["film", "music", "corp"].includes(history.state.filter)
      ? history.state.filter
      : "film";
    if (activeFilter !== fallbackTab) {
      setActiveTab(fallbackTab, { push: false });
    }
    return;
  }

  if (isInitialLoad) {
      const saved = readScrollState();
      if (saved && saved.hash === h && typeof saved.y === "number" && saved.y > 0) {
        window.scrollTo(0, saved.y);
      } else {
        const workEl = byId("work");
        if (workEl) workEl.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }
    return;
  }

  if (!isInitialLoad) {
    const fallbackTab = history.state && ["film", "music", "corp"].includes(history.state.filter)
      ? history.state.filter
      : "film";
    if (activeFilter !== fallbackTab) {
      setActiveTab(fallbackTab, { push: false });
    }
    return;
  }

  if (isInitialLoad) {
    const navEntries = performance.getEntriesByType ? performance.getEntriesByType("navigation") : [];
    const isReload = navEntries.length && navEntries[0].type === "reload";
    const saved = readScrollState();

    if (/^#[A-Za-z][\w-]*$/.test(h)) {
      const target = document.querySelector(h);
      if (saved && saved.filter && ["film", "music", "corp"].includes(saved.filter)) {
        setActiveTab(saved.filter, { push: false });
      }
      if (isReload && saved && saved.hash === h && typeof saved.y === "number") {
        window.scrollTo(0, saved.y);
      } else if (target) {
        document.documentElement.style.scrollBehavior = "auto";
        target.scrollIntoView({ block: "start" });
        document.documentElement.style.scrollBehavior = "";
      }
    } else if (isReload && saved) {
      if (saved.filter && ["film", "music", "corp"].includes(saved.filter)) {
        setActiveTab(saved.filter, { push: false });
      }
      if (typeof saved.y === "number" && saved.y > 0) {
        window.scrollTo(0, saved.y);
      }
    }
  }
}

window.addEventListener("popstate", () => {
  applyRouteFromHash({ isInitialLoad: false });
  requestAnimationFrame(revealVisibleOrAbove);
});

window.addEventListener("beforeunload", saveScrollState);

// Hydrate site content and projects
async function hydrateSite() {
  try {
    const [siteRes, projectsRes] = await Promise.all([
      fetch("data/site.json", { cache: "no-cache" }),
      fetch("data/projects.json", { cache: "no-cache" })
    ]);

    if (siteRes.ok) {
      const site = await siteRes.json();
      applySeo(site.seo);
      applyHeader(site.header);
      applyHero(site.hero);
      applySocials(site.socials);
      applyBrands(site.brands);
      applyFeatured(site.featured);
      applyAbout(site.about);
      applyServices(site.services);
      applyBooking(site.booking);
      applyContact(site.contact);
      applyPortfolioLabels(site.portfolio);
      applyFooter(site.footer);
    } else {
      setHeroVideo("/assets/hero-bg.mp4");
    }

    if (projectsRes.ok) {
      const data = await projectsRes.json();
      const rawList = Array.isArray(data.projects) ? data.projects : [];
      PROJECTS = rawList.filter(p => p && p.published !== false);
      updateTabCounts();
      draw(activeFilter);
    }
  } catch {
    setHeroVideo("/assets/hero-bg.mp4");
  } finally {
    document.documentElement.classList.remove("hydrating");
    applyRouteFromHash({ isInitialLoad: true });
    revealVisibleOrAbove();
    updateBackTopVisibility();
  }
}

function revealVisibleOrAbove() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  document.querySelectorAll(".reveal:not(.in)").forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top <= vh + 40) {
      el.classList.add("in");
      io.unobserve(el);
    }
  });
}

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("in");
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.02 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

window.addEventListener("hashchange", () => requestAnimationFrame(revealVisibleOrAbove));

hydrateSite();

// Navbar scroll state + Parallax: Hero video + glow + BTS portrait
const topbar = byId("topbar");
const heroVideoWrap = document.querySelector(".hero-video-wrap");
const glow = document.querySelector(".hero-glow");
const abPhoto = document.querySelector(".parallax-img");
let scrollSaveTimer = 0;
function onScroll() {
  const y = window.scrollY;
  revealVisibleOrAbove();
  updateBackTopVisibility();
  if (topbar) topbar.classList.toggle("scrolled", y > 40);
  if (heroVideoWrap && y < 1100) {
    heroVideoWrap.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
  }
  if (glow && y < 1100) {
    glow.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
  }
  if (abPhoto) {
    const r = abPhoto.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      const offset = (r.top - window.innerHeight / 2) * -0.05;
      abPhoto.style.transform = `translate3d(0, ${offset}px, 0)`;
    }
  }
  clearTimeout(scrollSaveTimer);
  scrollSaveTimer = setTimeout(saveScrollState, 180);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile navigation dropdown
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
function setMenu(open) {
  if (!menuBtn || !mobileMenu) return;
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  if (topbar) topbar.classList.toggle("menu-open", open);
  mobileMenu.hidden = !open;
}
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => setMenu(mobileMenu.hidden));
  mobileMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("click", e => {
    if (!mobileMenu.hidden && !e.target.closest("#topbar") && !e.target.closest("#mobileMenu")) {
      setMenu(false);
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !mobileMenu.hidden) setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760 && !mobileMenu.hidden) setMenu(false);
  }, { passive: true });
}

// Custom cursor
const cursor = byId("cursor");
if (cursor && matchMedia("(hover:hover) and (pointer:fine)").matches) {
  window.addEventListener("mousemove", e => {
    cursor.classList.add("on");
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  }, { passive: true });
  document.addEventListener("mouseover", e => {
    if (e.target.closest("a, button, .card, .reel")) cursor.classList.add("big");
    else cursor.classList.remove("big");
  });
}

// Booking form (Netlify Forms + Email + WhatsApp)
const bookingForm = byId("f");
const msgEl = byId("msg");
function bodyText() {
  const g = id => byId(id).value.trim();
  return `Hi Dinusha, I’d like to enquire about a project.\n\nName: ${g("n")}\nEmail: ${g("e")}\nType: ${g("t")}\nDate: ${g("d") || "flexible"}\nBudget: ${g("b") || "not set"}\n\n${g("m")}`;
}
function validForm() {
  if (!bookingForm.checkValidity()) { bookingForm.reportValidity(); return false; }
  return true;
}
bookingForm.addEventListener("submit", async e => {
  e.preventDefault();
  if (!validForm()) return;
  msgEl.textContent = "Sending inquiry…";
  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(bookingForm)).toString()
    });
    if (!res.ok) throw new Error("Submit failed");
    bookingForm.reset();
    msgEl.textContent = "Inquiry sent! Dinusha will get back to you soon.";
  } catch {
    msgEl.textContent = "Saved locally — you can also send directly via WhatsApp or Email.";
  }
});
byId("sE").onclick = () => {
  if (!validForm()) return;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Project enquiry: " + byId("t").value)}&body=${encodeURIComponent(bodyText())}`;
  msgEl.textContent = "Opening your email app…";
};
byId("sW").onclick = () => {
  if (!validForm()) return;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(bodyText())}`, "_blank");
  msgEl.textContent = "Opening WhatsApp…";
};
