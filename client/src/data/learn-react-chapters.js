// فهرس قسم React الكامل: 10 أبواب، 40 درس.
// الشروح في learn-react-1.js لحد learn-react-4.js.

export const reactChapters = [
 {
  title: 'البداية في React',
  lessons: [
   { id: 'react-1', state: 'open', title: 'إيه هي React وليه بنستخدمها', desc: 'مكتبة لبناء الواجهات بالمكونات، وليه الشركات بتستخدمها.' },
   { id: 'react-2', state: 'open', title: 'مشروع Vite وبنية الملفات', desc: 'تشغيل مشروع React، وإيه اللي بيتولد جواه ووظيفة كل ملف.' },
   { id: 'react-3', state: 'open', title: 'JSX: HTML جوه JavaScript', desc: 'الصيغة اللي بتخلط العناصر بالكود، وقواعدها المهمة.' },
   { id: 'react-4', state: 'open', title: 'المكونات: تقسيم الواجهة', desc: 'مكون = دالة بترجع JSX، وإزاي تقسّم الصفحة لمكونات صغيرة.' },
  ],
 },
 {
  title: 'Props والبيانات',
  lessons: [
   { id: 'react-5', state: 'open', title: 'Props: تمرير البيانات', desc: 'الأب بيبعت بيانات للابن، والابن بيعرضها.' },
   { id: 'react-6', state: 'open', title: 'children والتركيب', desc: 'تمرير عناصر جوه مكوّن، وبناء حاويات مرنة.' },
   { id: 'react-7', state: 'open', title: 'العرض الشرطي', desc: 'إظهار عنصر أو بديل حسب شرط، و?? و&&.' },
   { id: 'react-8', state: 'open', title: 'عرض القوايم والمفاتيح', desc: 'map في JSX، وليه key مش اختياري.' },
  ],
 },
 {
  title: 'الحالة',
  lessons: [
   { id: 'react-9', state: 'open', title: 'useState: حالة المكوّن', desc: 'تخزين قيمة بتغيّر الواجهة لما تتغير.' },
   { id: 'react-10', state: 'open', title: 'رفع الحالة للأب', desc: 'لما مكوّنين محتاجين نفس البيانات، الحالة تعيش في الأب.' },
   { id: 'react-11', state: 'open', title: 'الفورم في React', desc: 'الحقول مربوطة بالحالة (controlled inputs).' },
   { id: 'react-12', state: 'open', title: 'useEffect: الأساسيات', desc: 'كود بيشتغل بعد الرسم، ومتى يشتغل.' },
  ],
 },
 {
  title: 'الأحداث والبيانات من الشبكة',
  lessons: [
   { id: 'react-13', state: 'open', title: 'معالجة الأحداث', desc: 'onClick، onChange، وتمرير باراميترات.' },
   { id: 'react-14', state: 'open', title: 'useEffect: التبعيات والتنظيف', desc: 'مصفوفة التبعيات، ودالة التنظيف.' },
   { id: 'react-15', state: 'open', title: 'جلب البيانات في React', desc: 'fetch جوه useEffect، ومنع تحديث مكوّن مش موجود.' },
   { id: 'react-16', state: 'open', title: 'حالات التحميل والخطأ في الواجهة', desc: 'ثلاث حالات لكل طلب، وإزاي تعرضهم.' },
  ],
 },
 {
  title: 'التنسيق والتنظيم',
  lessons: [
   { id: 'react-17', state: 'open', title: 'التنسيق في React', desc: 'ملفات CSS وكلاسات شرطية، CSS Modules.' },
   { id: 'react-18', state: 'open', title: 'تنظيم الملفات والمكونات', desc: 'مجلد لكل مكوّن، ومكونات واجهة ومكونات منطق.' },
   { id: 'react-19', state: 'open', title: 'مكتبات التنسيق', desc: 'Tailwind، CSS-in-JS، وإمتى تستخدم كل واحد.' },
   { id: 'react-20', state: 'open', title: 'custom hooks: منطق مشترك', desc: 'تجميع منطق متكرر في هوك خاص بيك.' },
  ],
 },
 {
  title: 'التنقل',
  lessons: [
   { id: 'react-21', state: 'open', title: 'React Router: الأساسيات', desc: 'مسارات وصفحات وتنقل من غير ريفريش.' },
   { id: 'react-22', state: 'open', title: 'المسارات الديناميكية', desc: 'useParams وتفاصيل عنصر بالمعرّف.' },
   { id: 'react-23', state: 'open', title: 'الروابط النشطة والتنقل البرمجي', desc: 'NavLink، useNavigate، وحالة الصفحة.' },
   { id: 'react-24', state: 'open', title: 'حماية المسارات', desc: 'صفحة تتطلب تسجيل دخول، وتحويل تلقائي.' },
  ],
 },
 {
  title: 'الحالة العامة والهوكس',
  lessons: [
   { id: 'react-25', state: 'open', title: 'Context API', desc: 'مشاركة حالة عامة من غير تمرير props في كل مستوى.' },
   { id: 'react-26', state: 'open', title: 'useReducer', desc: 'حالة معقدة بعدة أفعال، بدل useState متشعب.' },
   { id: 'react-27', state: 'open', title: 'useRef', desc: 'الإشارة لعنصر DOM أو قيمة مش محتاجة رسم.' },
   { id: 'react-28', state: 'open', title: 'useMemo، useCallback', desc: 'تقليل الحسابات وإعادة الرسم، وإمتى تكون مبالغة.' },
  ],
 },
 {
  title: 'الفورم والتحقق',
  lessons: [
   { id: 'react-29', state: 'open', title: 'فورم متعدد الحقول', desc: 'حالة واحدة لكل الحقول، وتحديث بحقل واحد.' },
   { id: 'react-30', state: 'open', title: 'التحقق ورسائل الخطأ', desc: 'تحقق فوري، ومنع الإرسال، ورسائل مفهومة.' },
   { id: 'react-31', state: 'open', title: 'رفع الملفات', desc: 'قراءة الملف، وعرض معاينة، FormData.' },
   { id: 'react-32', state: 'open', title: 'إرسال البيانات للسيرفر', desc: 'POST مع حالات، وتأكيد، وتنظيف الفورم.' },
  ],
 },
 {
  title: 'الجودة والأداء',
  lessons: [
   { id: 'react-33', state: 'open', title: 'الأخطاء: Error Boundary', desc: 'مكوّن بيمسك أخطاء الأبناء ويعرض بديل.' },
   { id: 'react-34', state: 'open', title: 'lazy، Suspense', desc: 'تحميل المكونات عند الحاجة، وتقسيم الحزمة.' },
   { id: 'react-35', state: 'open', title: 'التصحيح والأخطاء الشائعة', desc: 'React DevTools، وأشهر عشرة أخطاء في React.' },
   { id: 'react-36', state: 'open', title: 'إمكانية الوصول في المكونات', desc: 'أزرار مش div، labels، وتركيز واضح.' },
  ],
 },
 {
  title: 'المشاريع',
  lessons: [
   { id: 'react-37', state: 'open', title: 'مشروع 1: قايمة مهام بـ React', desc: 'حالة، إضافة وحذف وتعليم، وحفظ في التخزين.' },
   { id: 'react-38', state: 'open', title: 'مشروع 2: لوحة تحكم بمكونات', desc: 'كروت إحصاء وجدول وتخطيط بـ CSS Grid.' },
   { id: 'react-39', state: 'open', title: 'مشروع 3: تطبيق بحث بـ API', desc: 'طلب بيانات، بحث، وحالات تحميل وخطأ.' },
   { id: 'react-40', state: 'open', title: 'مشروع 4: متجر بسلة مشتريات', desc: 'Context للسلة، وإضافة وحذف وحساب الإجمالي.' },
  ],
 },
];
