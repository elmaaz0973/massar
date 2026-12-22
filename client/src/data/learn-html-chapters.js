// فهرس قسم HTML الكامل: 10 أبواب، 43 درس.
// كل درس له معرّف html-N وشرحه في learn-html-1.js لحد learn-html-4.js.

export const htmlChapters = [
 {
  title: 'بداية HTML وبنية المستند',
  lessons: [
   { id: 'html-1', state: 'open', title: 'إيه هي HTML وإزاي المتصفح بيرسم الصفحة', desc: 'يعني إيه لغة توصيف، وإزاي المتصفح بيقرا الملف ويحوّله لشكل على الشاشة.' },
   { id: 'html-2', state: 'open', title: 'أول صفحة: doctype، html، head، body', desc: 'الهيكل الثابت لأي صفحة، وإيه اللي بيتحط في head وإيه اللي بيظهر في body.' },
   { id: 'html-3', state: 'open', title: 'العناصر والخصائص وقواعد التركيب', desc: 'التاج والخاصية والقيمة، العناصر الفارغة، والتقفيل المتداخل الصح.' },
   { id: 'html-4', state: 'open', title: 'المسارات والملفات', desc: 'المسار النسبي والمطلق، ترتيب المجلدات، وليه الصورة مش ظاهرة أحيانًا.' },
  ],
 },
 {
  title: 'النصوص والعناوين',
  lessons: [
   { id: 'html-5', state: 'open', title: 'العناوين من h1 لـ h6 وترتيبها', desc: 'الترتيب الدلالي للعناوين، وليه h1 مش «أكبر خط» بس.' },
   { id: 'html-6', state: 'open', title: 'الفقرات وفواصل الأسطر والخطوط', desc: 'p، br، hr، والفرق بين سطر جديد وفقرة جديدة.' },
   { id: 'html-7', state: 'open', title: 'تنسيق النصوص: الشكل مقابل المعنى', desc: 'b، strong، i، em، u، s، mark، small، sub، sup، وإمتى تختار الشكل وإمتى المعنى.' },
   { id: 'html-8', state: 'open', title: 'اقتباسات وأكواد ورموز', desc: 'blockquote، q، cite، pre، code، kbd، samp، abbr، time.' },
   { id: 'html-9', state: 'open', title: 'الكيانات والتعليقات والمسافات', desc: 'الكيانات زي &amp; و&lt;، والتعليقات، وإزاي المتصفح بيتعامل مع المسافات والأسطر.' },
  ],
 },
 {
  title: 'القوايم والروابط',
  lessons: [
   { id: 'html-10', state: 'open', title: 'القوايم: ul، ol، dl', desc: 'القايمة النقطية والمرقمة وقايمة التعريفات، والقوايم المتداخلة.' },
   { id: 'html-11', state: 'open', title: 'الروابط: a، href', desc: 'لينك داخلي وخارجي ولينك لمرساة جوه نفس الصفحة، ونص اللينك الصح.' },
   { id: 'html-12', state: 'open', title: 'الروابط المتقدمة ومشاكلها الشائعة', desc: 'mailto، tel، target، rel، download، وليه اللينك اللي شكله زر مش بيتداس.' },
  ],
 },
 {
  title: 'الصور والوسائط',
  lessons: [
   { id: 'html-13', state: 'open', title: 'الصور: img، alt والأبعاد', desc: 'src، alt، width، height، وليه alt مش اختياري.' },
   { id: 'html-14', state: 'open', title: 'صيغ الصور وحجمها وتحميلها', desc: 'jpg، png، webp، svg، وضغط الصور، lazy loading، والأبعاد اللي بتمنع الرجّة.' },
   { id: 'html-15', state: 'open', title: 'الصوت والفيديو: audio، video', desc: 'controls، source، autoplay المقيد، وليه الفيديو محتاج أكتر من صيغة.' },
   { id: 'html-16', state: 'open', title: 'iframe وتضمين محتوى من موقع تاني', desc: 'تضمين خريطة أو فيديو، وأبعاده، sandbox كحماية أساسية.' },
  ],
 },
 {
  title: 'الجداول',
  lessons: [
   { id: 'html-17', state: 'open', title: 'بناء جدول: table، tr، td، th', desc: 'الخلية والصف والعمود وخانة العنوان.' },
   { id: 'html-18', state: 'open', title: 'رأس وجسم وتذييل: thead، tbody، tfoot، caption', desc: 'تقسيم الجدول لأجزاء، وعنوان الجدول، وليه ده بيفرق للقارئ الآلي.' },
   { id: 'html-19', state: 'open', title: 'دمج الخلايا colspan، rowspan', desc: 'الدمج الأفقي والرأسي، وإمتى الجدول هو الاختيار الصح أصلًا.' },
  ],
 },
 {
  title: 'النماذج والتحقق',
  lessons: [
   { id: 'html-20', state: 'open', title: 'الفورم: form، action، method', desc: 'إزاي البيانات بتوصل للسيرفر، والفرق بين GET، POST.' },
   { id: 'html-21', state: 'open', title: 'label، input الأساسي وأنواعه', desc: 'ربط الليبل بالحقل، وأنواع input: text، email، password، number، tel، url، date.' },
   { id: 'html-22', state: 'open', title: 'الاختيار: radio، checkbox، select، datalist', desc: 'الاختيار من واحد أو كذا، والقايمة المنسدلة، والاقتراحات.' },
   { id: 'html-23', state: 'open', title: 'textarea، button، fieldset، legend', desc: 'النص الطويل، وأنواع الأزرار، وتجميع الحقول في مجموعات.' },
   { id: 'html-24', state: 'open', title: 'التحقق المدمج قبل الإرسال', desc: 'required، min/max، minlength، pattern، وإزاي المتصفح بيمنع الإرسال الغلط.' },
   { id: 'html-25', state: 'open', title: 'رفع الملفات وإرسال النموذج', desc: 'enctype، accept، multiple، وإيه اللي بيحصل للحظة الضغط على إرسال.' },
  ],
 },
 {
  title: 'البنية الدلالية',
  lessons: [
   { id: 'html-26', state: 'open', title: 'div، span ومتى تستخدمهم', desc: 'الصندوق العام، والفرق بينه وبين التاج اللي له معنى.' },
   { id: 'html-27', state: 'open', title: 'header، nav، main، footer', desc: 'الهيكل الأساسي للصفحة، وقاعدة main الواحد.' },
   { id: 'html-28', state: 'open', title: 'article، section، aside', desc: 'الفرق بينهم بمثال، وإمتى القسم يبقى مقال قايم بذاته.' },
   { id: 'html-29', state: 'open', title: 'figure، figcaption، details، summary', desc: 'صورة مع تعليقها، ومحتوى قابل للفتح والقفل من غير JavaScript.' },
  ],
 },
 {
  title: 'إمكانية الوصول',
  lessons: [
   { id: 'html-30', state: 'open', title: 'إمكانية الوصول: ليه وازاي من أول يوم', desc: 'مين المستفيد، وإزاي الصفحة الدلالية بتحل معظم المشكلة.' },
   { id: 'html-31', state: 'open', title: 'alt صح: صور دلالية وزخرفية', desc: 'إمتى تكتب وصف وإمتى تسيب alt فاضي، وأخطاء شائعة.' },
   { id: 'html-32', state: 'open', title: 'ربط الحقول، ARIA الأساسي', desc: 'label، for، aria-label، aria-describedby لما HTML لوحده مش كفاية.' },
   { id: 'html-33', state: 'open', title: 'الكيبورد وترتيب التركيز، skip link', desc: 'التنقل من غير ماوس، وترتيب tab، ولينك «تخطَّ إلى المحتوى».' },
  ],
 },
 {
  title: 'الـ head والميتا والـ SEO',
  lessons: [
   { id: 'html-34', state: 'open', title: 'عناصر head: title، charset، viewport، description', desc: 'الأربعة اللي بيفرقوا في كل صفحة، وإزاي title بيظهر في جوجل والتاب.' },
   { id: 'html-35', state: 'open', title: 'اللغة والاتجاه: lang، dir للصفحة العربية', desc: 'إعداد صفحة عربية صح، وأثره على النطق والخط واتجاه العناصر.' },
   { id: 'html-36', state: 'open', title: 'أساسيات SEO العملية', desc: 'العناوين، الوصف، بنية h، نص اللينك، alt، والروابط الداخلية.' },
   { id: 'html-37', state: 'open', title: 'Open Graph وأيقونة الموقع والـ manifest', desc: 'شكل اللينك لما يتشارك على واتساب وفيسبوك، وأيقونة التاب، وإضافة الموقع للشاشة.' },
  ],
 },
 {
  title: 'الجودة والمشاريع',
  lessons: [
   { id: 'html-38', state: 'open', title: 'HTML صحيح: الأخطاء الشائعة والتحقق', desc: 'أخطاء التقفيل والتداخل وتكرار id، وإزاي تفحص صفحتك بأداة تحقق.' },
   { id: 'html-39', state: 'open', title: 'الأداء: تحميل الصور والسكربتات', desc: 'lazy loading، defer، async، وترتيب تحميل الموارد.' },
   { id: 'html-40', state: 'open', title: 'الأمان الأساسي في HTML', desc: 'الهروب من الأكواد المعروضة، rel="noopener"، sandbox للـ iframe.' },
   { id: 'html-41', state: 'open', title: 'مشروع 1: صفحة شخصية كاملة', desc: 'تجمع النصوص والصور والروابط والبنية الدلالية في صفحة واحدة متكاملة.' },
   { id: 'html-42', state: 'open', title: 'مشروع 2: صفحة مقال بجدول محتويات', desc: 'مقال طويل بعناوين مترابطة ومراسي ولينك «ارجع للأعلى».' },
   { id: 'html-43', state: 'open', title: 'مشروع 3: فورم تسجيل كامل', desc: 'فورم بكل أنواع الحقول مع تحقق مدمج ورسائل خطأ مفهومة.' },
  ],
 },
];
