# موقع نص مشوي — 1/2 مشوي

موقع static عربي RTL لمطعم «نص مشوي» (نصك الحلو مشوي) في مركز الفشن،
شارع البحر الأعظم، أمام مطعم كبدة ومخ وكافيه بودا.
أرقام الطلب: 01112030721 — 01042436767.

## التشغيل محلياً

```bash
cd nos-mashwi-website
python3 -m http.server 8471
# افتح http://127.0.0.1:8471
```

أو افتح `index.html` مباشرة في المتصفح (الخطوط والصور محلية بالكامل).

## النشر

الموقع منشور للمعاينة على GitHub Pages:
https://abdulrahmantawfik.github.io/nos-mashwi/

المستودع: https://github.com/ABDULRAHMANTAWFIK/nos-mashwi
فرع `main` يحتوي سورس الموقع ووثائقه، وفرع `gh-pages` يحتوي نسخة الموقع المنشورة.
لا توجد خطوة build، وكل مسارات الأصول نسبية لتعمل تحت `/nos-mashwi/`،
مع `canonical` و`og:image` مطلقين لرابط GitHub Pages الحالي. عند الانتقال
إلى دومين نهائي، حدّث هذين الرابطين في `index.html`.

## البنية

- `index.html` — الصفحة والميتا وبيانات Restaurant المنظمة
- `styles.css` — التصميم والأنيميشن (مع احترام `prefers-reduced-motion`)
- `app.js` — بيانات المنيو، التبويبات، قائمة الطلب، شرر الهيرو، العدادات
- `assets/` — اللوجو الرسمي (الأصلي + نسخة شفافة مقصوصة + فافيكون + صورة مشاركة) والخطوط
- `assets/photos/` — 12 صورة مشاوي ونار حقيقية مرخصة من Pexels، مضغوطة WebP ومحفوظة محلياً
- `PROVENANCE.md` — مصدر وترخيص كل صورة
- `DESIGN.md` و`PLAN-REVIEW.md` — نظام التصميم المعتمد (هيرو داكن ناري بالكامل) وخطة التنفيذ
- `screenshots/` — لقطات اختبار ديسكتوب وموبايل

## ملاحظات بيانات مهمة

- اللوجو الرسمي مستخدم كما هو دون إعادة رسم؛ النسخة الشفافة مقصوصة من الأصل.
- أصناف المنيو من منشور المنيو على صفحة فيسبوك الرسمية (10 ديسمبر 2026).
- الهيرو داكن ناري بالكامل بصورة مشاوي فوق جمر حقيقية، مع شرر ودخان وتوهج وبارالاكس،
  ومعرض «من قلب النار» وبطاقات منيو وبوكسات بصور حقيقية وبحث في المنيو.
- **دخلة سينمائية وخطوط جديدة (v4):** يفتح الموقع على سواد فحمي وخط جمر يشتعل،
  ثم تنزل 4 أسياخ مشاوي حقيقية واحدة ورا التانية على الشواية مع شرر واهتزاز،
  وتومض علامة ½ نيون حمراء وتشتعل، ويُختم اللوجو الرسمي مع شعار «نصك الحلو مشوي»،
  ثم ينفتح بابان على هيرو جديد بعنوان عملاق مكدّس وشريط صور سفلي. الدخلة نحو
  3 ثوانٍ، قابلة للتخطي بالنقر أو زر «تخطي الدخلة» أو لوحة المفاتيح، وتختفي
  تلقائياً حتماً، ويتجاوزها `prefers-reduced-motion` فوراً.
- **الخطوط (v4):** Changa ExtraBold للعناوين والأزرار بطابع يافطة مشويات جريئة،
  Rubik للنصوص، وRakkas للشعار الفرعي والكلمات المميزة. كلها WOFF2 محلية
  برخصة SIL OFL 1.1 من مستودع google/fonts الرسمي (ملفات `*-OFL.txt` بجوارها)،
  دون أي اعتماد على CDN وقت التشغيل. استُبدلت Cairo/Amiri نهائياً وحُذفت ملفاتهما.
