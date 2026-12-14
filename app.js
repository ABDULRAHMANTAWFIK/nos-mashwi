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
  body.innerHTML = [...order.entries()].map(([key, i]) => `
    <div class="order-line">
      <div class="name">${i.name}${i.detail ? `<small>${i.detail}</small>` : ""}</div>
      <div class="qty">
        <button type="button" data-dec="${key}" aria-label="تقليل ${i.name}">−</button>
        <b>${i.qty}</b>
        <button type="button" data-inc="${key}" aria-label="زيادة ${i.name}">+</button>
      </div>
    </div>`).join("");
}
function addToOrder(name, detail = "") {
  const key = name + "|" + detail;
  const cur = order.get(key) || { name, detail, qty: 0 };
  cur.qty += 1;
  order.set(key, cur);
  renderOrder();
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
  backdrop.hidden = !open;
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
    chip.classList.add("sel");
    return;
  }
  const add = e.target.closest("[data-add]");
  if (add) {
    const card = add.closest(".dish");
    const size = $(".size-chip.sel", card)?.dataset.size || "";
    addToOrder(add.dataset.add, size);
  }
});

let searchTimer;
$("#menuSearch").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => renderMenu(activeTab, e.target.value), 160);
});

/* card tilt (fine pointers only) */
function attachTilt() {
  if (reduced || !matchMedia("(pointer:fine)").matches) return;
  $$(".dish", grid).forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(700px) rotateY(${x * -7}deg) rotateX(${y * 7}deg) translateY(-5px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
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
  if (b) addToOrder(b.dataset.box);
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

/* hero mouse parallax */
if (!reduced && matchMedia("(pointer:fine)").matches) {
  $("#hero").addEventListener("pointermove", (e) => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    $(".hero-ghost").style.translate = `${x * -34}px ${y * -22}px`;
    $(".hero-badge").style.translate = `${x * 16}px ${y * 12}px`;
  });
}

/* ---------- sparks canvas ---------- */
(function sparks() {
  const canvas = $("#sparks");
  if (reduced || !canvas) return;
  const ctx = canvas.getContext("2d");
  let W, H, parts = [], raf;
  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  function spawn() {
    return {
      x: Math.random() * W, y: H + 10,
      r: Math.random() * 2.6 + .8,
      vy: -(Math.random() * 1.1 + .45),
      vx: (Math.random() - .5) * .5,
      life: 0, max: 260 + Math.random() * 220,
      hue: 18 + Math.random() * 26,
    };
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    if (parts.length < 46 && Math.random() < .5) parts.push(spawn());
    parts = parts.filter((p) => p.life < p.max && p.y > -12);
    for (const p of parts) {
      p.life++; p.x += p.vx + Math.sin(p.life / 22) * .35; p.y += p.vy;
      const fade = Math.sin((p.life / p.max) * Math.PI);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue},95%,55%,${fade * .75})`;
      ctx.shadowColor = "rgba(249,115,22,.8)";
      ctx.shadowBlur = 8;
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  resize();
  addEventListener("resize", resize);
  new IntersectionObserver(([en]) => {
    if (en.isIntersecting) { cancelAnimationFrame(raf); frame(); }
    else cancelAnimationFrame(raf);
  }).observe(canvas);
})();

/* ---------- init ---------- */
$("#year").textContent = new Date().getFullYear();
renderMenu(tabKeys[0]);
renderOrder();
requestAnimationFrame(() => { movePill($(".tab-btn.active")); onScroll(); });
addEventListener("resize", () => movePill($(".tab-btn.active")));
addEventListener("load", () => movePill($(".tab-btn.active")));
