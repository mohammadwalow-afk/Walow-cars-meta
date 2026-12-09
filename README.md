# Walow Pro Ultra — فحص أعطال المركبات
Built with **Walow AI Code** · © Mohammad Walow (محمد ولو)

## الرفع على GitHub Pages (من الجوال)
1. أنشئ مستودعاً جديداً (Public) باسم مثل `walow-pro-ultra`.
2. ارفع كل محتويات هذا المجلد كما هي: `index.html` و`manifest.json` و`sw.js` و`icon-192.png` و`icon-512.png` ومجلد `images`.
3. من Settings ثم Pages: Source = Deploy from a branch، Branch = `main`، Folder = `/ (root)`، ثم Save.
4. بعد دقيقة يصبح الرابط: `https://اسم-حسابك.github.io/walow-pro-ultra/`
5. افتحه في Chrome ثم القائمة ثم "إضافة إلى الشاشة الرئيسية".

## الصور (داخل images/)
sedan · truck · telemetry · battery · cooling · oil · sensors · engine · ignition · brakes · fuel · fuelpump (كلها .jpg).
أي صورة ناقصة يعوّضها رسم SVG تلقائياً. لاستبدال صورة، ارفع ملفاً بنفس الاسم.

## الاتصال الحقيقي بالسيارة
- يحتاج قارئ ELM327 يعمل بـ **Bluetooth Low Energy (BLE)** مع Chrome على أندرويد. لا يعمل على آيفون.
- قارئات "بلوتوث كلاسيك" الرخيصة لن تظهر. اشترِ قارئاً مكتوباً عليه BLE / 4.0.
- بعد الاتصال يقرأ التطبيق: VIN (لتحديد نوع المركبة)، RPM، الحرارة، الفولتية، والأكواد المخزنة.
- تحديد النوع من VIN يستخدم واجهة NHTSA المجانية (يحتاج إنترنت).
- الشاحنات الثقيلة بنظام J1939 قد لا تتجاوب مع قارئ ELM327 العادي.

## التحديثات
بعد تعديل أي ملف، غيّر رقم `CACHE` في `sw.js` (مثلاً v2) ليصل التحديث للمستخدمين.
