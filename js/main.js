const CONFIG = {
  email: "info@dinushachamikara.com",
  whatsapp: "94721377149",
  whatsappLabel: "+94 72 1377 149"
};

// [cat, label, title, thumb (local path or yt:ID), media ("yt:ID" or "vm:ID"), fullCredits, badge]
const PROJECTS = [
  // Films (7)
  [
    "film",
    "Film · 2023",
    "Apteral",
    "yt:ibuRbjv6IG8",
    "yt:ibuRbjv6IG8",
    "Director: Dinusha Chamikara\nCast: Keshan Shashindra, Dharmapriya Dias, Ranga Herath, Awanthi Aponsu\nProducer: Thilanka Fernando · AD: Sahan Dahanayake\nMusic: Ryo Hera · PM: Sawindi Mapalagama",
    "Featured"
  ],
  [
    "film",
    "Film · 2024",
    "A Stranger’s Rhythm",
    "assets/covers/strangers-rhythm.jpg",
    "vm:1207798341",
    "Director: Jazmine Zain\nDOP & Editor: Dinusha Chamikara\nAssistant Camera: Sahan Dahanayake\nCast: Jagath Chamila",
    ""
  ],
  [
    "film",
    "Film · 2024",
    "Agonal",
    "assets/covers/agonal.jpg",
    "vm:1207794057",
    "Director: Sumudu Chathuranga\nDOP & Editor: Dinusha Chamikara\nAssistant Camera: Sahan Dahanayake\nCast: Niwarthana Dewage",
    ""
  ],
  [
    "film",
    "Film · 2026",
    "Nubata Adarei",
    "yt:CFsZzialg8g",
    "yt:CFsZzialg8g",
    "Written, Directed, DOP, Editor & Colorist: Dinusha Chamikara\nArtist, Lyrics & Melody: Ushain Nirodh · Music Producer: Ashan Gallage\nAC: Lakshan Perera · Gaffer: Sanjeewa Nishshanka · Pathi Camera Rentals",
    "New"
  ],
  [
    "film",
    "Film",
    "Beauty With a Purpose — Prathibha Liyanaarachchi",
    "yt:NjWjqmWgSj8",
    "yt:NjWjqmWgSj8",
    "Director, Editor & Colorist: Dinusha Chamikara\nDOP: Nilanga Pathirana · AC: Lakshan Perera\nKey Grip: Chamindu Lakshan · Additional Shots: Shan Priyanga",
    ""
  ],
  [
    "film",
    "Documentary",
    "Myoshinji Temple, Japan",
    "yt:tJnScOmyPas",
    "yt:tJnScOmyPas",
    "DOP & Editor: Dinusha Chamikara\nProduction: Daibyakurenji Production\nCoordination: Kanko Seiken & Arima Seiho · AD: Dileepa Ryojun",
    ""
  ],
  [
    "film",
    "Short Film",
    "The White Lotus",
    "yt:rWFgU_1zFbY",
    "yt:rWFgU_1zFbY",
    "Written & Directed (with Ryo Hera), DOP, Editor & Colorist: Dinusha Chamikara\nCast: Ranga Herath & Dileepa Ryojun\nAC: Sahan Dahanayake · Logistics: Dasun Anjula",
    ""
  ],

  // Music Videos (17)
  [
    "music",
    "Music Video · Latest",
    "Ra Sande — Seven Wings",
    "yt:Cd-wF_sPrDU",
    "yt:Cd-wF_sPrDU",
    "Directed & Edited by Dinusha Chamikara\nBand: Seven Wings · Artists: Lavan Abhishek & Shanaka Udeesha",
    "Latest"
  ],
  [
    "music",
    "Music Video",
    "Numbamai Sondure",
    "yt:DA7wh7ZKpqk",
    "yt:DA7wh7ZKpqk",
    "Directed, DOP, Editor & Colorist: Dinusha Chamikara\nArtiste, Lyrics & Melody: Sandaru Piyumangana · Music/Mix/Master: Amith Guru\nGuitars: Prakash Ranasinghe · Flutes: Wayanaka Perera · Art Director: Rangajith Abeysuriya",
    ""
  ],
  [
    "music",
    "Music Video",
    "Paaduwe — Madhuka Wijesinghe",
    "yt:ThzmXmylZAA",
    "yt:ThzmXmylZAA",
    "Written & Directed, Editor & Colorist: Dinusha Chamikara\nArtist, Lyrics & Music: Madhuka Wijesinghe · Mastered: RapZilla - LKM\nDOP: Nilanga Pathirana · AC: Lakshan Perera · Pathi Camera Rentals",
    ""
  ],
  [
    "music",
    "Music Video",
    "Api Aye Hamuwela — Uvindu Ayshcharya Ft. @DILUBeats",
    "yt:2yGMZAgqrVM",
    "yt:2yGMZAgqrVM",
    "DOP: Dinusha Chamikara · Director: Nethsara Muthugala\nStarring: Uvindu Ayshcharya, Suhandi Wosadi · Production: Cinequest Studio\nADs: Ruvindu Niroda, Krishantha Sandaruwan · Gaffer: Sithmina Gunathilaka",
    ""
  ],
  [
    "music",
    "Music Video",
    "Balaporoththuwak | SIMPSON'S",
    "yt:dvqLkAhgti4",
    "yt:dvqLkAhgti4",
    "Screenplay, Direction, DOP, Editor & Colorist: Dinusha Chamikara\nVocals/Lyrics: @ryohera · Music Producer/Mix/Master: @LeeOnline\nProducers: @MahesriYoga, Rasangi Rathnayake · Gaffer: Sithmina Gunathilake",
    ""
  ],
  [
    "music",
    "Music Video",
    "Nubata Adarei — Ushain Nirodh",
    "yt:TXp4ybC4DYs",
    "yt:TXp4ybC4DYs",
    "Written, Directed, DOP, Editor & Colorist: Dinusha Chamikara\nArtist, Lyrics & Melody: Ushain Nirodh · Music Producer: Ashan Gallage\nAC: Lakshan Perera · Gaffer: Sanjeewa Nishshanka",
    ""
  ],
  [
    "music",
    "Music Video",
    "Heena Potha — Ramidu",
    "yt:67Ej-RC_Qs4",
    "yt:67Ej-RC_Qs4",
    "DOP: Dinusha Chamikara · A Film by Nethsara Muthugala\nStarring: Ramidu Yashmintha, Wageesha Salgado, Ruvindu Nirodha, Kusal Subasingha\nProduction: Cinequest Studio · AC: Lakshan Perera",
    ""
  ],
  [
    "music",
    "Music Video",
    "Eka Mohothak — Ushain x Ushith",
    "yt:LSCx8JJEuVQ",
    "yt:LSCx8JJEuVQ",
    "Directed, DOP, Editor & Colorist: Dinusha Chamikara\nArtist: Ushain Nirodh · Rap: Ushith Nishankaarachchi\nProduced: Diluk Vishmika [ND studio] · AC: Lakshan Perera",
    ""
  ],
  [
    "music",
    "Music Video",
    "Sanda Kathawak — Lavan Abhishek",
    "yt:rxXQzMRBMIU",
    "yt:rxXQzMRBMIU",
    "Director, Script & Cinematography: Dinusha Chamikara\nArtist: @LavanAbhishek · Music: @nimeshkulasinghe · Lyrics: Kusala Vidanapatirana\nStarring: Geethma Bandara · PM: Chamod Fernando",
    ""
  ],
  [
    "music",
    "Music Video",
    "Kelwiz — Denuwan",
    "yt:V0Sfr9bNS0o",
    "yt:V0Sfr9bNS0o",
    "DOP, Editor & Colorist: Dinusha Chamikara\nPerformed by: Kelwiz · Written by: Kavindu Mathnagaweera\nDirected by: Ryo Hera",
    ""
  ],
  [
    "music",
    "Music Video",
    "Ganata Hadila — RapZilla-LKM",
    "yt:fFNfjAsu2ps",
    "yt:fFNfjAsu2ps",
    "DOP, Editor & Colorist: Dinusha Chamikara\nMusic/Melody/Mix & Master: RapZilla-LKM · Lyrics: Dinesh Saranga\nDirector: RyoHera · Producer: Thilanka Fernando",
    ""
  ],
  [
    "music",
    "Music Video",
    "Popcorn — Azim Ousman x Dilo x OOSeven",
    "yt:8kEACdMpUI4",
    "yt:8kEACdMpUI4",
    "DOP, Colorist & Editor: Dinusha Chamikara\nDirector: Ryo Hera · Producer: Thilanka Fernando · Production House: Wize TV\nCast: Azim Ousman, Dilochana Perera, Jayan Madhushri, Ranga Herath, Tharindu Sanjaya",
    ""
  ],
  [
    "music",
    "Music Video",
    "Giridevi — RapZilla-LKM & MasterD",
    "yt:PUDCXQ77ELU",
    "yt:PUDCXQ77ELU",
    "DOP, Editor & Colorist: Dinusha Chamikara\nPerformed by: RapZilla-LKM & MasterD · Music: Akira Da Rapwolf\nDirector: Ryo Hera · Lyrics: Ranga Rathnayake, Dinesh Saranga, Daham Kuruppu",
    ""
  ],
  [
    "music",
    "Music Video",
    "Ape Thaale — Azim Ousman, DKM, Kelwiz & NST",
    "yt:P4lLHhdLtZI",
    "yt:P4lLHhdLtZI",
    "DOP, Colorist & Editor: Dinusha Chamikara\nMusic/Mix/Master: Azim Ousman · Director: Ryo Hera\nVFX: Asanka Fernando · Producer: Thilanka Fernando · Production House: Wize TV",
    ""
  ],
  [
    "music",
    "Music Video",
    "Jodu Dama — RapZilla-LKM x Anjali Rajkumar",
    "yt:m8wumLpo6LE",
    "yt:m8wumLpo6LE",
    "DOP, Editor & Colorist: Dinusha Chamikara\nPerformed by: RapZilla-LKM & Anjali Kumar · Lyrics: Dinesh Saranga\nDirector: Ryo Hera-LKM · Producer: Thilanka Fernando",
    ""
  ],
  [
    "music",
    "Music Video",
    "Обійми",
    "yt:ncYqTwakgqg",
    "yt:ncYqTwakgqg",
    "Dinusha Chamikara Films Production",
    ""
  ],
  [
    "music",
    "Music Video",
    "Arumosum — Hera",
    "yt:UPTD_0Q--5g",
    "yt:UPTD_0Q--5g",
    "Dinusha Chamikara Films Production",
    ""
  ],

  // Corporate (7)
  [
    "corp",
    "Corporate Commercial",
    "Tradin Organic",
    "assets/covers/tradin-organic.jpg",
    "vm:1207856578",
    "DOP, Editor & Colorist: Dinusha Chamikara\nAgency: HuntersLK\nClient: Tradin Organic Agriculture",
    "Brand Film"
  ],
  [
    "corp",
    "Corporate",
    "Dolcea Italia — Women’s Day",
    "assets/covers/dolcea-womens.jpg",
    "vm:1207841068",
    "Directed by & DOP: Dinusha Chamikara\nAgency: Pixel\nClient: Dolcea Italia",
    ""
  ],
  [
    "corp",
    "Corporate",
    "Goodfolks Promo",
    "assets/covers/goodfolks.jpg",
    "vm:1207818124",
    "Directed by, DOP, Editor & Colorist: Dinusha Chamikara\nClient: Goodfolks Private Limited",
    ""
  ],
  [
    "corp",
    "Corporate",
    "Maass Luxury",
    "assets/covers/maass-luxury.jpg",
    "vm:1207812163",
    "Directed by: Dinusha Chamikara\nClient: Maass Luxury",
    ""
  ],
  [
    "corp",
    "Corporate",
    "AMW — Associated Motorways",
    "assets/covers/amw.jpg",
    "vm:1207821132",
    "Directed by & DOP: Dinusha Chamikara\nAgency: HuntersLK\nClient: AMW — Associated Motorways Private Limited",
    ""
  ],
  [
    "corp",
    "Corporate · Event",
    "SLIIT Convocation",
    "assets/covers/sliit.jpg",
    "vm:1002160764",
    "Event After-Movie\nClient: SLIIT (Sri Lanka Institute of Information Technology)",
    ""
  ],
  [
    "corp",
    "Corporate",
    "Dolcea Italia — Christmas Market",
    "assets/covers/dolcea-xmas.jpg",
    "vm:1207836668",
    "DOP: Dinusha Chamikara\nClient: Dolcea Italia",
    ""
  ]
];

