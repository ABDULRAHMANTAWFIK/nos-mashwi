"use strict";
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- menu data (from the published menu post, 10 Dec 2026; no unconfirmed prices) ---------- */
const MENU = {
  sandwiches: {
    label: "ساندوتشات", icon: "🥙",
    items: [
      ["ساندوتش كفتة", "كفتة مشوية على الفحم في عيش طازة مع سلطاتنا.", "الأكثر طلباً"],
      ["ساندوتش استيك", "شرايح استيك مشوية بتتبيلة نص مشوي.", ""],
      ["ساندوتش شيش", "قطع شيش طرية متبلة ومشوية على مهل.", ""],
      ["حواوشي", "حواوشي بلدي مقرمش من بره وطري من جوه.", ""],
      ["حواوشي موتزاريلا", "نفس الحواوشي بس بقلب موتزاريلا سايحة.", "جديد"],
      ["ساندوتش طرب", "طرب مشوي على الفحم لعشاق الطعم الأصيل.", ""],
      ["ساندوتش كبدة", "كبدة مشوية بتتبيلة خاصة.", ""],
      ["ساندوتش كفتة فراخ", "كفتة فراخ خفيفة ومشوية على الفحم.", ""],
      ["دونر استيك", "دونر استيك مع خيار مخلل وصوص.", ""],
      ["ساندوتش 1/2 مشوي", "ساندوتش البيت: فراخ وكابوتشا وصوص شيتوس.", "توقيعنا"],
      ["ساندوتش فروج", "قطع دجاج مع خيار مخلل وتومية.", ""],
    ],
  },
  weight: {
    label: "مشويات بالوزن", icon: "⚖️", sizes: ["كيلو", "نص كيلو", "ربع كيلو"],
    items: [
      ["طرب", "طرب بلدي مشوي على الفحم، يتباع بالوزن.", ""],
      ["كفتة", "كفتة مشوية على الفحم، بالوزن اللي يناسب عزومتك.", ""],
      ["فراخ", "فراخ مشوية متبلة على الفحم.", ""],
      ["استيك فلتو", "استيك فلتو مشوي، قطعية فاخرة لعشاق اللحمة.", "فاخر"],
    ],
  },
  meals: {
    label: "وجبات", icon: "🍗",
    items: [
      ["وجبة ربع فرخة", "ربع فرخة مشوية مع سلطات.", ""],
      ["وجبة ربع فراخ وكفتة", "ربع فراخ وسيخ كفتة مع أرز وسلطات.", ""],
      ["وجبة نص فراخ", "نص فراخ مشوية مع أرز وسلطات.", ""],
      ["وجبة نص فراخ وكفتة", "نص فراخ وسيخ كفتة مع سلطات.", "للأكيلة"],
      ["وجبة فراخ وكبدة", "فراخ مشوية مع شريحة كبدة وسلطات.", ""],
      ["وجبة كفتة وفراخ", "تشكيلة سيخ كفتة وفراخ مشوية مع سلطات.", ""],
    ],
  },
  boxes: {
    label: "بوكسات", icon: "🎁",
    items: [
      ["بوكس الأكيل", "للي جاي جعان بجد: تشكيلة مشويات تقيلة.", "الأقوى"],
      ["بوكس 1/2 مشوي", "بوكس البيت بتوقيع نص مشوي.", "توقيعنا"],
      ["بوكس الشلة", "حواوشي وكبدة وطرب — معمول لقعدة الصحاب.", "للشلة"],
      ["بوكس التوفير", "كفتة وشيش وحواوشي بقيمة حلوة.", "وفّر"],
      ["بوكس المزاج", "تشكيلة على مزاجك من مشوياتنا.", ""],
    ],
  },
  drinks: {
    label: "مشروبات", icon: "🥤",
    items: [
      ["بيبسي", "ساقع يطفّي نار الشطة.", ""],
      ["صن شاين", "عصير صن شاين منعش.", ""],
      ["مياه", "مياه معدنية.", ""],
      ["شاي على الفحم", "خاتمة القعدة: شاي متعمر على الفحم.", "مزاج"],
    ],
  },
};

