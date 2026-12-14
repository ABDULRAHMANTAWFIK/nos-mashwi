# موقع نص مشوي — 1/2 مشوي

موقع static عربي RTL لمطعم «نص مشوي» (نصك الحلو مشوي) في مركز الفشن،
شارع البحر الأعظم بجوار شركة الغاز القديمة، أمام مطعم كبدة ومخ وكافيه بودا.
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
