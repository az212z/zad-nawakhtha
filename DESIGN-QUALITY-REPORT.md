# DESIGN-QUALITY-REPORT — مطعم زاد النواخذة

**Design read:** ultra-premium seafood / fine-dining landing for Saudi Gulf-coast diners and families, with a *gulf-pearl maritime-heritage* visual language, leaning toward vanilla HTML/CSS/JS + El Messiri/Reem Kufi display + Tajawal body + restrained-but-alive bespoke motion. Dials: VARIANCE 7 · MOTION 7 · DENSITY 4.

---

## 1) المهارات المُستدعاة وكيف طُبّقت

| المهارة | كيف استُخدمت فعليًّا |
|---|---|
| `ui-ux-pro-max` (+ `search.py --design-system`) | شغّلت بحث «seafood restaurant gulf heritage coastal elegant». أخذت منه نمط Hero-Centric + Conversion، إيقاع المسافات الكبيرة (48px+)، وقائمة ما قبل التسليم (لا إيموجي، contrast 4.5:1، focus، reduced-motion، breakpoints). **عدّلت اللوحة**: البحث اقترح أحمر شهيّة عام؛ استبدلته بلوحة «gulf pearl» (تيل/نيفي عميق + كريمي لؤلؤي + ذهبي + كورال) لأنها أنسب لهوية بحرية تراثية راقية وأكثر تميّزًا. |
| `design-taste-frontend` | طبّقت Anti-Default: لا بنفسجي AI، لا ٣ كروت متطابقة، قفل لون واحد (ذهبي accent + كورال للحالات)، قفل نصف قطر واحد، hero ≤ سطرين عنوان + sub قصير + CTAين، تدقيق نسخ، صور حقيقية لا fake-screenshots، أيقونات SVG فقط، em-dash = صفر. |
| `emil-design-eng` | منحنيات easing مخصّصة `cubic-bezier(.16,1,.3,1)`/`(.32,.72,0,1)`؛ مدد ميكرو 150–300ms؛ ضغط الأزرار `scale(.975)`؛ لا scale(0) (نبدأ من .94)؛ sheen للزر؛ exit أسرع من enter؛ كل الحركة قابلة للإلغاء عبر reduced-motion. |
| `high-end-visual-design` | Double-bezel للكروت (ظلال طبقية ناعمة لا سوداء حادة)، Button-in-Button (أيقونة داخل دائرة)، macro-whitespace (`py` كبيرة)، eyebrow pills، قائمة جوال ملء الشاشة بكشف متدرّج، نظام z-index منضبط، blur على الثابت فقط. |

`ui-ux-pro-max` skill نفسها استُدعيت عبر Skill tool (إلزامي) + سكربت الـdesign-system.

---

## 2) مخرجات design-system (المعتمدة بعد التكييف)
- **Pattern:** Hero-Centric + Conversion (Hero → Trust → الأطباق → القصة → المعرض → الحجز → الموقع → CTA → Footer).
- **Palette (gulf pearl):** `--ink #0a2230` · `--navy #0c3b44` · `--teal #12545f` · `--pearl #f6f0e6` · `--gold #b8893b` (AA على الكريمي) / `--gold-bright #cda349` (على الداكن) · `--coral #d9603f`.
- **Typography:** Display **El Messiri** + Kufi **Reem Kufi** للعناوين/الـlabels، Body **Tajawal**. سلّم: 0.78 → 1 → 1.28 → clamp عناوين حتى 5.4rem.
- **Effects:** ظلال tinted ناعمة، نصف قطر 12/18/26/34، gaps كبيرة، حركة 150–800ms transform/opacity/filter فقط.

## 3) قرارات UI/UX الأساسية
- Hero بصورة بحرية معتمة + لوحة داكنة تضمن تباين العنوان الأبيض، CTAان واضحان فوق الطية.
- Trust bar حقيقي «تقييم ٤٫٦ على خرائط قوقل» + count-up.
- كروت أطباق بصور حقيقية، **بدون أسعار** («حسب القائمة») — التزام بالقاعدة.
- نموذج حجز → واتساب + localStorage + toast، موسوم بوضوح كـ«تجريبي للعرض».
- FABs ثابتة: واتساب 966557808883 + اتصال 0557808883 + خرائط.

## 4) سبب الألوان/الخطوط
- التيل/النيفي العميق = عمق البحر والهيبة؛ الكريمي اللؤلؤي = اللؤلؤ وإرث الغوص؛ الذهبي = الفخامة؛ الكورال = لمسة بحرية حية للحالات/الأخطاء. El Messiri/Reem Kufi تمنح حرفًا عربيًّا فخمًا تراثيًّا، وTajawal جسم نظيف عالي القراءة.