/* real licensed grill photography (see PROVENANCE.md) */
const PHOTOS = {
  sandwiches: ["kofta-skewers", "steak-fire", "chicken-skewers", "shawarma-wrap", "lamb-chops-board", "chicken-flatbread"],
  weight: ["kofta-skewers", "steak-fire", "chicken-skewers", "lamb-chops-board"],
  meals: ["grilled-chicken", "chicken-skewers", "mixed-platter", "chicken-flatbread", "lamb-chops-plate", "kofta-skewers"],
  boxes: ["mixed-platter", "lamb-chops-plate", "lamb-chops-board", "chicken-flatbread", "kofta-skewers"],
  drinks: ["embers", "steak-flames-smoke"],
};
const PHOTO_ALT = {
  "shawarma-wrap": "ساندوتش مشويات حقيقي ملفوف",
  "chicken-flatbread": "فراخ مشوية حقيقية على عيش بلدي",
  "kofta-skewers": "أسياخ كفتة حقيقية على الفحم",
  "steak-fire": "استيك حقيقي يتشوي وسط اللهب",
  "chicken-skewers": "أسياخ فراخ حقيقية على شواية فحم",
  "lamb-chops-board": "ريش مشوية حقيقية مع خضار",
  "mixed-platter": "صينية مشاوي مشكلة حقيقية",
  "lamb-chops-plate": "طبق مشويات حقيقي",
  "grilled-chicken": "فراخ حقيقية تتشوي على الشواية",
  "embers": "جمر فحم حقيقي متوهج",
  "steak-flames-smoke": "مشويات حقيقية فوق نار ودخان",
};
const photoFor = (catKey, i) => PHOTOS[catKey][i % PHOTOS[catKey].length];

/* ---------- order state ---------- */
const order = new Map(); // key -> {name, detail, qty}
const orderCountEls = [$("#orderCount"), $("#orderCountMobile")];

