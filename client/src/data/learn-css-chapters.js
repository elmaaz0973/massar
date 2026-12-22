// فهرس قسم CSS الكامل: 12 باب، 48 درس.
// الشروح في learn-css-1.js لحد learn-css-4.js.

export const cssChapters = [
 {
  title: 'بداية CSS وطرق الربط',
  lessons: [
   { id: 'css-1', state: 'open', title: 'إيه هي CSS وإزاي المتصفح بيطبقها', desc: 'يعني إيه لغة تنسيق، وإزاي القاعدة بتتقرا وتتطبق على العنصر.' },
   { id: 'css-2', state: 'open', title: 'طرق الربط: external، internal، inline', desc: 'ملف خارجي وستايل جوه الصفحة وستايل على العنصر، وإمتى تستخدم كل واحد.' },
   { id: 'css-3', state: 'open', title: 'المحدّدات الأساسية: element، class، id', desc: 'المحددات الثلاثة الأساسية، والفرق بين class، id في الاستخدام.' },
   { id: 'css-4', state: 'open', title: 'محددات متقدمة: descendant، child، attribute، pseudo-class', desc: 'توصل لعنصر جوه عنصر، أو لخاصية، أو لحالة زي hover، focus.' },
  ],
 },
 {
  title: 'الأولوية والكاسكيد',
  lessons: [
   { id: 'css-5', state: 'open', title: 'الأولوية (specificity): مين بيكسب', desc: 'ليه ستايل مش شغال والتاني شغال، وإزاي تحسب أولوية أي محدد.' },
   { id: 'css-6', state: 'open', title: 'الوراثة وقيم inherit، initial', desc: 'إيه اللي بيتورث من الأب، وإزاي تتحكم فيه بالكامل.' },
   { id: 'css-7', state: 'open', title: 'ترتيب الكاسكيد و!important', desc: 'ترتيب المصادر والطبقات، وليه !important آخر حل مش أول حل.' },
   { id: 'css-8', state: 'open', title: 'إعادة الضبط: reset، box-sizing', desc: 'تبدأ من صفحة نظيفة، وتظبط صندوق كل عنصر من الأول.' },
  ],
 },
 {
  title: 'الألوان والخلفيات والحدود',
  lessons: [
   { id: 'css-9', state: 'open', title: 'الألوان: hex، rgb، hsl', desc: 'ثلاث طرق لكتابة نفس اللون، والشفافية بـ alpha.' },
   { id: 'css-10', state: 'open', title: 'الخلفيات: اللون والصورة والموضع والحجم', desc: 'background كامل: لون وصورة وتكرار وموضع ومقاس.' },
   { id: 'css-11', state: 'open', title: 'التدرجات والصور المتعددة', desc: 'linear، radial gradient، وأكتر من خلفية على نفس العنصر.' },
   { id: 'css-12', state: 'open', title: 'الحدود والظلال والزوايا', desc: 'border، border-radius، box-shadow، outline، والفرق بينهم.' },
  ],
 },
 {
  title: 'النصوص والخطوط',
  lessons: [
   { id: 'css-13', state: 'open', title: 'الخطوط والوحدات: px، rem، em', desc: 'font-family، font-size، وإمتى تستخدم أي وحدة.' },
   { id: 'css-14', state: 'open', title: 'وزن الخط والمسافات بين السطور والحروف', desc: 'font-weight، line-height، letter-spacing وأثرهم على القراية.' },
   { id: 'css-15', state: 'open', title: 'المحاذاة والاتجاه والنص العربي', desc: 'text-align، direction، وإزاي تظبط نص عربي في تخطيط صح.' },
   { id: 'css-16', state: 'open', title: 'خطوط الويب، font-display', desc: 'تحميل خط من الخارج، ومنع وميض النص، والبدائل.' },
  ],
 },
 {
  title: 'الـ Box Model والأبعاد',
  lessons: [
   { id: 'css-17', state: 'open', title: 'الـ box model: padding، border، margin', desc: 'كل عنصر صندوق من أربع طبقات، وإزاي المسافات بتتحسب.' },
   { id: 'css-18', state: 'open', title: 'box-sizing: content-box، border-box', desc: 'ليه الحساب بيتغير، وليه الكل بيستخدم border-box.' },
   { id: 'css-19', state: 'open', title: 'الأبعاد: width، min/max', desc: 'التحكم في العرض والارتفاع، والحد الأدنى والأقصى.' },
   { id: 'css-20', state: 'open', title: 'الطفو والتدفق والـ BFC', desc: 'float، clear، ومشاكله، وسياق التنسيق المستقل.' },
  ],
 },
 {
  title: 'العرض والموضع والتراص',
  lessons: [
   { id: 'css-21', state: 'open', title: 'display: block، inline، inline-block', desc: 'إزاي العنصر بياخد مساحة، والفرق بين الأنواع الثلاثة.' },
   { id: 'css-22', state: 'open', title: 'overflow والتمرير', desc: 'الفايض بيتقطع ولا بيتسكرول، والتحكم في الاتجاهين.' },
   { id: 'css-23', state: 'open', title: 'position: من static لـ sticky', desc: 'الخمس قيم، وإزاي absolute بيتحسب من الأب.' },
   { id: 'css-24', state: 'open', title: 'z-index وسياق التراص', desc: 'ليه عنصر فوق التاني، وليه z-index ساعات مش بيشتغل.' },
  ],
 },
 {
  title: 'Flexbox',
  lessons: [
   { id: 'css-25', state: 'open', title: 'أساسيات flex والاتجاه', desc: 'display: flex، والمحور الرئيسي والجانبي، flex-direction.' },
   { id: 'css-26', state: 'open', title: 'المحاذاة: justify-content، align-items', desc: 'توزيع العناصر على المحورين، والتوسيط الكامل.' },
   { id: 'css-27', state: 'open', title: 'المرونة: grow، shrink، basis', desc: 'إزاي العناصر بتكبر وتصغر، والاختصار flex.' },
   { id: 'css-28', state: 'open', title: 'أنماط عملية بـ Flexbox', desc: 'navbar، كارت، وشبكة كروت متجاوبة بدون media queries.' },
  ],
 },
 {
  title: 'Grid',
  lessons: [
   { id: 'css-29', state: 'open', title: 'أساسيات grid: الأعمدة والصفوف', desc: 'display: grid، grid-template-columns، rows والفرق عن flex.' },
   { id: 'css-30', state: 'open', title: 'repeat، fr، minmax، auto-fit', desc: 'بناء شبكة متجاوبة بسطر واحد من غير media queries.' },
   { id: 'css-31', state: 'open', title: 'grid-template-areas والتخطيط بالمناطق', desc: 'ترسم تخطيط الصفحة بالاسم، وتحرك الأجزاء بسهولة.' },
   { id: 'css-32', state: 'open', title: 'أنماط عملية بـ Grid', desc: 'معرض صور ولوحة تحكم وصفحة كاملة بمناطق.' },
  ],
 },
 {
  title: 'التصميم المتجاوب',
  lessons: [
   { id: 'css-33', state: 'open', title: 'وحدات نسبية: %، vw، vh، clamp', desc: 'الوحدات اللي بتكبر وتصغر مع الشاشة، ومتى تستخدم كل واحدة.' },
   { id: 'css-34', state: 'open', title: 'Media queries وموبايل-فرست', desc: 'نقاط التوقف، والكتابة من الموبايل للأكبر.' },
   { id: 'css-35', state: 'open', title: 'صور ووسائط متجاوبة', desc: 'max-width، object-fit، aspect-ratio.' },
   { id: 'css-36', state: 'open', title: 'Container queries والتصميم الحديث', desc: 'المكوّن يتظبط حسب حجم الحاوية مش الشاشة.' },
  ],
 },
 {
  title: 'الحركة والتفاعل',
  lessons: [
   { id: 'css-37', state: 'open', title: 'transitions: الانتقال السلس', desc: 'transition-property، duration، timing-function، وأين تستخدمها.' },
   { id: 'css-38', state: 'open', title: 'transforms: تحريك وتكبير وتدوير', desc: 'translate، scale، rotate، skew، ونقطة الأصل.' },
   { id: 'css-39', state: 'open', title: 'animations: @keyframes', desc: 'حركة كاملة بمراحل، والتحكم في التكرار والاتجاه.' },
   { id: 'css-40', state: 'open', title: 'prefers-reduced-motion وأداء الحركة', desc: 'احترام إعدادات المستخدم، وخصائص الحركة السريعة.' },
  ],
 },
 {
  title: 'المتغيرات والدوال والتنظيم',
  lessons: [
   { id: 'css-41', state: 'open', title: 'custom properties: متغيرات CSS', desc: 'متغيرات في :root، وتغييرها حسب الثيم أو العنصر.' },
   { id: 'css-42', state: 'open', title: 'calc، clamp، min، max', desc: 'حسابات جوه CSS وقيم مرنة بحجم متغير.' },
   { id: 'css-43', state: 'open', title: ':is و:where و:has والـ nesting', desc: 'محددات حديثة بتختصر كود كتير، وكتابة CSS جوه نفسه.' },
   { id: 'css-44', state: 'open', title: 'تنظيم الملفات، BEM و@layer', desc: 'تسمية متفق عليها، وطبقات تحدد مين بيكسب.' },
  ],
 },
 {
  title: 'التصحيح والمشاريع',
  lessons: [
   { id: 'css-45', state: 'open', title: 'تصحيح CSS: الأدوات والأخطاء الشائعة', desc: 'أدوات المتصفح، وأشهر عشرة أخطاء بتمنع الستايل من الشغل.' },
   { id: 'css-46', state: 'open', title: 'مشروع 1: صفحة هبوط كاملة', desc: 'هيدر ونافبار وهيرو وكروت وفوتر، متجاوبة من الموبايل.' },
   { id: 'css-47', state: 'open', title: 'مشروع 2: لوحة تحكم بالشبكة', desc: 'سايدبار ومحتوى وكروت إحصاء بمناطق Grid.' },
   { id: 'css-48', state: 'open', title: 'مشروع 3: مكتبة مكونات', desc: 'أزرار وكروت وفورم بحالات hover، focus، disabled.' },
  ],
 },
];