function thumbUrl(thumb) {
  if (thumb.startsWith("yt:")) {
    return `https://i.ytimg.com/vi/${thumb.slice(3)}/hqdefault.jpg`;
  }
  return thumb;
}

function embedUrl(media) {
  const [type, id] = media.split(":");
  if (type === "yt") return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  return `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&transparent=0`;
}

// Render uniform 16:9 grid
const grid = document.getElementById("grid");
function draw(filter) {
  const list = PROJECTS.filter(p => p[0] === filter);
  grid.innerHTML = list.map(p => {
    const idx = PROJECTS.indexOf(p);
    return `<button type="button" class="card" data-idx="${idx}">
      <img src="${thumbUrl(p[3])}" alt="${p[2]}" loading="lazy">
      <span class="shade" aria-hidden="true"></span>
      ${p[6] ? `<span class="card-tag">${p[6]}</span>` : ""}
      <span class="go" aria-hidden="true">↗</span>
      <span class="card-meta"><small>${p[1]}</small><h3>${p[2]}</h3></span>
    </button>`;
  }).join("");
}
draw("film");

document.getElementById("tabs").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#tabs button").forEach(b => {
    b.classList.remove("on");
    b.setAttribute("aria-selected", "false");
  });
  btn.classList.add("on");
  btn.setAttribute("aria-selected", "true");
  draw(btn.dataset.f);
});

