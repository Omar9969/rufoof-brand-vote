# دليل نشر تطبيق استشارة هوية «رفوف | Rufoof»

يحتوي هذا المجلد على:
- **`index.html`** — صفحة التصويت والمعاينة الحيّة التي ترسلها للفريق (يطلب الاسم في البداية).
- **`results.html`** — لوحة النتائج الخاصة بك (تحليل الأصوات + معاينة حيّة للهوية الفائزة + تصدير/استيراد CSV).
- **`data.js`** — بيانات الألوان والخطوط والشعارات والشعارات اللفظية المشتركة.
- **`netlify/functions/votes.mjs`** — دالة Netlify Blobs لحفظ الأصوات تلقائياً بين جميع الأجهزة بدون قاعدة بيانات خارجية.
- **`server.py`** — سيرفر بايثون محلي/خاص لا يحتاج أي مكتبات إضافية.

---

## النشر المباشر على GitHub Pages (مفعّل الآن)

- رابط التصويت للفريق: `https://omar9969.github.io/rufoof-brand-vote/`
- رابط لوحة النتائج لك: `https://omar9969.github.io/rufoof-brand-vote/results.html`

يعمل التطبيق تلقائياً بثلاث طبقات حفظ (3-tier backend):
1. **الأولوية 1:** `/api/votes` (عند التشغيل المحلي عبر `server.py` أو على Netlify Functions مع Netlify Blobs).
2. **الأولوية 2:** مخزن JSON سحابي مباشر (`https://api.restful-api.dev/objects/ff808181a2289a8e01a294f4f6935537`) يُستخدم تلقائياً على الاستضافات الثابتة مثل GitHub Pages، مع تحديث صوت المشارك تلقائياً عند إعادة الإرسال بنفس الاسم ودعم الحذف والمسح الكامل من `results.html`.
3. **الأولوية 3:** نموذج **Netlify Forms** (`rufoof-vote`) كخيار احتياطي فقط إذا تعذر الاتصال بالأولوية 1 و2.

> تنبيه: `api.restful-api.dev` خدمة تجريبية مجانية عامة بدون ضمان بقاء طويل الأمد (SLA) — مناسبة تماماً لتصويت سريع لـ 5 أشخاص خلال أيام، ويُفضَّل تصدير نسخة احتياطية CSV من لوحة النتائج بعد اكتمال التصويت أو استخدام Netlify Blobs للاستخدام الدائم.

---

## الطريقة 1 (مُوصى بها للاستخدام الدائم): GitHub → Netlify — لوحة نتائج حيّة تلقائياً

1. أنشئ مستودعاً جديداً (Repository) على GitHub (يمكن أن يكون Private)، وارفع إليه كامل محتويات مجلد `rufoof-brand-identity`.
2. سجّل الدخول إلى [Netlify](https://app.netlify.com) ← **Add new site** ← **Import an existing project** ← اختر المستودع.
3. سيقرأ Netlify ملف `netlify.toml` و`package.json` تلقائياً ويثبّت `@netlify/blobs` ويشغّل `/api/votes`.
4. شارك الرابط الأساسي مع الفريق:
   - رابط التصويت: `https://YOUR-SITE.netlify.app/`
   - رابط لوحة النتائج لك: `https://YOUR-SITE.netlify.app/results.html`

> ملاحظة: إذا أعاد أحد الزملاء الإرسال بنفس الاسم يتم **تحديث صوته** تلقائياً بدلاً من تكراره.

---

## الطريقة 2 (الأسرع — 10 ثوانٍ بدون GitHub): Netlify Drop

1. افتح [app.netlify.com/drop](https://app.netlify.com/drop).
2. اسحب مجلد `rufoof-brand-identity` وأفلته داخل الصفحة لتحصل فوراً على رابط عام مؤقت.
3. لأن Netlify Drop يستضيف ملفات ثابتة فقط، سيحوّل التطبيق إرسال الأصوات تلقائياً إلى **Netlify Forms** (النموذج `rufoof-vote`).
4. لمتابعة النتائج: افتح **Forms ← rufoof-vote ← Export CSV** في Netlify، ثم افتح صفحة `https://YOUR-SITE.netlify.app/results.html` واضغط **«استيراد CSV (Netlify Forms)»** لترى لوحة النتائج الكاملة ومعاينة الهوية الفائزة فوراً!

---

## الطريقة 3: التشغيل المحلي أو على سيرفر خاص

```bash
cd rufoof-brand-identity
python3 server.py
```

- رابط التصويت: `http://localhost:8765/`
- رابط لوحة النتائج: `http://localhost:8765/results.html`
- تُحفظ الأصوات محلياً في ملف `votes.json` (يمكن تغيير المنفذ عبر `PORT=9000 python3 server.py`).