function orderTotalQty() {
  return [...order.values()].reduce((a, i) => a + i.qty, 0);
}
function renderOrder() {
  const n = orderTotalQty();
  orderCountEls.forEach((el) => {
    el.textContent = n;
    el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
  });
  const body = $("#drawerBody");
  if (!order.size) {
    body.innerHTML = `<div class="drawer-empty"><span class="big">🔥</span>
      لسه ما اخترتش حاجة.<br>روح للمنيو وضيف اللي نفسك فيه.</div>`;
    return;
  }
  body.innerHTML = [...order.entries()].map(([key, i], n) => `
    <div class="order-line" style="animation-delay:${n * 70}ms">
      <div class="name">${i.name}${i.detail ? `<small>${i.detail}</small>` : ""}</div>
      <div class="qty">
        <button type="button" data-dec="${key}" aria-label="تقليل ${i.name}">−</button>
        <b>${i.qty}</b>
        <button type="button" data-inc="${key}" aria-label="زيادة ${i.name}">+</button>
      </div>
    </div>`).join("");
}
function flyToCart(sourceEl) {
  if (reduced || !sourceEl) return;
  const target = innerWidth <= 960 && mobileBar.classList.contains("show")
    ? $("#openOrderMobile") : $("#openOrder");
  const a = sourceEl.getBoundingClientRect(), b = target.getBoundingClientRect();
  const dot = document.createElement("span");
  dot.className = "fly-ember";
  dot.setAttribute("aria-hidden", "true");
  document.body.appendChild(dot);
  const x0 = a.left + a.width / 2 - 11, y0 = a.top + a.height / 2 - 11;
  const x1 = b.left + b.width / 2 - 11, y1 = b.top + b.height / 2 - 11;
  const arc = Math.min(190, Math.abs(x1 - x0) * .42 + 70);
  const anim = dot.animate([
    { transform: `translate(${x0}px,${y0}px) scale(.7)`, opacity: 1 },
    { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - arc}px) scale(1.25)`, opacity: 1, offset: .55 },
    { transform: `translate(${x1}px,${y1}px) scale(.35)`, opacity: .9 },
  ], { duration: 780, easing: "cubic-bezier(.22,1,.36,1)" });
  anim.onfinish = () => {
    dot.remove();
    orderCountEls.forEach((el) => { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); });
  };
}
function addToOrder(name, detail = "", sourceEl = null) {
  const key = name + "|" + detail;
  const cur = order.get(key) || { name, detail, qty: 0 };
  cur.qty += 1;
  order.set(key, cur);
  renderOrder();
  if (sourceEl) {
    sourceEl.classList.remove("added"); void sourceEl.offsetWidth; sourceEl.classList.add("added");
    flyToCart(sourceEl);
  }
  toast(`اتضاف «${name}${detail ? " — " + detail : ""}» لطلبك 🔥`);
}
$("#drawerBody").addEventListener("click", (e) => {
  const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
  if (inc) order.get(inc.dataset.inc).qty += 1;
  if (dec) {
    const item = order.get(dec.dataset.dec);
    item.qty -= 1;
    if (item.qty <= 0) order.delete(dec.dataset.dec);
  }
  if (inc || dec) renderOrder();
});

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- drawer ---------- */
const drawer = $("#orderDrawer"), backdrop = $("#drawerBackdrop");
function setDrawer(open) {
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  if (open) {
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add("show"));
  } else {
    backdrop.classList.remove("show");
    setTimeout(() => { if (!drawer.classList.contains("open")) backdrop.hidden = true; }, reduced ? 0 : 460);
  }
  document.body.style.overflow = open ? "hidden" : "";
}
$("#openOrder").addEventListener("click", () => setDrawer(true));
$("#openOrderMobile").addEventListener("click", () => setDrawer(true));
$("#closeOrder").addEventListener("click", () => setDrawer(false));
backdrop.addEventListener("click", () => setDrawer(false));
addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });

$("#copyOrder").addEventListener("click", async () => {
  if (!order.size) { toast("قائمة طلبك فاضية لسه"); return; }
  const lines = [...order.values()].map((i) => `• ${i.name}${i.detail ? " (" + i.detail + ")" : ""} × ${i.qty}`);
  const text = `طلب من موقع نص مشوي:\n${lines.join("\n")}`;
  try {
    await navigator.clipboard.writeText(text);
    toast("اتنسخ طلبك — الصقه أو اقراه في المكالمة ✅");
  } catch {
    toast("ما قدرناش ننسخ، اقرأ طلبك في المكالمة");
  }
});

/* ---------- menu tabs + grid ---------- */
const tabsEl = $("#tabs"), pill = $("#tabPill"), grid = $("#menuGrid");
const tabKeys = Object.keys(MENU);
tabsEl.insertAdjacentHTML("beforeend", tabKeys.map((k, i) =>
  `<button type="button" role="tab" class="tab-btn${i === 0 ? " active" : ""}" data-tab="${k}" aria-selected="${i === 0}">${MENU[k].icon} ${MENU[k].label}</button>`
).join(""));

function movePill(btn) {
  pill.style.width = btn.offsetWidth + "px";
  pill.style.transform = `translateX(${btn.offsetLeft - 6.4}px)`;
}
let activeTab = tabKeys[0];
function renderMenu(key, query = "") {
  activeTab = key;
  const q = query.trim();
  let entries = [];
  if (q) {
    for (const [ck, cat] of Object.entries(MENU)) {
      cat.items.forEach(([name, desc, tag], i) => {
        if ((name + " " + desc + " " + cat.label).includes(q))
          entries.push({ ck, cat, name, desc, tag, i });
      });
    }
  } else {
    const cat = MENU[key];
    entries = cat.items.map(([name, desc, tag], i) => ({ ck: key, cat, name, desc, tag, i }));
  }
  if (!entries.length) {
    grid.innerHTML = `<p class="menu-empty">ما لقيناش «${q}» في المنيو — جرّب كلمة تانية أو كلمنا على الرقمين.</p>`;
    return;
  }
  grid.innerHTML = entries.map(({ ck, cat, name, desc, tag, i }, n) => {
    const photo = photoFor(ck, i);
    return `
    <article class="dish" style="animation-delay:${n * 70}ms">
      <figure class="dish-photo">
        <img src="assets/photos/${photo}.webp" alt="${PHOTO_ALT[photo]}" width="800" height="560" loading="lazy" decoding="async">
        ${q ? `<span class="dish-cat">${cat.label}</span>` : ""}
      </figure>
      <h3>${name}</h3>
      <p>${desc}</p>
      ${cat.sizes ? `<div class="size-row" role="group" aria-label="اختر الوزن">
        ${cat.sizes.map((s, j) => `<button type="button" class="size-chip${j === 0 ? " sel" : ""}" data-size="${s}">${s}</button>`).join("")}
      </div>` : ""}
      <div class="dish-foot">
        ${tag ? `<span class="dish-tag">${tag}</span>` : "<span></span>"}
        <button type="button" class="add-btn" data-add="${name}">ضيف لطلبي +</button>
      </div>
    </article>`;
  }).join("");
  attachTilt();
}
tabsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn || btn.classList.contains("active")) return;
  $$(".tab-btn", tabsEl).forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
  btn.classList.add("active");
  btn.setAttribute("aria-selected", "true");
  movePill(btn);
  $("#menuSearch").value = "";
  renderMenu(btn.dataset.tab);
});
grid.addEventListener("click", (e) => {
  const chip = e.target.closest(".size-chip");
  if (chip) {
    $$(".size-chip", chip.parentElement).forEach((c) => c.classList.remove("sel"));
    void chip.offsetWidth;
    chip.classList.add("sel");
    return;
  }
  const add = e.target.closest("[data-add]");
  if (add) {
    const card = add.closest(".dish");
    const size = $(".size-chip.sel", card)?.dataset.size || "";
    addToOrder(add.dataset.add, size, add);
  }
});

let searchTimer;
$("#menuSearch").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => renderMenu(activeTab, e.target.value), 160);
});

/* 3D tilt (fine pointers only) — smoothed with rAF lerp */
const finePointer = matchMedia("(pointer:fine)").matches;
function tiltify(card, strength = 7, lift = -6) {
  if (reduced || !finePointer || card.dataset.tiltBound) return;
  card.dataset.tiltBound = "1";
  let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, hovering = false;
  const step = () => {
    cx += (tx - cx) * .16; cy += (ty - cy) * .16;
    card.style.transform =
      `perspective(760px) rotateY(${cx * -strength}deg) rotateX(${cy * strength}deg) translateY(${hovering ? lift : 0}px) scale(${hovering ? 1.015 : 1})`;
    if (Math.abs(tx - cx) > .001 || Math.abs(ty - cy) > .001) raf = requestAnimationFrame(step);
    else if (!hovering) card.style.transform = "";
  };
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - .5;
    ty = (e.clientY - r.top) / r.height - .5;
    hovering = true;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
  });
  card.addEventListener("pointerleave", () => {
    hovering = false; tx = 0; ty = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
  });
}
function attachTilt() {
  $$(".dish", grid).forEach((c) => tiltify(c, 7, -6));
}

/* ---------- boxes row ---------- */
$("#boxesRow").innerHTML = MENU.boxes.items.map(([name, desc, tag], i) => `
  <article class="box-card reveal" style="transition-delay:${i * 90}ms">
    <img class="box-photo" src="assets/photos/${photoFor("boxes", i)}.webp" alt="${PHOTO_ALT[photoFor("boxes", i)]}" width="800" height="1000" loading="lazy" decoding="async">
    <span class="box-shade" aria-hidden="true"></span>
    <span class="box-num" aria-hidden="true">${i + 1}</span>
    ${tag ? `<span class="dish-tag">${tag}</span>` : "<span></span>"}
    <h3>${name}</h3>
    <p>${desc}</p>
    <button type="button" class="add-btn" data-box="${name}">ضيف لطلبي +</button>
  </article>`).join("");
$("#boxesRow").addEventListener("click", (e) => {
  const b = e.target.closest("[data-box]");
  if (b) addToOrder(b.dataset.box, "", b);
});

/* ---------- marquee duplicate for seamless loop ---------- */
const track = $("#marqueeTrack");
track.innerHTML += track.innerHTML;

/* ---------- reveal on scroll + counters ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    $$("[data-count]", en.target).forEach(runCounter);
    if (en.target.hasAttribute("data-count")) runCounter(en.target);
    io.unobserve(en.target);
  });
}, { threshold: 0.18 });
$$(".reveal").forEach((el) => io.observe(el));

function runCounter(el) {
  if (el.dataset.done) return;
  el.dataset.done = "1";
  const target = +el.dataset.count;
  if (reduced) { el.textContent = target; return; }
  const t0 = performance.now(), dur = 1300;
  (function tick(now) {
    const p = Math.min((now - t0) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

/* ---------- header, progress, mobile bar, parallax ---------- */
const topbar = $("#topbar"), progress = $("#scrollProgress"), mobileBar = $("#mobileBar");
const parallaxEls = $$("[data-parallax]");
let ticking = false;
function onScroll() {
  const y = scrollY;
  topbar.classList.toggle("shrunk", y > 60);
  mobileBar.classList.toggle("show", y > innerHeight * 0.55);
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  if (!reduced && y < innerHeight * 1.2) {
    parallaxEls.forEach((el) => {
      el.style.translate = `0 ${y * parseFloat(el.dataset.parallax)}px`;
    });
  }
  ticking = false;
}
addEventListener("scroll", () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });

/* hero layered parallax + fire glow following pointer/touch */
if (!reduced) {
  const hero = $("#hero"), fire = $("#cursorFire"), bg = $(".hero-bg"),
    ghost = $(".hero-ghost"), badge = $(".hero-badge"), archWrap = $(".hero-arch-wrap"),
    copy = $(".hero-copy");
  let px = .5, py = .5, cx = .5, cy = .5, heroRaf = 0, heroActive = false;
  const heroStep = () => {
    cx += (px - cx) * .12; cy += (py - cy) * .12;
    const x = cx - .5, y = cy - .5, r = hero.getBoundingClientRect();
    fire.style.transform = `translate(${cx * r.width - fire.offsetWidth / 2}px,${cy * r.height - fire.offsetHeight / 2}px)`;
    bg.style.transform = `scale(1.045) translate(${x * -16}px,${y * -10}px)`;
    ghost.style.translate = `${x * -38}px ${y * -24}px`;
    if (badge) badge.style.translate = `${x * 18}px ${y * 13}px`;
    copy.style.translate = `${x * 7}px ${y * 5}px`;
    if (finePointer && archWrap.classList.contains("tilt-ready"))
      archWrap.style.transform =
        `perspective(900px) rotateY(${x * -7}deg) rotateX(${y * 5}deg) translate(${x * 10}px,${y * 7}px)`;
    if (heroActive || Math.abs(px - cx) > .0008 || Math.abs(py - cy) > .0008)
      heroRaf = requestAnimationFrame(heroStep);
  };
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    px = (e.clientX - r.left) / r.width;
    py = (e.clientY - r.top) / r.height;
    heroActive = true;
    hero.classList.add("fire-awake");
    cancelAnimationFrame(heroRaf); heroRaf = requestAnimationFrame(heroStep);
  }, { passive: true });
  hero.addEventListener("pointerleave", () => {
    heroActive = false; px = .5; py = .72;
    hero.classList.remove("fire-awake");
    cancelAnimationFrame(heroRaf); heroRaf = requestAnimationFrame(heroStep);
  });
  setTimeout(() => archWrap.classList.add("tilt-ready"), 1500);
}

/* magnetic primary buttons (desktop only) */
if (!reduced && finePointer) {
  $$(".btn-ember,.call-btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      btn.style.transform = `translate(${x * 12}px,${y * 9 - 3}px) scale(1.03)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
  $$(".story-card").forEach((c) => tiltify(c, 5, -10));
  $$(".box-card").forEach((c) => tiltify(c, 6, -10));
  $$(".g-card").forEach((c) => tiltify(c, 6, -8));
}

/* drag rows with inertia (mouse); touch keeps native scroll + snap */
function dragRow(row) {
  if (!row || reduced) return;
  let down = false, startX = 0, startScroll = 0, lastX = 0, lastT = 0, velocity = 0, momentum = 0, moved = false;
  row.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true; moved = false;
    startX = lastX = e.clientX; startScroll = row.scrollLeft;
    lastT = performance.now(); velocity = 0;
    cancelAnimationFrame(momentum);
  });
  addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5 && !moved) { moved = true; row.classList.add("dragging"); }
    if (!moved) return;
    row.scrollLeft = startScroll - dx; /* grab-follow; RTL next = drag right */
    const now = performance.now();
    velocity = (e.clientX - lastX) / Math.max(now - lastT, 1);
    lastX = e.clientX; lastT = now;
  }, { passive: true });
  addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    row.classList.remove("dragging");
    if (!moved) return;
    let v = -velocity * 16;
    const glide = () => {
      v *= .94;
      row.scrollLeft += v;
      if (Math.abs(v) > .4) momentum = requestAnimationFrame(glide);
    };
    momentum = requestAnimationFrame(glide);
  });
  row.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
}
dragRow($("#galleryRow"));
dragRow($("#boxesRow"));

