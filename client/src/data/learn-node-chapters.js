// فهرس قسم Node.js الكامل: 9 أبواب، 36 درس.
// الشروح في learn-node-1.js لحد learn-node-6.js.

export const nodeChapters = [
 {
  title: 'البداية مع Node.js',
  lessons: [
   { id: 'node-1', state: 'open', title: 'إيه هو Node.js وليه بنستخدمه', desc: 'تشغيل JavaScript خارج المتصفح، وترتيب التنفيذ من أول ملف.' },
   { id: 'node-2', state: 'open', title: 'تشغيل ملف ووسائط سطر الأوامر', desc: 'process.argv، وكود الخروج، والفرق بين stdout وstderr.' },
   { id: 'node-3', state: 'open', title: 'الوحدات: ESM وCommonJS', desc: 'تقسيم الكود لملفات، والفرق بين النظامين.' },
   { id: 'node-4', state: 'open', title: 'npm وpackage.json', desc: 'أوامر المشروع، والتبعيات، والـ lockfile.' },
  ],
 },
 {
  title: 'أساسيات Node',
  lessons: [
   { id: 'node-5', state: 'open', title: 'path وos', desc: 'بناء مسارات آمنة، ومعلومات النظام.' },
   { id: 'node-6', state: 'open', title: 'fs: قراءة وكتابة', desc: 'قراءة وكتابة الملفات، والترميز، وأكواد الأخطاء.' },
   { id: 'node-7', state: 'open', title: 'fs: مجلدات ومسارات متعددة', desc: 'إنشاء وقراءة وحذف المجلدات، وتمييز الملف من المجلد.' },
   { id: 'node-8', state: 'open', title: 'process وenv', desc: 'الإعدادات من البيئة، والتحقق منها قبل التشغيل.' },
  ],
 },
 {
  title: 'غير المتزامن في Node',
  lessons: [
   { id: 'node-9', state: 'open', title: 'callbacks وPromises', desc: 'من error-first callbacks لحد await، والتحويل بـ promisify.' },
   { id: 'node-10', state: 'open', title: 'async/await والتوازي', desc: 'المتسلسل مقابل المتوازي، وPromise.all وallSettled.' },
   { id: 'node-11', state: 'open', title: 'streams: قراءة ملف كبير', desc: 'معالجة على دفعات وذاكرة ثابتة، مع قياس حقيقي.' },
   { id: 'node-12', state: 'open', title: 'event loop وترتيب التنفيذ', desc: 'ترتيب الكود المؤجل، وإزاي الحساب الثقيل بيوقف السيرفر.' },
  ],
 },
 {
  title: 'الشبكة',
  lessons: [
   { id: 'node-13', state: 'open', title: 'أول سيرفر http', desc: 'createServer وlisten ورد بترميز صح.' },
   { id: 'node-14', state: 'open', title: 'قراءة الجسم بأمان', desc: 'جمع البايتات، وحد الحجم، وليه raw += chunk بيكسر العربي.' },
   { id: 'node-15', state: 'open', title: 'التوجيه والمسارات', desc: 'جدول مسارات، و404، وقراءة الـ query.' },
   { id: 'node-16', state: 'open', title: 'الردود وحالات HTTP', desc: '200 و201 و204 و405، والترويسات، وHEAD.' },
  ],
 },
 {
  title: 'الحزم والأدوات',
  lessons: [
   { id: 'node-17', state: 'open', title: 'npm بالتفصيل: تثبيت وإصدارات', desc: 'dependencies وdevDependencies، ومعنى ^، وnpm ci.' },
   { id: 'node-18', state: 'open', title: 'سكربتات npm وenv', desc: 'أوامر المشروع، وتحميل .env بـ --env-file.' },
   { id: 'node-19', state: 'open', title: 'قراءة الأخطاء وتصحيحها', desc: 'ENOENT وEADDRINUSE وERR_MODULE_NOT_FOUND، وإزاي تقرا الـ stack.' },
   { id: 'node-20', state: 'open', title: 'debugger و--inspect', desc: 'console.table، وقياس الزمن، والتصحيح بنقاط توقف.' },
  ],
 },
 {
  title: 'قواعد البيانات من Node',
  lessons: [
   { id: 'node-21', state: 'open', title: 'تخزين في ملف JSON', desc: 'load وsave، والكتابة الذرية بـ tmp وrename.' },
   { id: 'node-22', state: 'open', title: 'مستودع بيانات صغير', desc: 'دوال CRUD فوق التخزين، ومعرّفات آمنة.' },
   { id: 'node-23', state: 'open', title: 'التحقق من المدخلات', desc: 'دالة تحقق بترجع كل الأخطاء مرة واحدة.' },
   { id: 'node-24', state: 'open', title: 'التزامن والكتابة المتضاربة', desc: 'التحديثات الضايعة، وطابور بسيط يحميها.' },
  ],
 },
 {
  title: 'الأمان',
  lessons: [
   { id: 'node-25', state: 'open', title: 'المسارات والأسرار', desc: 'منع الخروج بره المجلد، والأسرار في البيئة.' },
   { id: 'node-26', state: 'open', title: 'التحقق على السيرفر', desc: 'من الطلب للرد: 400 و422 و201 بشكل موحد.' },
   { id: 'node-27', state: 'open', title: 'الأخطاء وعدم كشف التفاصيل', desc: 'التفاصيل في السجل، ورسالة عامة للعميل.' },
   { id: 'node-28', state: 'open', title: 'حدود الطلبات', desc: 'حد للحجم، وحد للطلبات لكل IP، و413 و429.' },
  ],
 },
 {
  title: 'الجودة',
  lessons: [
   { id: 'node-29', state: 'open', title: 'تنظيم الكود', desc: 'فصل الخدمة عن المسار عشان الكود يتختبر.' },
   { id: 'node-30', state: 'open', title: 'الاختبارات بـ node:test', desc: 'اختبارات للسلوك الناجح والفاشل بأمر واحد.' },
   { id: 'node-31', state: 'open', title: 'الأداء: قياس ثم تحسين', desc: 'قياس التأخير، وتقسيم الشغل، والكاش.' },
   { id: 'node-32', state: 'open', title: 'السجلات والتشغيل', desc: 'سجل منظم، ومعرّف طلب، وإيقاف نظيف.' },
  ],
 },
 {
  title: 'المشاريع',
  lessons: [
   { id: 'node-33', state: 'open', title: 'مشروع 1: أداة تنظيم ملفات', desc: 'نقل آمن بوضع تجريبي وتقرير بالأعداد.' },
   { id: 'node-34', state: 'open', title: 'مشروع 2: API صغير بـ http', desc: 'CRUD كامل فوق ملف JSON بحالات صح.' },
   { id: 'node-35', state: 'open', title: 'مشروع 3: نسخ احتياطي ودوران', desc: 'نسخة بتاريخ، وتقرير بالحجم، واحتفاظ بآخر N.' },
   { id: 'node-36', state: 'open', title: 'مشروع 4: خدمة مصغرة باختبارات', desc: 'طبقات وسيرفر واختبارات تشتغل بأمر واحد.' },
  ],
 },
];