// Modal (self-contained, zero external portfolio links)
const overlay = document.getElementById("overlay");
const ovFrame = document.getElementById("ovFrame");
const ovTitle = document.getElementById("ovTitle");
const ovSub = document.getElementById("ovSub");
const ovDesc = document.getElementById("ovDesc");

function renderCredits(raw) {
  const parts = raw
    .split(/\n|·/)
    .map(s => s.trim())
    .filter(Boolean);
  return parts.map(item => {
    const colon = item.indexOf(":");
    if (colon > 0) {
      const role = item.slice(0, colon).trim();
      const val = item.slice(colon + 1).trim();
      return `<div class="ov-credit-item"><small>${role}</small><span>${val}</span></div>`;
    }
    return `<div class="ov-credit-item"><small>Credit</small><span>${item}</span></div>`;
  }).join("");
}

function openModal(p) {
  ovTitle.textContent = p[2];
  ovSub.textContent = p[1];
  ovDesc.innerHTML = renderCredits(p[5]);
  ovFrame.innerHTML = `<iframe src="${embedUrl(p[4])}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${p[2]}"></iframe>`;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  overlay.hidden = true;
  ovFrame.innerHTML = "";
  document.body.style.overflow = "";
}

grid.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (!card) return;
  openModal(PROJECTS[Number(card.dataset.idx)]);
});
document.getElementById("reel").addEventListener("click", () => openModal(PROJECTS[0]));
document.getElementById("ovClose").addEventListener("click", closeModal);
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !overlay.hidden) closeModal(); });

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("in");
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Navbar scroll state + Parallax: Hero video + glow + BTS portrait
const topbar = document.getElementById("topbar");
const heroVideoWrap = document.querySelector(".hero-video-wrap");
const glow = document.querySelector(".hero-glow");
const abPhoto = document.querySelector(".parallax-img");
function onScroll() {
  const y = window.scrollY;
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
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Custom cursor
const cursor = document.getElementById("cursor");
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
const bookingForm = document.getElementById("f");
const msgEl = document.getElementById("msg");
function bodyText() {
  const g = id => document.getElementById(id).value.trim();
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
document.getElementById("sE").onclick = () => {
  if (!validForm()) return;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Project enquiry: " + document.getElementById("t").value)}&body=${encodeURIComponent(bodyText())}`;
  msgEl.textContent = "Opening your email app…";
};
document.getElementById("sW").onclick = () => {
  if (!validForm()) return;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(bodyText())}`, "_blank");
  msgEl.textContent = "Opening WhatsApp…";
};