/* gallery cards swell near centre + gentle image parallax on scroll */
if (!reduced) {
  const galleryRow = $("#galleryRow"), gCards = $$(".g-card", galleryRow);
  let gTick = false;
  const galleryScale = () => {
    const mid = galleryRow.getBoundingClientRect().left + galleryRow.clientWidth / 2;
    gCards.forEach((card) => {
      const r = card.getBoundingClientRect();
      const d = Math.min(Math.abs(r.left + r.width / 2 - mid) / (galleryRow.clientWidth / 2), 1);
      card.style.setProperty("--g-scale", (1.07 - d * .1).toFixed(3));
    });
    gTick = false;
  };
  galleryRow.addEventListener("scroll", () => {
    if (!gTick) { gTick = true; requestAnimationFrame(galleryScale); }
  }, { passive: true });
  requestAnimationFrame(galleryScale);

  const parallaxImgs = $$(".story-photo img,.g-card img,.box-photo");
  let pTick = false;
  const imgParallax = () => {
    parallaxImgs.forEach((img) => {
      const r = img.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const offset = ((r.top + r.height / 2) / innerHeight - .5) * -18;
      img.style.translate = `0 ${offset.toFixed(1)}px`;
    });
    pTick = false;
  };
  addEventListener("scroll", () => {
    if (!pTick) { pTick = true; requestAnimationFrame(imgParallax); }
  }, { passive: true });
  requestAnimationFrame(imgParallax);
}