- حركة سينمائية (Motion v3): دخول هيرو متسلسل وخط جمر متحرك ولهب يتبع المؤشر/اللمس،
  شرر Canvas أغنى يتوقف خارج الشاشة، ميلان 3D ولمعة للبطاقات، أزرار مغناطيسية على
  الديسكتوب، كشف أقسام بقص قوسي وبارالاكس صور، مؤشر تبويب نابض، نقطة نار تطير من
  زر الإضافة إلى عدّاد «طلبي»، وسحب معرض/بوكسات بقصور ذاتي. كلها CSS/JS أصلي خفيف
  بـtransform/opacity، وتتوقف مع `prefers-reduced-motion`.
- الصور العامة من Pexels لأجواء الشوي، وليست صور أطباق المطعم الفعلية؛
  راجع `PROVENANCE.md` واستبدلها بصور المطعم عند توفرها.
- **الأسعار غير معروضة** لأن ربط كل سعر بصنفه من صور المنيو غير مؤكد؛
  الموقع يوجّه العميل للاتصال لتأكيد السعر والعروض. أضف الأسعار في `app.js`
  بعد تأكيدها من المطعم.
- مواعيد العمل ورسوم/مناطق التوصيل غير مذكورة لأنها غير مؤكدة.
- قائمة الطلب تُنسخ وتُقرأ في مكالمة لأي من الرقمين؛ لم يُفترض أن أي رقم واتساب.
- تنبيه: يوجد مطعم آخر بنفس الاسم في 6 أكتوبر — لا تخلط بياناته ببيانات الفشن.

## المنيو الرسمي بالأسعار (14 ديسمبر 2026)
- أرسل المالك صورتي المنيو الرسمي، ونُقلت كل الأصناف والأسعار نصياً: 11 ساندوتشاً، 4 مشويات بالوزن (ربع/نص/كيلو)، 6 وجبات، 5 بوكسات، 5 مشروبات.
- الأسعار ظاهرة على كل بطاقة، وسعر الوزن يتغير مع الاختيار، والسلة تحسب الإجمالي ونسخ الطلب يشمله.
- صورتا المنيو الأصليتان مضغوطتان في `assets/menu-official-1.webp` و`assets/menu-official-2.webp` وتظهران في قسم «شوف المنيو الرسمي بصوره الأصلية» (Lazy Loading).
- دُققت الأصناف مقابل الصور: لا صنف في الموقع خارج المنيو الرسمي (أُزيلت إشارات الريش من المعرض وبطاقات الصور، وأُضيف «ويسكي» للمشروبات كما هو مكتوب).
- حُذف قسما «حكايتنا» و«من قلب النار» بالكامل بروابطهما، وأعيد تصميم الهيدر كهيدر عائم زجاجي فحمي بخط جمر سفلي، وأُضيفت حقوق المطوّر في الفوتر: «تم التطوير بواسطة eng abdulrahman tawfik» مرتبطة بواتسابه.
- أُعيد بناء هيرو الموبايل: عنوان لا يُقص عند 360px، أزرار جنباً إلى جنب، قوس متناسب، وحركة واحدة هادئة.
- v10/v11 أداء بلا حذف إيفيكتات: كل الإيفيكتات باقية (دخلة، شرر، دخان، توهج، بارالاكس، ميلان، مغناطيسية، شريط متحرك، طيران سلة) وظاهرة على الموبايل؛ عولج اللاج بقص الخطوط عربي/لاتيني (610KB→175KB)، صور هيرو responsive (800/1200)، لوجو WebP (142KB→32KB)، كانفس شرر بسبرايت جاهز بدل shadowBlur وDPR أقل على الموبايل، إلغاء blur الدخان وmix-blend، وتخزين مستطيل الهيرو بدل قراءة layout كل إطار. أول تحميل تقريبي 1.22MB→0.56MB.

