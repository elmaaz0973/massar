// فهرس قسم Express الكامل: 9 أبواب، 36 درس.
// الشروح في learn-express-1.js لحد learn-express-3.js.

export const expressChapters = [
 {
  title: 'البداية مع Express',
  lessons: [
   { id: 'express-1', state: 'open', title: 'إيه هو Express وليه بنستخدمه', desc: 'إطار صغير فوق Node بيخلي بناء السيرفر والـ API أسهل بكتير.' },
   { id: 'express-2', state: 'open', title: 'إنشاء أول سيرفر Express', desc: 'تثبيت express، تشغيل السيرفر، وأول رد على المنفذ.' },
   { id: 'express-3', state: 'open', title: 'أول route ورد JSON', desc: 'app.get، req، res، والفرق بين send، json.' },
   { id: 'express-4', state: 'open', title: 'هيكل مشروع Express', desc: 'app.js، server.js، والفصل بين إعداد التطبيق وتشغيله.' },
  ],
 },
 {
  title: 'التوجيه (Routing)',
  lessons: [
   { id: 'express-5', state: 'open', title: 'مسارات GET، POST', desc: 'الأفعال الأساسية، وقراءة الجسم من الطلب.' },
   { id: 'express-6', state: 'open', title: 'معاملات المسار والاستعلام', desc: 'req.params، req.query، والفرق بينهم في التصميم.' },
   { id: 'express-7', state: 'open', title: 'express.Router وملفات المسارات', desc: 'تقسيم المسارات على ملفات بدل ملف واحد طويل.' },
   { id: 'express-8', state: 'open', title: '404 وترتيب المسارات', desc: 'ليه ترتيب المسارات بيفرق، ومعالج 404 في الآخر.' },
  ],
 },
 {
  title: 'الـ Middleware',
  lessons: [
   { id: 'express-9', state: 'open', title: 'فكرة الـ Middleware', desc: 'رحلة الطلب من أول middleware لحد الرد، ودور next.' },
   { id: 'express-10', state: 'open', title: 'Middleware مخصص', desc: 'logger بسيط، وقت الطلب، وإضافة بيانات على req.' },
   { id: 'express-11', state: 'open', title: 'express.json وتحليل الجسم', desc: 'تحليل JSON، حد الحجم، وأخطاء الجسم غير الصالح.' },
   { id: 'express-12', state: 'open', title: 'معالج الأخطاء المركزي', desc: 'أربع معاملات، أخطاء async، وصيغة رد موحدة.' },
  ],
 },
 {
  title: 'بناء REST API',
  lessons: [
   { id: 'express-13', state: 'open', title: 'تصميم REST وأفعال HTTP', desc: 'الموارد، الأفعال، والمسارات اللي بتوصف البيانات.' },
   { id: 'express-14', state: 'open', title: 'controllers، services', desc: 'فصل منطق العمل عن الـ route عشان الكود يتختبر.' },
   { id: 'express-15', state: 'open', title: 'حالات HTTP والاستجابات', desc: '200، 201، 400، 401، 404، 409، 500 ومتى تستخدم كل واحدة.' },
   { id: 'express-16', state: 'open', title: 'تنظيم مجلدات الـ API', desc: 'routes، controllers، services، models وإعدادات.' },
  ],
 },
 {
  title: 'الإعدادات والأدوات',
  lessons: [
   { id: 'express-17', state: 'open', title: 'dotenv والإعدادات', desc: 'متغيرات البيئة، ملف .env، ونسخة .env.example للفريق.' },
   { id: 'express-18', state: 'open', title: 'CORS', desc: 'ليه بيحصل خطأ CORS، وإزاي تسمح لأصل محدد بأمان.' },
   { id: 'express-19', state: 'open', title: 'تجربة الـ API: curl، Postman', desc: 'تجربة كل endpoint وقراءة الردود بسرعة.' },
   { id: 'express-20', state: 'open', title: 'nodemon وسكربتات npm', desc: 'إعادة تشغيل تلقائي، وسكربتات واضحة للمشروع.' },
  ],
 },
 {
  title: 'التحقق والبيانات',
  lessons: [
   { id: 'express-21', state: 'open', title: 'التحقق بـ zod', desc: 'مخططات واضحة للبيانات الداخلة ورسائل خطأ مفهومة.' },
   { id: 'express-22', state: 'open', title: 'صيغة أخطاء موحدة', desc: 'شكل واحد للرد عند الخطأ، وكود خطأ يقدر الفرونت يفهمه.' },
   { id: 'express-23', state: 'open', title: 'الترقيم والفلترة والترتيب', desc: 'page، limit، sort مع حد أقصى يحمي السيرفر.' },
   { id: 'express-24', state: 'open', title: 'رفع الملفات بـ multer', desc: 'التخزين، حد الحجم، والتحقق من نوع الملف.' },
  ],
 },
 {
  title: 'المصادقة',
  lessons: [
   { id: 'express-25', state: 'open', title: 'bcrypt: تجزئة كلمات المرور', desc: 'تخزين آمن لكلمة المرور ومقارنتها بدون كشفها.' },
   { id: 'express-26', state: 'open', title: 'تسجيل ودخول', desc: 'register، login، وتكرار البريد، والرد المناسب لكل حالة.' },
   { id: 'express-27', state: 'open', title: 'JWT: التوكن والتحقق', desc: 'توقيع التوكن، صلاحيته، وحماية المسارات بيه.' },
   { id: 'express-28', state: 'open', title: 'الأدوار والصلاحيات', desc: 'admin، user، ومتى ترجع 401 ومتى ترجع 403.' },
  ],
 },
 {
  title: 'الجودة والأمان',
  lessons: [
   { id: 'express-29', state: 'open', title: 'helmet، rate limit', desc: 'رؤوس أمان وحد للطلبات ضد الإغراق.' },
   { id: 'express-30', state: 'open', title: 'الاختبارات بـ supertest', desc: 'اختبار endpoints من غير تشغيل سيرفر يدوي.' },
   { id: 'express-31', state: 'open', title: 'سجلات الطلبات', desc: 'morgan ومعرّف طلب لتتبع المشكلة في السيرفر.' },
   { id: 'express-32', state: 'open', title: 'الأداء: الكاش والضغط', desc: 'compression وكاش وقياس زمن الرد.' },
  ],
 },
 {
  title: 'المشاريع',
  lessons: [
   { id: 'express-33', state: 'open', title: 'مشروع 1: API مقالات (CRUD)', desc: 'قايمة وإضافة وتعديل وحذف بمسارات REST كاملة.' },
   { id: 'express-34', state: 'open', title: 'مشروع 2: تسجيل دخول كامل', desc: 'register، login و/me محمي بتوكن.' },
   { id: 'express-35', state: 'open', title: 'مشروع 3: API باختبارات', desc: 'تغطية الحالات الناجحة والفاشلة بـ supertest.' },
   { id: 'express-36', state: 'open', title: 'مشروع 4: التجهيز للتشغيل', desc: 'إعدادات البيئة، health check، وإيقاف نظيف.' },
  ],
 },
];