/* ---------- sparks canvas ---------- */
(function sparks() {
  const canvas = $("#sparks");
  if (reduced || !canvas) return;
  const ctx = canvas.getContext("2d");
  let W, H, parts = [], raf, running = false, t = 0;
  const maxParts = () => (innerWidth <= 640 ? 34 : innerWidth <= 1024 ? 48 : 66);
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = canvas.offsetWidth; H = canvas.offsetHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function spawn(anywhere = false) {
    const big = Math.random() < .12;
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 10,
      r: big ? Math.random() * 2.2 + 2.6 : Math.random() * 2.2 + .7,
      vy: -(Math.random() * 1.25 + .45) * (big ? .75 : 1),
      vx: (Math.random() - .5) * .55,
      life: anywhere ? Math.random() * 180 : 0,
      max: 280 + Math.random() * 240,
      hue: 16 + Math.random() * 30,
      phase: Math.random() * Math.PI * 2,
    };
  }
  function frame() {
    if (!running) return;
    t++;
    ctx.clearRect(0, 0, W, H);
    const cap = maxParts();
    if (parts.length < cap && Math.random() < .72) parts.push(spawn());
    parts = parts.filter((p) => p.life < p.max && p.y > -14);
    const gust = Math.sin(t / 190) * .32;
    for (const p of parts) {
      p.life++;
      p.x += p.vx + gust + Math.sin(p.life / 20 + p.phase) * .42;
      p.y += p.vy * (1 + Math.sin(p.life / 34 + p.phase) * .18);
      const fade = Math.sin((p.life / p.max) * Math.PI);
      const flicker = .72 + Math.sin(p.life / 5 + p.phase) * .28;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * flicker, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue},96%,${52 + flicker * 12}%,${fade * .82})`;
      ctx.shadowColor = "rgba(249,115,22,.85)";
      ctx.shadowBlur = p.r > 2.6 ? 13 : 7;
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  resize();
  parts = Array.from({ length: Math.round(maxParts() * .65) }, () => spawn(true));
  addEventListener("resize", resize);
  new IntersectionObserver(([en]) => {
    running = en.isIntersecting && !document.hidden;
    cancelAnimationFrame(raf);
    if (running) frame();
  }).observe(canvas);
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden && canvas.getBoundingClientRect().bottom > 0;
    cancelAnimationFrame(raf);
    if (running) frame();
  });
})();

/* ---------- init ---------- */
$("#year").textContent = new Date().getFullYear();
renderMenu(tabKeys[0]);
renderOrder();
requestAnimationFrame(() => {
  document.body.classList.add("loaded");
  movePill($(".tab-btn.active")); onScroll();
});
addEventListener("resize", () => movePill($(".tab-btn.active")));
addEventListener("load", () => movePill($(".tab-btn.active")));

/* ---------- cinematic intro v4: skip / auto-dismiss / sparks ---------- */
(function intro() {
  const el = $("#intro");
  if (!el) return;
  const params = new URLSearchParams(location.search);
  if (reduced || params.has("skipintro")) {
    el.remove();
    document.body.classList.add("intro-done", "intro-skipped");
    return;
  }
  document.body.classList.add("intro-lock");
  const sparksBox = $("#introSparks");
  if (sparksBox) {
    const drops = [0.62, 0.92, 1.22, 1.52]; // skewer landing moments (s)
    drops.forEach((t) => {
      for (let i = 0; i < 9; i++) {
        const s = document.createElement("i");
        s.style.left = 12 + Math.random() * 76 + "%";
        s.style.setProperty("--sx", (Math.random() * 150 - 75).toFixed(0) + "px");
        s.style.setProperty("--sy", (-70 - Math.random() * 110).toFixed(0) + "px");
        s.style.animationDelay = t + Math.random() * 0.08 + "s";
        sparksBox.appendChild(s);
      }
    });
  }
  let finished = false;
  const finish = (skipped) => {
    if (finished) return;
    finished = true;
    document.body.classList.remove("intro-lock");
    document.body.classList.add("intro-done");
    if (skipped) document.body.classList.add("intro-skipped");
    el.classList.add("done");
    setTimeout(() => el.remove(), 750);
  };
  el.addEventListener("pointerdown", () => finish(true));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish(true);
  }, { once: true });
  if (params.has("introhold")) el.classList.add("hold");
  else setTimeout(() => finish(false), 3450); // hard guarantee: never trap the user
})();