## v12 layout + sign header (layout12)
- Full-width charcoal sign header with neon arch edge; mobile uses two organised rows (brand/actions, then segmented nav).
- Unified 1240px container/gutter and consistent RTL alignment across hero, menu, boxes, visit and footer.
- Menu tabs wrap instead of clipping; dish cards are equal-height flex columns; box content is bottom-aligned.
- Anchor offset uses `scroll-padding-top` so section titles never hide under the fixed header.
- All effects and the perf11 optimisations are retained.

## v13 no-fixed UI + mobile font (nofixed13)
- Owner: «كلمة نص مشوي بايظة» + remove bottom bar and top nav row; while scrolling nothing fixed should show, only site content; also «غير الخط في الموبايل».
- Hero word «½ مشوي» is now a solid fire-gradient fill (no hollow outline) with extra line-height/padding so sheen/yeh dots are intact.
- Deleted: mobile bottom bar (اتصل بينا/المنيو/طلبي), header nav row (المنيو/البوكسات/زورونا), scroll-progress bar, floating toast. Header is static at the top only (position:relative) and scrolls away; only the intro and order drawer are fixed, when opened intentionally. Fly-to-cart only flies when the header cart is visible, otherwise the add button confirms in-card («اتضافت لطلبك ✓»).
- Mobile font changed to **Almarai** (400/700/800, self-hosted subset WOFF2 ~47KB each, SIL OFL, google/fonts ofl/almarai) for headings, text, buttons and menu at ≤960px; desktop keeps Changa/Rubik/Rakkas and never downloads Almarai (media-gated @font-face).
- Verified in Chromium at 360×740, 390×844, 430×932, 1440×900: zero JS errors, zero horizontal overflow, header relative, no nav/mobile-bar/progress in DOM, Almarai computed on mobile and Changa/Rubik on desktop, add-to-cart confirmation + count work. Screenshots `screenshots/v13-*`.

## v14 visit redesign + hero copy + menu photos + fixed cart/checkout (visit14)
- Owner: «اللاي اوت بايظ هنا» (visit section screenshots). Visit redesigned compact:
  smaller two-line title, address in two compact lines, 2×2 action grid at every
  width (call buttons label+number, map/Facebook beside them), horizontal
  illustrative map strip (pin, animated route, street + landmark labels,
  "رسم توضيحي" caption — not a geographic map). Mobile section height
  1162px → ~695-718px; desktop two balanced columns.
- Hero copy (owner-approved): «أهلاً بيك في نص مشوي» / «نصك الحلو مشوي» /
  «على الفحم… الطعم بيكلم ½ مشوي» / «من أول سيخ كفتة لآخر بوكس شلة، كل حاجة
  بتتعمل على النار وبتتقدم سخنة. شوف المنيو، اختار طلبك، وسيب الباقي علينا.»
- Menu photos: one photo per item (31) matching its main ingredient; 27 new
  Pexels photos (720px WebP q72, lazy) + 4 reused documented ones; see
  PROVENANCE.md v14 table incl. closest-honest matches (حواوشي/موتزاريلا/كبدة/طرب/ويسكي).
- Fixed cart/checkout bar always visible while scrolling (owner request; only
  the cart is fixed — header/nav remain static): item count + total +
  «إتمام الطلب», pulses on add. Item photo flies in an arc from the card into
  the cart bar (reduced-motion: pulse only).
- Checkout drawer: items/qty/edit/delete, total, visible note «حساب الأوردر
  غير شامل مصاريف التوصيل», name + mobile + detailed address + optional notes,
  optional «استخدم موقعي الحالي» (geolocation; success stores a Google Maps
  link, denial never blocks the order). «إتمام الطلب على واتساب» validates
  name/phone/address/items then opens wa.me with a formatted Arabic message
  incl. items, total, delivery note, customer data and location link if given.
- **WhatsApp number (trial):** the owner's own **01122766913**
  (`WHATSAPP_NUMBER = "201122766913"` in app.js), set 14 Dec 2026 because the
  restaurant numbers 01112030721 / 01042436767 have no WhatsApp. Replace with
  the restaurant's WhatsApp number when available.