## 5) ⭐ الموشن التوقيعي + طبقة الحياة المحيطة (الموثّقة)
**التوقيعي (بحري):**
- أمواج SVG ثلاث طبقات تتموّج بحلقة `translateX` سلسة (سرعات/اتجاهات مختلفة).
- فقاعات صاعدة مولّدة بـJS (عدد أقل على اللمس) ترتفع وتتلاشى.
- **لؤلؤة** تدور ببطء (`spin 26s`) وتطفو (`floaty`) مع لمعة.
- لمعة **caustic** ضوء تحت الماء تعبر الهيرو (`soft-light`).

**الحياة المحيطة (تمنع السكون):**
- **بارالاكس** على طبقات الهيرو (مؤشر + جذر المحتوى) بحد ≤10–12px، **معطّل على اللمس وعلى reduced-motion**.
- توهّج أكوا **«يتنفّس»** (`breathe`) في الهيرو والـCTA النهائي.
- جزيئات فقاعات بطيئة جدًّا في الخلفية.

**كوريغرافيا السكول:** ظهور أقسام اتجاهي متدرّج (`cubic-bezier(.16,1,.3,1)`, stagger عبر `data-delay`)، ومونوغرام SVG (لؤلؤة/مرساة) **يُرسم** عند التحميل (`stroke-dashoffset`) في الـpreloader والهيدر.

**ميكرو-تفاعلات:** أزرار **مغناطيسية** + sheen + ضغط `scale(.975)`؛ كروت ترفع وتعمل parallax للصورة عند الهوفر؛ خطوط سفلية متحركة للروابط؛ **count-up** على التقييم ٤٫٦ وعدد المراجعات.

**الأداء/الحدود:** transform/opacity/filter فقط؛ ≤2–3 مجموعات متحركة لكل شاشة؛ blur على الثابت فقط؛ **كل ما سبق يُلغى أو يستقرّ على الحالة النهائية تحت `prefers-reduced-motion`** (بلوك صريح في CSS يخفي الأمواج/الفقاعات/التوهّج ويثبّت reveals والمونوغرام).

## 6) تطبيق Hooked UX
- Trigger: CTA «احجز طاولة» متكرر في الهيدر/الهيرو/CTA النهائي بنفس النية (label واحد).
- Action: نموذج قصير (اسم/جوال مطلوبان فقط) → واتساب بنقرة.
- Reward: toast فوري + رسالة عربية جاهزة. Investment: حفظ محلي للحجز.

## 7) تطبيق iOS HIG / اللمس
- أهداف لمس ≥44px (أزرار، FABs 54px، burger 46px)، تباعد كافٍ.
- `100dvh` لا `100vh`؛ قائمة جوال ملء الشاشة (100vw/100dvh) خلفية صلبة + X واضح + قفل تمرير + إدارة تركيز + Escape.
- ردّ ضغط <150ms، أنواع إدخال دلالية (`tel`)، autocomplete.

## 8) تطبيق Accessibility
- تباين: نص جسم على pearl ≈11:1؛ soft ≈6.2:1؛ ذهبي gold على pearl ≥4.5:1؛ نص أبيض على الهيرو الداكن عالي التباين. كورال للأخطاء + نص (لا لون فقط).
- HTML سيمانتيك (header/nav/main/section/footer)، تدرّج h1→h3 بلا قفز، كل صورة `alt` عربي + width/height + lazy لغير الهيرو.
- `:focus-visible` 3px كورال على الكل؛ `aria-label` لكل زر أيقونة؛ `aria-live` للـtoast؛ `aria-modal` للقائمة واللايتبوكس؛ روابط hreflang RTL صحيحة.

## 9) Impeccable / Taste (اختبار القبول)
- فاخر؟ نعم — لوحة لؤلؤية بحرية، ظلال ناعمة، مسافات تتنفّس، موشن هادئ سينمائي.
- سعودي مناسب للنشاط؟ نعم — نسخة عامية محايدة جندريًّا (احجز/اطلب/تواصل)، اسم وقصّة النواخذة.
- يقنع خلال ٣ ثوانٍ؟ نعم — عنوان + تقييم + CTA فوق الطية.
- لا يشبه قالبًا مجانيًّا؟ نعم — هوية بصرية ومونوغرام وموشن بحري مخصّص.

**em-dash check:** صفر em/en-dash كفاصل في كل النصوص الظاهرة.
**neutral-copy check:** لا «احجزي/اطلبي/لكِ» — فقط صيغ محايدة.
**no-invented-prices:** كل الأطباق «حسب القائمة».
