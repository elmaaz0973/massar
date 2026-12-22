// فهرس قسم JavaScript الكامل: 12 باب، 48 درس.
// الشروح في learn-js-1.js لحد learn-js-4.js.

export const jsChapters = [
 {
  title: 'البداية والتشغيل',
  lessons: [
   { id: 'js-1', state: 'open', title: 'إيه هي JavaScript وإزاي بتشتغل في المتصفح', desc: 'لغة البرمجة الوحيدة اللي المتصفح بيفهمها، وإيه اللي بتعمله الصفحة بيها.' },
   { id: 'js-2', state: 'open', title: 'تشغيل الكود: console وربط ملف', desc: 'أول سطر تكتبه، وإزاي تشوف نتيجته، وإزاي تربط ملف خارجي.' },
   { id: 'js-3', state: 'open', title: 'المتغيرات: let، const', desc: 'تخزين القيم، والفرق بين let، const، وإمتى تستخدم كل واحد.' },
   { id: 'js-4', state: 'open', title: 'الأنواع الأساسية والتحويل بينها', desc: 'النص والرقم والمنطقي، null، undefined، وتحويل النوع.' },
  ],
 },
 {
  title: 'العمليات والشروط',
  lessons: [
   { id: 'js-5', state: 'open', title: 'العوامل الحسابية والمقارنة', desc: 'الجمع والطرح والقسمة وباقي القسمة، والمقارنة بين القيم.' },
   { id: 'js-6', state: 'open', title: '== و=== والقيم الفارغة', desc: 'ليه دايمًا تستخدم ===، وإيه الفرق بين null، undefined.' },
   { id: 'js-7', state: 'open', title: 'الشروط: if/else، switch', desc: 'تفريعات الكود، وإمتى switch أنضف من سلسلة if.' },
   { id: 'js-8', state: 'open', title: 'العامل الثلاثي والمنطقي', desc: 'شرط في سطر، و&& و|| و?? وطريقة استخدامهم في القيم الافتراضية.' },
  ],
 },
 {
  title: 'الحلقات والدوال',
  lessons: [
   { id: 'js-9', state: 'open', title: 'الحلقات: for، while', desc: 'تكرار الكود بعدد مرات أو لحد شرط، break، continue.' },
   { id: 'js-10', state: 'open', title: 'الدوال: تعريف واستدعاء، return', desc: 'تجميع الكود في دالة قابلة لإعادة الاستخدام، والباراميترات.' },
   { id: 'js-11', state: 'open', title: 'النطاق (scope) والرفع (hoisting)', desc: 'فين المتغير موجود، وليه let، const أنضف من var.' },
   { id: 'js-12', state: 'open', title: 'الدوال السهمية والـ this', desc: 'الصيغة المختصرة، والفرق في التعامل مع this.' },
  ],
 },
 {
  title: 'المصفوفات والكائنات',
  lessons: [
   { id: 'js-13', state: 'open', title: 'المصفوفات: إضافة وحذف وطول', desc: 'push، pop، shift، unshift، length، والوصول بالاندكس.' },
   { id: 'js-14', state: 'open', title: 'التمرير على المصفوفات', desc: 'for، for...of، forEach، وإزاي تختار الطريقة.' },
   { id: 'js-15', state: 'open', title: 'الكائنات: خصائص وميثودز', desc: 'تجميع بيانات ليها أسماء، والوصول والنسخ.' },
   { id: 'js-16', state: 'open', title: 'Destructuring، Spread', desc: 'تفكيك القيم، ونسخ ودمج المصفوفات والكائنات بأمان.' },
  ],
 },
 {
  title: 'دوال المصفوفات والنصوص',
  lessons: [
   { id: 'js-17', state: 'open', title: 'map، filter', desc: 'تحويل كل عنصر، وفلترة العناصر بشرط.' },
   { id: 'js-18', state: 'open', title: 'reduce، find', desc: 'تجميع مصفوفة في قيمة واحدة، والبحث عن أول عنصر.' },
   { id: 'js-19', state: 'open', title: 'sort، some، every', desc: 'الترتيب الصحيح، والتحقق من شرط على بعض العناصر أو كلها.' },
   { id: 'js-20', state: 'open', title: 'النصوص ودوالها', desc: 'slice، replace، includes، trim، split، template literals.' },
  ],
 },
 {
  title: 'الـ DOM',
  lessons: [
   { id: 'js-21', state: 'open', title: 'إيه هو DOM واختيار العناصر', desc: 'شجرة الصفحة، querySelector، getElementById.' },
   { id: 'js-22', state: 'open', title: 'تعديل النص والكلاس والخصائص', desc: 'textContent، classList، setAttribute، وأمان innerHTML.' },
   { id: 'js-23', state: 'open', title: 'إنشاء العناصر وإضافتها وحذفها', desc: 'createElement، append، remove، وبناء قايمة من مصفوفة.' },
   { id: 'js-24', state: 'open', title: 'قراءة القيم من الفورم', desc: 'value، checked والقراءة عند الإرسال.' },
  ],
 },
 {
  title: 'الأحداث',
  lessons: [
   { id: 'js-25', state: 'open', title: 'addEventListener وأنواع الأحداث', desc: 'الاستماع لحدث، وإزاي تربط أكتر من دالة.' },
   { id: 'js-26', state: 'open', title: 'كائن الحدث والفقاعة والتفويض', desc: 'target، currentTarget، وتفويض الأحداث لعناصر كتير.' },
   { id: 'js-27', state: 'open', title: 'أحداث الفورم والإرسال', desc: 'submit، preventDefault وقراءة الحقول والتحقق.' },
   { id: 'js-28', state: 'open', title: 'الكيبورد والماوس والسكرول', desc: 'keydown، mouseenter، scroll، throttle بسيط.' },
  ],
 },
 {
  title: 'التخزين والحالة',
  lessons: [
   { id: 'js-29', state: 'open', title: 'localStorage، sessionStorage', desc: 'حفظ البيانات في المتصفح واسترجاعها بعد الريفريش.' },
   { id: 'js-30', state: 'open', title: 'JSON: تحويل البيانات', desc: 'JSON.stringify، parse، وتخزين الكائنات.' },
   { id: 'js-31', state: 'open', title: 'تنظيم حالة الواجهة', desc: 'حالة واحدة للمكوّن، وإعادة الرسم من البيانات.' },
   { id: 'js-32', state: 'open', title: 'التواريخ والأرقام', desc: 'Date، toFixed، Intl للعرض العربي.' },
  ],
 },
 {
  title: 'الأخطاء والوحدات',
  lessons: [
   { id: 'js-33', state: 'open', title: 'try/catch والأخطاء الشائعة', desc: 'التعامل مع الأخطاء، وأشهر عشرة أخطاء بتوقف الكود.' },
   { id: 'js-34', state: 'open', title: 'تقسيم الكود لدوال وملفات', desc: 'دالة واحدة لكل شغل، وأسماء واضحة.' },
   { id: 'js-35', state: 'open', title: 'الوحدات: import، export', desc: 'تقسيم المشروع لملفات، والاستيراد والتصدير.' },
   { id: 'js-36', state: 'open', title: 'التصحيح في المتصفح', desc: 'breakpoints، watch، console، وإزاي تلاقي الخطأ.' },
  ],
 },
 {
  title: 'غير المتزامن',
  lessons: [
   { id: 'js-37', state: 'open', title: 'إيه هو async ولماذا', desc: 'الكود اللي بيستنى، وليه JavaScript مش بتوقف الصفحة.' },
   { id: 'js-38', state: 'open', title: 'Promises', desc: 'then، catch، والحالات الثلاث للوعد.' },
   { id: 'js-39', state: 'open', title: 'async/await', desc: 'كتابة الكود غير المتزامن بشكل متزامن مقروء.' },
   { id: 'js-40', state: 'open', title: 'Fetch API وقراءة JSON', desc: 'طلب بيانات من سيرفر وعرضها في الصفحة.' },
  ],
 },
 {
  title: 'الشبكة والـ API',
  lessons: [
   { id: 'js-41', state: 'open', title: 'طلبات POST وإرسال بيانات', desc: 'إرسال JSON لسيرفر مع headers صح.' },
   { id: 'js-42', state: 'open', title: 'حالات التحميل والخطأ', desc: 'loading، error، empty، وإزاي تعرضهم للمستخدم.' },
   { id: 'js-43', state: 'open', title: 'AbortController والإلغاء', desc: 'إلغاء طلب لما المستخدم يغيّر رأيه.' },
   { id: 'js-44', state: 'open', title: 'ربط الواجهة بالبيانات', desc: 'من البيانات للشاشة، وإعادة الرسم عند التغيير.' },
  ],
 },
 {
  title: 'المشاريع',
  lessons: [
   { id: 'js-45', state: 'open', title: 'مشروع 1: قايمة مهام كاملة', desc: 'إضافة وحذف وتعليم وإحصاء، مع حفظ في localStorage.' },
   { id: 'js-46', state: 'open', title: 'مشروع 2: آلة حاسبة', desc: 'أزرار وحسابات وتاريخ العمليات، وتنظيم الحالة.' },
   { id: 'js-47', state: 'open', title: 'مشروع 3: جلب بيانات وعرضها', desc: 'API حقيقي، حالات تحميل وخطأ، وبحث وفلترة.' },
   { id: 'js-48', state: 'open', title: 'مشروع 4: فورم تحقق كامل', desc: 'تحقق فوري، رسائل خطأ، وحفظ البيانات.' },
  ],
 },
];