- Verified in Chromium at 360×740, 390×844, 430×932, 1440×900: zero JS errors,
  zero horizontal overflow, all 31 item photos load with correct mapping,
  fly-to-cart, qty edit, validation, geolocation grant + denial, WhatsApp
  message content incl. location link. Screenshots `screenshots/v14-*`.

## v15 menu-photo loading fix + checkout drawer scroll + trial WhatsApp (menu15)
- Review of `v14-menu-sandwiches-390.png` showed many blank/black dish photos.
  Diagnosis in Chromium 390x844 with gradual real scrolling: all 31 item
  photos DO load and are visible (naturalWidth>0, opacity 1) — the blanks
  were native `loading="lazy"` images that had not started loading yet in a
  full-page capture / fast scroll. Two real bugs found alongside:
  (1) boxes-section cards 2-5 stayed `opacity:0` (reveal gating on a
  horizontal row), (2) checkout drawer did not scroll — footer overlapped
  and hid address/notes/location fields (missing `min-height:0` on the flex
  drawer body).
- Fixes: first 4 dish photos of each tab eager; IntersectionObserver flips
  remaining dish/box photos to eager 800px before they enter the viewport;
  warm ember gradient placeholder behind every dish/box photo (never a black
  void); box cards no longer reveal-gated; reveal IO threshold 0.05 +
  rootMargin; drawer head/foot `flex:0 0 auto`, body `min-height:0` +
  `overflow-y:auto` + overscroll containment, compact footer.
- WhatsApp trial number set (see v14 note above): submit builds
  `https://wa.me/201122766913?text=...` with items, total, delivery note,
  name/phone/address/notes and the optional Google Maps location link —
  verified end-to-end with granted geolocation; fast-jump to menu bottom
  loads 11/11 sandwich photos.
- Verified at 390x844: all 5 tabs (31 photos) loaded + visible after scroll,
  boxes section opacity 1, drawer scrolls (726px content / 445px viewport)
  with every field reachable, zero page errors. Screenshots `screenshots/v15-*`.

## v16 visit polish + landmark removal (visit16)
- Owner asked to improve the visit section further and remove the old
  neighbouring landmark entirely. Address is now «مركز الفشن — شارع البحر
  الأعظم، أمام مطعم كبدة ومخ وكافيه بودا» in the section, meta/OG/JSON-LD
  and footer; its map marker is gone (verified zero mentions site-wide).
- Richer card: ember top rule, ghost ½, lead line, address pill with pin
  icon, icon call/directions/Facebook actions (2×2, ≥56px), and a cleaner
  framed illustrative map — pulsing ½ pin with rings, animated dotted route,
  street sign, single opposite landmark (كبدة ومخ وكافيه بودا), الفشن chip.
- Verified visually at 360x740 / 390x844 / 430x932 / 1440x900: zero JS
  errors, zero horizontal overflow, all four links correct, fixed cart bar
  does not cover the section when scrolled. Screenshots `screenshots/v16-*`.

## v17 cart bar hidden until first item (cart17)
- Owner: «خلي الجزئية بتاعت السلة متظهرش غير لما يضيف حاجة ف السلة».
  The fixed cart/checkout bar is now fully hidden (translated below the
  viewport, visibility hidden, aria-hidden) while the cart is empty — no
  «سلتك فاضية» bar and no disabled checkout button on load.
- First add slides it up smoothly; fly-to-cart aims at the bar's final
  resting spot so the photo never flies to a hidden target. Emptying the
  cart slides it back down and closes the checkout drawer if it was open.
  Footer bottom padding only grows while the bar is visible.
- Verified in Chromium at 360x740 / 390x844 / 430x932 / 1440x900: hidden
  before, fly photo present during first add, visible after (60 then
  110 EGP), hidden again after emptying, drawer auto-closed, zero JS
  errors, zero horizontal overflow. Screenshots `screenshots/v17-*`.
