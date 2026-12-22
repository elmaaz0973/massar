// شروح دروس Express: الدروس 13 لحد 24.
// الباب الرابع بيبني API حقيقي، والخامس بيجهّز أدوات الشغل اليومي.

export const expressBodies2 = {
  'express-13': {
    id: 'express-13',
    kicker: 'Express · الدرس 13',
    title: 'تصميم REST وأفعال HTTP',
    lead: 'المسار بيسمّي المورد، والـ method بتقول الفعل. مش العكس.',
    minutes: 14,
    starterCode: `// تصميم مسارات مقالات
// 1) قايمة، قراءة واحدة، إضافة، تعديل، حذف
// 2) كل مسار باسم مورد جمع
// 3) اكتب جدول المسارات قبل الكود

// TODO: صمّم الجدول
`,
    blocks: [
      { type: 'p', text: 'REST مش مكتبة تثبتها، هو أسلوب في تسمية المسارات. الفكرة الأساسية: المسار بيوصف المورد (article)، والـ method بتوصف الفعل (اقرا، أضف، عدّل، احذف). لو التزمت بالفكرة دي، أي حد يقرا مساراتك يعرف API بيعمل إيه من غير توثيق.' },
      { type: 'p', text: 'القاعدة الأولى: المسار اسم مش فعل. <code>/articles</code> و<code>/articles/:id</code>، ومش <code>/getArticles</code> ولا <code>/deleteArticle</code>. القاعدة التانية: الاسم جمع، لأن المسار بيرجّع مجموعة. القاعدة التالتة: متعمقش في التداخل أكتر من مستويين، <code>/users/:id/articles</code> كفاية، ولو احتجت أعمق يبقى الغالب الفلترة مكانها الاستعلام.' },
      { type: 'code', code: `GET    /articles           // قايمة
GET    /articles/:id       // مقال واحد
POST   /articles           // إضافة
PUT    /articles/:id       // استبدال كامل
PATCH  /articles/:id       // تعديل جزئي
DELETE /articles/:id       // حذف`, caption: 'خمس عمليات على مورد واحد' },
      { type: 'p', text: 'الفرق بين PUT وPATCH مش شكلي. <code>PUT</code> معناه: خد الجسم ده واعتبره المورد كله، وأي حقل مش موجود بيتشال أو يرجع لقيمته الافتراضية. <code>PATCH</code> معناه: عدّل الحقول اللي بعتها بس. لو استخدمت PUT لتعديل عنوان واحد، لازم تبعت الجسم كامل، وإلا هتمسح باقي الحقول.' },
      { type: 'p', text: 'فيه مفهوم اسمه idempotency، ومعناه: لو نفس الطلب اتبعت مرتين، النتيجة النهائية زي ما اتبعت مرة. <code>PUT</code> و<code>DELETE</code> و<code>GET</code> كده، و<code>POST</code> مش كده. عشان كده إعادة إرسال POST بسبب شبكة قطعت ممكن تعمل عنصرين، وده مش خطأ في Express، ده خاصية في الفعل نفسه لازم تتعامل معاها.' },
      { type: 'list', items: [
        '<code>GET</code>: قراءة، من غير أي تغيير في البيانات.',
        '<code>POST</code>: إنشاء مورد جديد، والرد <code>201</code> مع <code>Location</code>.',
        '<code>PUT</code>: استبدال كامل للمورد، ولو مش موجود ممكن ينشئه حسب تصميمك.',
        '<code>PATCH</code>: تعديل جزئي، بيبعت الحقول اللي اتغيرت بس.',
        '<code>DELETE</code>: حذف، والرد الغالب <code>204</code> من غير جسم.',
      ] },
      { type: 'p', text: 'فيه تفصيلة بتحصل في المشاريع الحقيقية: العميل بيبعت <code>PUT</code> ومعاه جزء من الحقول بس. لو طبّقت الاستبدال الكامل بجد، باقي الحقول هتضيع. اختار من الأول: يا إما توثّق إن <code>PUT</code> بياخد الجسم كامل، يا إما تخلي التعديل الجزئي على <code>PATCH</code> بس، وترفض <code>PUT</code> الناقص بـ <code>400</code>. الاتنين صح، اللي مش صح إن السلوك يبقى عشوائي.' },
      { type: 'p', text: 'ولما تصمم مسارات مجموعة متفلترة، الفلترة مكانها في الاستعلام: <code>/articles?tag=node&amp;sort=-createdAt</code>. الطلب هنا GET، والرد مجموعة. لو حطيت الفلترة في المسار، هتحتاج مسار لكل تركيبة ممكنة، وده اللي بيخلي الـ API يتضخم من غير داعي.' },
      { type: 'run', code: 'curl -s http://localhost:3000/articles | jq\ncurl -s -X POST http://localhost:3000/articles -H "Content-Type: application/json" -d "{\\"title\\": \\"جديد\\"}" -i | head -1\ncurl -s -X DELETE http://localhost:3000/articles/1 -i | head -1' },
      { type: 'check', items: [
        'كل مساراتك أسماء موارد جمع، ومفيش فعل في أي مسار.',
        'عندك جدول مسارات مكتوب قبل الكود، وبتلتزم بيه.',
        'تقدر تشرح الفرق بين PUT وPATCH بمثال من مشروعك.',
        'تعرف أي فعل idempotent وأي مش، وليه ده بيفرق.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'لو لقيت نفسك بتكتب <code>/articles/:id/publish</code>، ده فعل مش مورد. ده مش غلط دايمًا، بس اعرف إنه خروج عن REST، وساعتها استخدم <code>POST</code> على المسار ده ووثّقه.' },
      { type: 'cheer', text: 'بقى عندك لغة تصميم: مورد وفعل. من هنا المسارات بتتكتب مرة واحدة صح.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'صمّم مورد تاني على نفس القواعد.',
      steps: [
        'اكتب جدول مسارات لمورد <code>/comments</code> بخمس عمليات.',
        'حدد لكل مسار كود الحالة المتوقع.',
        'ضيف مسار متداخل <code>/articles/:id/comments</code> وقرر ليه مناسب.',
        'اكتب في سطر أي مسار فيهم مش idempotent وليه.',
      ],
      hint: 'لو محتاج تفكّر نفسك، اسأل: ده مورد ولا فعل؟ لو فعل، الفعل مكانه في الـ method مش في المسار.',
    },
    next: { title: 'controllers، services', state: 'open' },
  },

  'express-14': {
    id: 'express-14',
    kicker: 'Express · الدرس 14',
    title: 'controllers، services',
    lead: 'المسار بيوصّل، الكونترولر بيترجم الطلب، والخدمة بتشتغل على البيانات لوحدها.',
    minutes: 14,
    starterCode: `// services/articles.service.js
// controllers/articles.controller.js
// routes/articles.js

// TODO: افصل التلاتة
`,
    blocks: [
      { type: 'p', text: 'لو حطيت كل حاجة جوه دالة المسار، هتلاقي نفسك بتكرر التحقق والرد في كل مسار، ومش هتقدر تختبر منطق العمل من غير HTTP. الفصل بين تلات طبقات بيحل ده: المسار بيوصّل، الكونترولر بيتعامل مع الطلب والرد، والخدمة بتشتغل على البيانات بس.' },
      { type: 'p', text: 'الخدمة (service) دالة بتاخد بيانات عادية وبترجّع بيانات عادية، ومش عارفة حاجة عن <code>req</code> ولا <code>res</code>. لما ترمي خطأ، بترمي <code>ApiError</code> ومعاها الكود. الفايدة إنك تقدر تستدعيها من سكربت أو اختبار من غير سيرفر، وتقدر تغيّر التخزين بعدين من غير ما تلمس المسارات.' },
      { type: 'code', code: `// services/articles.service.js
const articles = [{ id: 1, title: "أول مقال", body: "نص" }];
let nextId = 2;

export function list() {
  return articles;
}

export function getById(id) {
  const article = articles.find((a) => a.id === id);
  if (!article) throw Object.assign(new Error("المقال مش موجود"), { status: 404, code: "NOT_FOUND" });
  return article;
}

export function create({ title, body }) {
  const article = { id: nextId++, title, body };
  articles.push(article);
  return article;
}`, caption: 'خدمة بتشتغل على البيانات بس' },
      { type: 'p', text: 'الكونترولر هو المترجم: بياخد <code>req.params</code> و<code>req.body</code>، ويحوّل النصوص لأرقام، ويستدعي الخدمة، ويحوّل النتيجة لرد. مفيش منطق بيانات جواه، ومفيش تعامل مع <code>req</code> جوه الخدمة. لما تلاقي نفسك بتكتب <code>res.json</code> جوه الخدمة، يبقى الحد اتداخل.' },
      { type: 'code', code: `// controllers/articles.controller.js
import * as service from "../services/articles.service.js";

export function listArticles(req, res) {
  res.json({ data: service.list() });
}

export function getArticle(req, res) {
  const article = service.getById(Number(req.params.id));
  res.json({ data: article });
}

export function createArticle(req, res) {
  const article = service.create(req.body);
  res.status(201).location("/api/articles/" + article.id).json({ data: article });
}`, caption: 'كونترولر بيتعامل مع الطلب والرد' },
      { type: 'list', items: [
        'المسار: method + path + اسم الدالة، سطر واحد.',
        'الكونترولر: يقرا الطلب، يستدعي الخدمة، يبني الرد.',
        'الخدمة: قواعد العمل والبيانات، من غير أي وعي بـ HTTP.',
        'الخطأ يترمي من الخدمة، ويتحول لرد في معالج الأخطاء.',
      ] },
      { type: 'p', text: 'لاحظ إن <code>getArticle</code> مش بيعمل <code>if</code> على وجود المقال. الخدمة هي اللي بترمي 404، والكونترولر مش بيمسكها، فبتوصل لمعالج الأخطاء اللي عملته في الدرس 12. الشكل ده بيخلي كل الأخطاء تمر من مكان واحد، ومفيش مسار بينسى يرد بـ 404.' },
      { type: 'p', text: 'الاستيراد بـ <code>import * as service</code> مفيد هنا لأنك بتستدعي دوال كتير من نفس الملف، والاسم بيقول مصدر الدالة. لو الملف فيه دالة واحدة بس، استوردها بالاسم. المهم إن أسماء الدوال تبقى واضحة: <code>list</code> و<code>getById</code> و<code>create</code> بتقول إيه اللي بيحصل من غير ما تفتح الملف.' },
      { type: 'run', code: 'curl -s http://localhost:3000/api/articles | jq\ncurl -s http://localhost:3000/api/articles/99 -i | head -1' },
      { type: 'check', items: [
        'ملف الخدمة مفيهوش <code>req</code> ولا <code>res</code> ولا <code>status</code>.',
        'الكونترولر مفيهوش <code>articles.find</code> ولا منطق بحث.',
        'ملف المسارات مفيهوش منطق خالص، سطور تركيب بس.',
        'طلب مقال مش موجود رجّع <code>404</code> من معالج الأخطاء المركزي.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'لو الخدمة محتاجة تعرف المستخدم الحالي، مرّرها كوسيط <code>(id, user)</code> من الكونترولر. متخليش الخدمة تستورد <code>req</code> من مكان عام، ده بيكسر الفصل وبيلخبط الاختبارات.' },
      { type: 'cheer', text: 'بقى مشروعك طبقات: مسار بيوصّل، كونترولر بيترجم، خدمة بتشتغل. ده اللي بيتختبر وبيتصلّح بسهولة.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'انقل مسارين لطبقات.',
      steps: [
        'انقل منطق الإضافة لخدمة <code>create</code>.',
        'اعمل كونترولر بيستدعيها ويرد <code>201</code>.',
        'خلي المسار سطر واحد بس.',
        'اختبر الخدمة من سكربت Node مباشرة من غير سيرفر.',
      ],
      hint: 'لو الاختبار محتاج سيرفر، يبقى فيه حاجة من HTTP لسه جوه الخدمة.',
    },
    next: { title: 'حالات HTTP والاستجابات', state: 'open' },
  },

  'express-15': {
    id: 'express-15',
    kicker: 'Express · الدرس 15',
    title: 'حالات HTTP والاستجابات',
    lead: 'الكود بيقول للعميل إيه اللي حصل قبل ما يقرا الجسم.',
    minutes: 13,
    starterCode: `// helpers/responses.js
// 1) دالة نجاح
// 2) دالة إنشاء
// 3) دالة فشل

// TODO: اكتب المساعدات
`,
    blocks: [
      { type: 'p', text: 'كود الحالة هو أول حاجة العميل بيقراها، وأحيانًا الوحيدة. لو رجّعت <code>200</code> ومعاه <code>{ error: "..." }</code>، كل مكتبة بتقرا الكود هتفهم إن الطلب نجح، وهتضيّع وقت في اكتشاف العكس. الكود الصح بيوفر على الفرونت شرط كامل.' },
      { type: 'p', text: 'الأكواد اللي هتستخدمها فعلًا في API: <code>200</code> نجاح عادي، <code>201</code> اتعمل مورد، <code>204</code> نجاح من غير جسم، <code>400</code> الطلب نفسه غلط، <code>401</code> مش متأكد مين انت، <code>403</code> عارف مين انت بس مش مسموح، <code>404</code> مش موجود، <code>409</code> تعارض زي بريد مكرر، <code>429</code> طلبات كتير، <code>500</code> خطأ في السيرفر.' },
      { type: 'code', code: `export const ok = (res, data) => res.json({ data });
export const created = (res, data, location) =>
  res.status(201).location(location).json({ data });
export const noContent = (res) => res.status(204).end();
export const fail = (res, status, code, message) =>
  res.status(status).json({ error: { code, message } });`, caption: 'أربع مساعدات بتغطي معظم الردود' },
      { type: 'p', text: 'أهم فرق بيتلخبط فيه الناس: <code>401</code> مقابل <code>403</code>. <code>401</code> معناها: مش عارف مين انت، التوكن ناقص أو غلط أو منتهي، فالمطلوب تسجّل دخول تاني. <code>403</code> معناها: عارف مين انت، بس مش من حقك الحاجة دي. لو مستخدم مسجّل بيحاول يعدّل مقال مش بتاعه، ده <code>403</code> مش <code>401</code>.' },
      { type: 'list', items: [
        '<code>204</code> مينفعش يكون معاه جسم. لو حطيت جسم، بعض العملاء بيرفضوا الرد.',
        '<code>400</code> للطلب الغلط، و<code>409</code> للتعارض مع حالة موجودة زي بريد مسجل.',
        '<code>422</code> موجودة ومستخدمة في التحقق، بس <code>400</code> أبسط وأوضح لفريقك، فاختار واحدة والتزم.',
        '<code>500</code> معناها إن المشكلة عندك انت، ومن غير تفاصيل داخلية في الرد.',
      ] },
      { type: 'p', text: 'الشكل الموحّد للرد بيسهّل حياة الفرونت أكتر من الأكواد نفسها. لما كل نجاح يبقى <code>{ data }</code> وكل فشل <code>{ error: { code, message } }</code>، الفرونت بيكتب دالة واحدة للتعامل مع الأخطاء، ومش محتاج يعمل حالة خاصة لكل endpoint. الكود اللي بيتكرر في العميل هو تكلفة حقيقية لشكل الرد العشوائي.' },
      { type: 'p', text: 'وخلي بالك من تفصيلة صغيرة في <code>201</code>: الرأس <code>Location</code> لازم يكون مسار نسبي أو مطلق واضح. بعض العملاء بيستخدمه يقرا المورد الجديد، وبعضهم بيتجاهله. لو بعتّه غلط، مش هتكسر حاجة فورًا، بس هتبوّظ عادة مفيدة.' },
      { type: 'run', code: 'curl -s -o /dev/null -w "%{http_code}\\n" http://localhost:3000/api/articles\ncurl -s -o /dev/null -w "%{http_code}\\n" http://localhost:3000/api/articles/999\ncurl -s -X DELETE -o /dev/null -w "%{http_code}\\n" http://localhost:3000/api/articles/1' },
      { type: 'check', items: [
        'كل نجاح بيرجع جوه <code>data</code>، وكل فشل جوه <code>error</code>.',
        'الحذف بيرجع <code>204</code> من غير جسم خالص.',
        'الفرق بين <code>401</code> و<code>403</code> مطبّق صح في كودك.',
        'مفيش مسار بيرجع <code>200</code> ومعه رسالة خطأ.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'مترجّعش <code>404</code> لما تكون المشكلة في البيانات المرسلة. لو العميل بعت <code>id</code> نص مش رقم، ده <code>400</code> مش <code>404</code>، والفرق بيوفر على اللي بيصلّح ساعات.' },
      { type: 'cheer', text: 'بقى ردك بيتكلم HTTP صح: كود واضح وشكل ثابت. الفرونت هيشكرك على ده.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'وحّد ردود API.',
      steps: [
        'اعمل ملف <code>helpers/responses.js</code> بالمساعدات الأربعة.',
        'استخدمها في كل مسارات المقالات بدل الردود المكتوبة.',
        'جرّب كل حالة بـ curl وسجّل الكود.',
        'اتأكد إن <code>204</code> مش بيرجع أي جسم.',
      ],
      hint: 'لو <code>204</code> بيرجع جسم، يبقى بتستخدم <code>res.json</code> معاه. استخدم <code>res.status(204).end()</code>.',
    },
    next: { title: 'تنظيم مجلدات الـ API', state: 'open' },
  },

  'express-16': {
    id: 'express-16',
    kicker: 'Express · الدرس 16',
    title: 'تنظيم مجلدات الـ API',
    lead: 'الهيكل مش زينة: كل ملف في مكانه عشان تلاقي الحاجة وانت مستعجل.',
    minutes: 12,
    starterCode: `// src/
// 1) اعمل المجلدات
// 2) انقل كل ملف لمكانه
// 3) اتأكد إن المشروع لسه شغال

// TODO: نظّم المشروع
`,
    blocks: [
      { type: 'p', text: 'المشروع اللي بيكبر من غير هيكل بيبقى فيه مجلد <code>utils</code> فيه كل حاجة، وملف <code>app.js</code> فيه 600 سطر. الهيكل الجيد مش بيربطك بمدرسة معينة، بس بيجاوب سؤال واحد بسرعة: لو عندي مشكلة في تحقق البيانات، أفتح فين؟' },
      { type: 'code', code: `src/
  app.js            // بناء التطبيق وتركيب كل حاجة
  server.js         // listen والإيقاف النظيف
  config/
    env.js          // قراءة متغيرات البيئة والتحقق منها
  routes/
    articles.routes.js
    users.routes.js
  controllers/
    articles.controller.js
  services/
    articles.service.js
  middlewares/
    request-log.js
    error-handler.js
  validators/
    articles.schema.js`, caption: 'هيكل بيكفي لحد مشروع متوسط' },
      { type: 'p', text: 'فيه مجلدين بيتنسيوا في الهيكل وبيوجعوا بعدين: <code>uploads</code> للملفات المرفوعة، و<code>tests</code> للاختبارات. الأول بيتعمل في التشغيل وميتسجلش في Git، والتاني بيكبر مع المشروع وبيبقى هو اللي بيثبت إن الشغل لسه شغال بعد كل تعديل. حطهم من الأول في مكانهم عشان متبقاش بتدوّر على مكان مناسب بعد سنة.' },
      { type: 'p', text: 'اسم الملف بيقول نوعه: <code>articles.routes.js</code> مش <code>articles.js</code>. الفايدة إنك لما تدوّر في محرر الكود وتكتب <code>articles</code>، هتلاقي التلاتة قدامك واضحين. التفصيلة الصغيرة دي بتوفر وقت كل يوم، والوقت اليومي هو اللي بيفرق في مشروع طويل.' },
      { type: 'p', text: 'مجلد <code>config</code> هو المكان الوحيد اللي بيقرا <code>process.env</code>. باقي المشروع بيستورد كائن الإعدادات منه. لما تحتاج تعرف إيه الإعدادات اللي المشروع محتاجها، تفتح ملف واحد بدل ما تعمل بحث في كل الملفات، والدرس اللي بعده بيفصل ده.' },
      { type: 'list', items: [
        'مجلد لكل مسؤولية: routes، controllers، services، middlewares، validators.',
        '<code>app.js</code> بيركّب، ومش بيعمل <code>listen</code>.',
        '<code>server.js</code> بيشغّل، ومش فيه مسارات.',
        'أي ملف جديد بتحتاج تعرف مكانه من غير ما تسأل حد.',
      ] },
      { type: 'p', text: 'لما المشروع يكبر أكتر، فيه اتجاه تاني: تنظيم بالميزة مش بالنوع. يعني مجلد <code>modules/articles/</code> جواه الراوتر والكونترولر والخدمة والمخطط كله. الشكل ده أنسب لما الفريق يبقى كبير وكل واحد شغال على ميزة لوحده. اختار واحد من الأول، لأن الهجين بين الاتنين هو اللي بيلخبط.' },
      { type: 'p', text: 'فيه حاجة صغيرة بس بتوقع مشاريع: الاستيراد الدائري. لو <code>articles.service.js</code> بيستورد حاجة من <code>articles.controller.js</code>، والكونترولر بيستورد الخدمة، هتحصل حلقة وملفات هتوصل فاضية وقت التشغيل. الاتجاه الصح دايمًا من فوق لتحت: routes ثم controllers ثم services، ومفيش استيراد بيرجع لفوق.' },
      { type: 'run', code: 'find src -type f | sort\nnode src/server.js\ncurl -s http://localhost:3000/api/articles | jq' },
      { type: 'check', items: [
        'كل ملف في مجلد بيعبّر عن مسؤوليته.',
        'مفيش ملف في <code>src</code> بيعمل أكتر من مسؤولية واحدة.',
        '<code>app.js</code> فيه تركيب بس، ومن غير <code>listen</code>.',
        'المشروع شغال بعد النقل، وكل المسارات لسه بترد.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'لو المشروع صغير جدًا، متعملش عشرين مجلد فاضي. ابدأ بسيط وزوّد لما تحتاج. الهيكل اللي بيتعمل قبل الحاجة بيبقى عادة مش تنظيم.' },
      { type: 'cheer', text: 'بقى مشروعك له خريطة. أي حد يفتحه يعرف يتحرك فيه من أول دقيقة.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'رتّب مشروعك الحالي.',
      steps: [
        'اعمل المجلدات الخمسة وانقل ملفاتك.',
        'صلّح مسارات الاستيراد كلها.',
        'شغّل المشروع وتأكد إن كل endpoint لسه شغال.',
        'ضيف <code>find src -type f</code> في ملاحظاتك عشان تشوف الشكل.',
      ],
      hint: 'لو ظهر <code>ERR_MODULE_NOT_FOUND</code> بعد النقل، يبقى مسار استيراد واحد لسه قديم. ابحث عن <code>../</code> و<code>./</code> في الملفات المنقولة.',
    },
    next: { title: 'dotenv والإعدادات', state: 'open' },
  },

  'express-17': {
    id: 'express-17',
    kicker: 'Express · الدرس 17',
    title: 'dotenv والإعدادات',
    lead: 'الإعدادات في البيئة، والكود بيقراها من مكان واحد ويفشل بسرعة لو ناقصة.',
    minutes: 13,
    starterCode: `// config/env.js
// 1) اقرا PORT وJWT_SECRET
// 2) ارمي خطأ لو السر ناقص
// 3) استورد الإعدادات في المشروع

// TODO: اكتب ملف الإعدادات
`,
    blocks: [
      { type: 'p', text: 'في مشروعك محتاج قيم بتختلف بين جهازك والسيرفر: المنفذ، رابط قاعدة البيانات، سر التوقيع. لو كتبتها في الكود، هتبقى مكررة في كل ملف، وهتتنسخ في Git مع كل حد بيعمل clone. الحل إنها تبقى في متغيرات بيئة، والكود يقراها.' },
      { type: 'p', text: 'على جهازك مفيش متغيرات بيئة معدّة، فبتستخدم ملف <code>.env</code>. طريقتين شائعتين: حزمة <code>dotenv</code> بسطر <code>import "dotenv/config"</code> في أول ملف التشغيل، أو أمر Node نفسه <code>node --env-file=.env src/server.js</code> من غير أي حزمة. الاتنين بيحطوا القيم في <code>process.env</code>.' },
      { type: 'code', code: `// config/env.js
function required(name) {
  const value = process.env[name];
  if (!value) throw new Error("متغير البيئة " + name + " ناقص");
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT) || 3000,
  jwtSecret: required("JWT_SECRET"),
};`, caption: 'قراءة وتحقق في مكان واحد' },
      { type: 'p', text: 'السطر <code>required("JWT_SECRET")</code> هو أهم سطر في الملف. لو السر ناقص، السيرفر بيقع وقت التشغيل برسالة واضحة، أحسن ما يشتغل بسر فاضي ويوقّع توكنات أي حد يفكها. الفشل السريع في الإعدادات بيوفر عليك ساعات تحقيقات بعدين.' },
      { type: 'list', items: [
        '<code>.env</code> في <code>.gitignore</code>، ومفيش سر بيتعمل commit.',
        '<code>.env.example</code> فيه أسماء المتغيرات بقيم وهمية، عشان أي حد جديد يعرف إيه المطلوب.',
        '<code>process.env</code> بيتقرا في <code>config/env.js</code> بس.',
        'القيم النصية بتتحوّل: <code>Number()</code> للمنفذ، و<code>"true"</code> مش boolean.',
      ] },
      { type: 'p', text: 'آخر نقطة بتوقع ناس كتير: كل قيمة في متغيرات البيئة نص. <code>process.env.DEBUG</code> لما تكتبه <code>false</code>، القيمة النص <code>"false"</code> وهي truthy في JavaScript. لو عايز boolean، حوّلها بنفسك: <code>process.env.DEBUG === "true"</code>. ونفس الحكاية مع الأرقام، <code>Number()</code> ضرورية.' },
      { type: 'p', text: 'ملاحظة على الأمان: الملف <code>.env</code> بيحتوي على أسرار حقيقية، ومشاركته في الشات أو في تيكت دعم بتعرّض المشروع كله. لو سر اتكشف، الحل مش حذف الرسالة، الحل تغيير السر في السيرفر. والقيم اللي في <code>.env.example</code> تكون وهمية دايمًا.' },
      { type: 'run', code: 'node --env-file=.env src/server.js\n# أو\nnode src/server.js   # مع dotenv/config في أول الملف\ncurl -s http://localhost:3000/health | jq' },
      { type: 'check', items: [
        '<code>.env</code> موجود محليًا ومش في Git.',
        '<code>.env.example</code> فيه كل الأسماء اللي المشروع بيقراها.',
        'لو شلت <code>JWT_SECRET</code>، السيرفر بيرفض يشتغل برسالة واضحة.',
        'مفيش <code>process.env</code> في أي ملف غير <code>config/env.js</code>.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو القيم مش واصلة، اتأكد إن <code>dotenv/config</code> أول سطر في ملف التشغيل مش في ملف تاني بيتستورد متأخر. الترتيب هنا بيفرق لأن باقي الملفات بتقرا القيم وقت الاستيراد.' },
      { type: 'cheer', text: 'بقى عندك إعدادات واضحة ومحمية. المشروع بقى قابل إنه يشتغل في أي بيئة.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'انقل كل إعداد لمكان واحد.',
      steps: [
        'اعمل <code>config/env.js</code> فيه <code>port</code> و<code>nodeEnv</code>.',
        'شيل أي <code>process.env</code> من باقي الملفات.',
        'اعمل <code>.env.example</code> بأسماء المتغيرات.',
        'جرّب تشغّل من غير <code>.env</code> وشوف رسالة الخطأ.',
      ],
      hint: 'لو السيرفر شغال بقيم غلط بدل ما يقع، يبقى التحقق مش موجود. الإعداد الناقص لازم يوقف التشغيل مش يعدّي.',
    },
    next: { title: 'CORS', state: 'open' },
  },

  'express-18': {
    id: 'express-18',
    kicker: 'Express · الدرس 18',
    title: 'CORS',
    lead: 'المتصفح بيمنع الفرونت يقرا رد من أصل تاني، إلا لو السيرفر قال إنه مسموح.',
    minutes: 13,
    starterCode: `// app.js
// 1) اسمح لأصل محدد
// 2) جرّب طلب من أصل تاني
// 3) شوف الرؤوس

// TODO: اضبط CORS
`,
    blocks: [
      { type: 'p', text: 'CORS مش خطأ في سيرفرك، هو سياسة في المتصفح. لما صفحة على <code>localhost:5173</code> تبعت طلب لـ <code>localhost:3000</code>، المتصفح بيعتبرهم أصلين مختلفين (اختلاف في المنفذ كفاية). بيبعت الطلب فعلًا، بس بيمنع الصفحة إنها تقرا الرد إلا لو السيرفر بعت رأس يسمح بده.' },
      { type: 'p', text: 'الحاجة اللي بتلخبط: <code>curl</code> وPostman مش بيتأثروا بـ CORS خالص، لأنهم مش متصفحات. فلو الطلب شغال في Postman وفاشل في الفرونت، المشكلة في الرؤوس مش في الكود. ده أهم تشخيص في الدرس ده.' },
      { type: 'code', code: `import cors from "cors";

app.use(cors({
  origin: ["http://localhost:5173", "https://massar-two.vercel.app"],
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));`, caption: 'سماح لأصول محددة' },
      { type: 'p', text: 'قبل الطلبات اللي بتغيّر بيانات أو فيها رؤوس مخصصة، المتصفح بيبعت طلب <code>OPTIONS</code> اسمه preflight بيسأل: مسموح أبعت الطلب ده؟ حزمة <code>cors</code> بترد عليه لوحدها. لو مش مركّبة، الطلب الحقيقي مش هيتبعت أصلًا، وهتلاقي في المتصفح طلب <code>OPTIONS</code> فاشل.' },
      { type: 'list', items: [
        '<code>origin: "*"</code> معناها أي موقع يقدر يقرا الردود. مقبولة لـ API عام، مش لمشروع فيه بيانات مستخدمين.',
        'لو محتاج <code>credentials: true</code> للكوكيز، لازم تحدد أصل بالاسم، لأن <code>*</code> مرفوضة معاها.',
        '<code>methods</code> و<code>allowedHeaders</code> خليهم على قد اللي بتستخدمه فعلًا.',
        'CORS مش مصادقة: السماح لأصل معروف مش معناه إن اللي جاي منه مستخدم شرعي.',
      ] },
      { type: 'p', text: 'في الإنتاج، الأصل بتبقى قيمته من متغيرات البيئة مش مكتوبة في الكود، لأنك غالبًا عندك فرونت على الدومين ونسخة تجريبية على دومين تاني. وحط في القائمة الأصول اللي بتتحكم فيها بس. لو حطيت <code>*</code> عشان تخلص من المشكلة، هتكون سدّيت الخطأ بدل ما تحله.' },
      { type: 'p', text: 'فيه تفصيلة مهمة لو السيرفر ورا بروكسي أو CDN: بعض البروكسيات بتضيف رؤوس CORS بنفسها، وبعدها رؤوسك تتكرر في الرد، والمتصفح بيرفض التكرار. لو شفت <code>Access-Control-Allow-Origin</code> مكرر، شوف إعدادات البروكسي قبل ما تعدّل الكود.' },
      { type: 'run', code: 'curl -i -H "Origin: http://localhost:5173" http://localhost:3000/api/articles | grep -i access-control\ncurl -i -X OPTIONS -H "Origin: http://localhost:5173" -H "Access-Control-Request-Method: POST" http://localhost:3000/api/articles | head -5' },
      { type: 'check', items: [
        'الطلب من أصل مسموح رجع رأس <code>Access-Control-Allow-Origin</code> فيه الأصل الصح.',
        'طلب <code>OPTIONS</code> رجع <code>204</code> أو <code>200</code> من غير ما يوصل لمسارك.',
        'أصل مش في القائمة مش بيرجع الرأس، والمتصفح بيمنع القراءة.',
        'الأصول بتيجي من متغيرات البيئة مش مكتوبة في الكود.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو ظهر <code>Access-Control-Allow-Origin</code> مرة بأصل ومرة بـ <code>*</code>، يبقى فيه <code>cors</code> متركّب مرتين أو البروكسي بيضيف رأسه. المتصفح بيرفض الأصل المكرر.' },
      { type: 'cheer', text: 'بقى الفرونت يقدر يكلم الـ API بتاعك من غير ما المتصفح يمنعه، وبحدود واضحة.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اختبر CORS من أصلين.',
      steps: [
        'ركّب <code>cors</code> بأصل واحد محدد.',
        'اختبر طلب من الأصل ده وطلب من أصل تاني بـ curl.',
        'اختبر <code>OPTIONS</code> وشوف الرد.',
        'حرّك الأصل لمتغير بيئة واختبر تاني.',
      ],
      hint: 'لو الأصل مش ظاهر في الرد، اتأكد إن <code>app.use(cors(...))</code> قبل الراوترات، وإن القيمة مطابقة حرفيًا للمنفذ والبروتوكول.',
    },
    next: { title: 'تجربة الـ API: curl، Postman', state: 'open' },
  },

  'express-19': {
    id: 'express-19',
    kicker: 'Express · الدرس 19',
    title: 'تجربة الـ API: curl، Postman',
    lead: 'قبل ما تبني واجهة، لازم تعرف تجرّب الـ API من غيره. curl أسرع أداة في إيدك.',
    minutes: 12,
    starterCode: `# جرّب كل endpoint
# 1) طلب ناجح
# 2) طلب بجسم غلط
# 3) طلب على مسار مش موجود

# TODO: اكتب أوامر curl
`,
    blocks: [
      { type: 'p', text: 'الـ API بيتبني ويتجرّب من غير واجهة. الأداة الأولى هي <code>curl</code>: موجودة على أي جهاز، وبتحكي لك بالظبط إيه اللي اتبعت وإيه اللي رجع. لو التزمت تجرّب كل endpoint بـ curl قبل ما توصله للفرونت، هتوفر على نفسك أسئلة كتير.' },
      { type: 'p', text: 'أهم خمس خيارات: <code>-i</code> بيوريك الرؤوس وكود الحالة، <code>-s</code> بيسكت شريط التقدم، <code>-X</code> بيحدد الـ method، <code>-H</code> بيضيف رأس، <code>-d</code> بيبعت جسم. و<code>--json</code> في نسخ curl الحديثة بيحدد <code>Content-Type</code> و<code>Accept</code> لوحده، فمش هتنساهم.' },
      { type: 'code', code: `# قراءة
curl -s http://localhost:3000/api/articles | jq

# إضافة
curl -s -X POST http://localhost:3000/api/articles \\
  -H "Content-Type: application/json" \\
  -d '{"title":"من curl"}' | jq

# كود الحالة بس
curl -s -o /dev/null -w "%{http_code}\\n" http://localhost:3000/api/articles/999`, caption: 'ثلاثة أوامر بتغطي معظم الشغل اليومي' },
      { type: 'p', text: 'الخيار <code>-w</code> بيطبع حاجات مش في الرد، زي كود الحالة والزمن: <code>-w "%{http_code} %{time_total}\\n"</code>. وده مفيد لما تبني endpoint وتشك إنه بطيء، لأنك بتحصل على رقم مش إحساس. ولو مش عايز الجسم خالص، <code>-o /dev/null</code> بيرميه ويخلي الطبع للـ <code>-w</code> بس.' },
      { type: 'list', items: [
        '<code>jq</code> بيقرا JSON ويرتبه، وبيكشف لك لو الرد مش JSON أصلًا.',
        'افصل الرؤوس عن الجسم بـ <code>-i</code> عشان تشوف <code>Content-Type</code> و<code>Location</code>.',
        'Postman بيفيد في الـ collections والمتغيرات: احفظ الطلبات وشاركها مع فريقك.',
        'في VS Code فيه إضافات بتعمل نفس الشغل جوه المحرر، لو مش عايز تسيب البرنامج.',
      ] },
      { type: 'p', text: 'الأهم من الأداة هو إنك تجرّب الحالات الفاشلة، مش الناجحة بس. لكل endpoint اكتب تلات طلبات: واحد صح، واحد بجسم ناقص، وواحد على مسار مش موجود. الطلبات دي هي اللي بتكشف إن التحقق مش شغال أو إن معالج الأخطاء بيرجع 500 بدل 400.' },
      { type: 'p', text: 'لما تستخدم Postman، اعمل environment فيه متغير <code>baseUrl</code> و<code>token</code>. بعد كده بدّل بين المحلي والسيرفر بتغيير قيمة واحدة، وبدل ما تنسخ التوكن في كل طلب، حطه في متغير. الشغل ده بيوفر وقت كل مرة تجرّب فيها بعد تسجيل الدخول.' },
      { type: 'run', code: 'curl -s -o /dev/null -w "%{http_code}\\n" -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d "{}"\ncurl -s -o /dev/null -w "%{http_code}\\n" http://localhost:3000/nope\ncurl -s http://localhost:3000/api/articles | jq ".data | length"' },
      { type: 'check', items: [
        'عندك أمر curl لكل endpoint في مشروعك.',
        'جرّبت طلب بجسم ناقص وشفت <code>400</code> مش <code>500</code>.',
        'جرّبت مسار مش موجود وشفت <code>404</code> بشكل JSON.',
        'تقدر تشوف الزمن والكود في أمر واحد بـ <code>-w</code>.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'لو <code>jq</code> طلع خطأ <code>parse error</code>، الرد مش JSON. شوفه بـ <code>curl -i</code>: غالبًا صفحة HTML من معالج 404 أو من بروكسي.' },
      { type: 'cheer', text: 'بقى عندك طريقة تجرّب بيها الـ API كله من الترمنال، أسرع من أي واجهة.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اعمل ملف تجارب.',
      steps: [
        'اكتب أمر curl لكل endpoint عندك في ملف <code>requests.sh</code>.',
        'ضيف لكل endpoint طلب فاشل واحد على الأقل.',
        'شغّل الملف كله مرة واحدة وراجع الأكواد.',
        'اعمل collection في Postman بنفس الطلبات بمتغير <code>baseUrl</code>.',
      ],
      hint: 'لو أمر بجسم عربي رجع خطأ، اتأكد من علامات التنصيص حول الـ JSON، واستخدم <code>-d @file.json</code> لو الجسم طويل.',
    },
    next: { title: 'nodemon وسكربتات npm', state: 'open' },
  },

  'express-20': {
    id: 'express-20',
    kicker: 'Express · الدرس 20',
    title: 'nodemon وسكربتات npm',
    lead: 'إعادة تشغيل تلقائية وسكربتات واضحة: توقّف عن كتابة أوامر طويلة كل مرة.',
    minutes: 11,
    starterCode: `// package.json
// 1) script للتطوير
// 2) script للتشغيل
// 3) script للاختبارات

// TODO: اكتب السكربتات
`,
    blocks: [
      { type: 'p', text: 'وانت بتطوّر، كل تغيير في الكود محتاج إعادة تشغيل. عمل ده بإيدك عشرات المرات في الساعة بيقطع تركيزك. الحل مراقب ملفات بيشغّل السيرفر تاني لما يحس بتغيير. Node فيه واحد جاهز من غير أي حزمة: <code>node --watch</code>.' },
      { type: 'p', text: '<code>node --watch src/server.js</code> بيراقب الملفات اللي البرنامج استوردها ويعيد التشغيل. لو محتاج تراقب مجلد كامل بامتدادات معينة، <code>nodemon</code> بيبقى أوسع شوية في الخيارات: <code>nodemon --watch src --ext js,json</code>. الاتنين بيعملوا نفس الحاجة الأساسية، فابدأ بالجاهز.' },
      { type: 'code', code: `{
  "type": "module",
  "scripts": {
    "dev": "node --watch --env-file=.env src/server.js",
    "start": "node src/server.js",
    "test": "node --test"
  },
  "engines": { "node": ">=20" }
}`, caption: 'سكربتات بتغطي يومك' },
      { type: 'p', text: 'لي ليه سكربتين مختلفين؟ لأن <code>dev</code> فيه مراقبة وملف بيئة محلي، و<code>start</code> هو اللي بيتشغّل في السيرفر. لو خليت <code>start</code> بيستخدم <code>--watch</code>، كل تحديث ملف في الإنتاج هيعيد التشغيل، وده مش اللي عايزه. الفصل ده بيحميك من غلطة بتتكرر.' },
      { type: 'list', items: [
        '<code>npm run dev</code> و<code>npm start</code> و<code>npm test</code>: اختصارات بدل أوامر طويلة.',
        '<code>pre</code> و<code>post</code> قبل اسم السكربت بيشتغلوا قبله وبعده تلقائيًا.',
        '<code>engines</code> بتقول إصدار Node المطلوب، وبتحذّر لو البيئة أقدم.',
        'أي أمر بيتكرر مرتين خليه سكربت.',
      ] },
      { type: 'p', text: 'فيه تفصيلة في <code>--watch</code>: بيعيد التشغيل لما ملف من الملفات المستوردة يتغير، ومش بيراقب <code>.env</code> لوحده في كل النسخ. لو بتعدّل الإعدادات كتير، إما تعيد التشغيل بإيدك أو تستخدم <code>nodemon</code> مع <code>--ext js,json,env</code>. الحاجة اللي مهمة إنك تعرف إن الملف اللي مش مستورد مش هيتراقب.' },
      { type: 'p', text: 'فيه فرق بين <code>npm install</code> و<code>npm ci</code> في السيرفر: التاني بيثبت من <code>package-lock.json</code> بالظبط وبيمسح <code>node_modules</code> الأول. في خط النشر استخدم <code>npm ci</code>، وبعدها <code>npm start</code>. كده النسخة اللي على السيرفر هي نفسها اللي جربتها على جهازك، مش نسخة أحدث من مكتبة اتغيرت فجأة.' },
      { type: 'p', text: 'ملاحظة على سكربت الاختبار: <code>node --test</code> بيدوّر على ملفات باسم <code>*.test.js</code> أو جوه مجلد <code>test</code>. من غير سكربت، أي حد جديد في الفريق هيسأل إزاي بتتجرّب الحاجة. السكربت جزء من التوثيق، وبيوفر سؤال.' },
      { type: 'run', code: 'npm run dev\n# عدّل سطر في app.js وبص على الترمنال\nnpm test' },
      { type: 'check', items: [
        '<code>npm run dev</code> بيعيد التشغيل لما تعدّل ملف مستورد.',
        '<code>npm start</code> بيشغّل من غير مراقبة.',
        'السكربتات مش طويلة ومش محتاجة حفظ.',
        '<code>engines</code> مكتوبة وبتطابق النسخة اللي بتشتغل عليها.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو <code>--watch</code> مش بيعيد التشغيل، اتأكد إن الملف اللي بتعدّله مستورد فعلًا من نقطة التشغيل. الملفات اللي مش في شجرة الاستيراد مش بيتم مراقبتها.' },
      { type: 'cheer', text: 'بقى مشروعك بيتشغّل ويتجرّب بأمر واحد. ده اللي بيخلي التطوير سريع.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'نظّف أوامرك.',
      steps: [
        'ضيف السكربتات التلاتة في <code>package.json</code>.',
        'جرّب <code>npm run dev</code> وعدّل ملف وشوف إعادة التشغيل.',
        'ضيف <code>engines</code> واختبر تحذير النسخة.',
        'ضيف سكربت <code>seed</code> بيشغّل ملف بيضيف بيانات تجريبية.',
      ],
      hint: 'لو <code>--env-file</code> رفض يشتغل، يبقى نسخة Node أقدم من 20.6. حدّثها أو استخدم <code>dotenv/config</code>.',
    },
    next: { title: 'التحقق بـ zod', state: 'open' },
  },

  'express-21': {
    id: 'express-21',
    kicker: 'Express · الدرس 21',
    title: 'التحقق بـ zod',
    lead: 'مخطط واحد للبيانات الداخلة، ورسائل خطأ مفهومة بدل تخمين في الكود.',
    minutes: 14,
    starterCode: `// validators/articles.schema.js
// 1) مخطط للإنشاء
// 2) تحقق من req.body
// 3) رجّع 400 بتفاصيل الأخطاء

// TODO: اكتب المخطط
`,
    blocks: [
      { type: 'p', text: 'لما تسيب البيانات الداخلة من غير تحقق، كل حقل بيبقى مفاجأة: العنوان ممكن يوصل رقم، والجسم ممكن يوصل <code>undefined</code>، والحقل ممكن يبقى فيه ألف حرف. التحقق مش رفاهية، هو الفرق بين API بيرفض الطلب الغلط برسالة واضحة وAPI بيرمي 500 بعدين.' },
      { type: 'p', text: 'zod بيخليك توصف الشكل في مكان واحد: <code>z.object({ title: z.string().min(3) })</code>. بعدها <code>safeParse</code> بترجّع <code>success</code> ومعاها <code>data</code> أو <code>error</code>. الفرق بينها وبين <code>parse</code> إن <code>parse</code> بترمي استثناء، و<code>safeParse</code> بترجّع نتيجة، وده أنسب في الـ middleware عشان ترد 400 بنفسك.' },
      { type: 'code', code: `import { z } from "zod";

export const createArticleSchema = z.object({
  title: z.string().min(3).max(120),
  body: z.string().min(10),
  tags: z.array(z.string()).optional(),
});

// في المسار
const result = createArticleSchema.safeParse(req.body);
if (!result.success) {
  return res.status(400).json({
    error: {
      code: "VALIDATION_FAILED",
      message: "بيانات غير صالحة",
      details: result.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
    },
  });
}
const article = service.create(result.data);`, caption: 'مخطط وتحقق ورد مفهوم' },
      { type: 'p', text: 'لاحظ <code>result.data</code>: ده الكائن بعد التحقق، ومفيهوش أي حقل زيادة عن المخطط. الفايدة إن حد يبعت <code>{ title, body, role: "admin" }</code> مش هيقدر يزرع حقل ما تعرفهوش. التحقق هنا بيحمي من حقن حقول مش مقصودة، مش بس من القيم الغلط.' },
      { type: 'list', items: [
        'المخطط في ملف <code>validators/</code>، ومستخدم في أكتر من مسار لو محتاج.',
        '<code>z.coerce.number()</code> بيحوّل نص الاستعلام لرقم قبل التحقق، مفيد في <code>req.query</code>.',
        '<code>z.email()</code> في zod 4 بيتحقق من البريد، وفي zod 3 كان <code>z.string().email()</code>.',
        'الأخطاء بتيجي في <code>issues</code>، وكل واحدة فيها <code>path</code> و<code>message</code>.',
      ] },
      { type: 'p', text: 'فيه تفصيلة بتفرق: متحطش التحقق جوه الخدمة. الخدمة بتفترض إن البيانات سليمة، والتحقق بيحصل عند الحدود: أول ما الطلب يدخل. السبب إنك لو حطيت التحقق في الخدمة، هتكرره في كل مكان بيستدعيها، وهتلاقي مسار بيتحقق ومسار ناسي.' },
      { type: 'p', text: 'ولو المخطط بقى طويل، افصله في ثوابت: <code>const title = z.string().min(3).max(120)</code> واستخدمها في أكتر من مخطط. التحقق بيكبر مع المشروع، ولما تلاقي نفسك بتكتب نفس الشرط في تلات مخططات، يبقى وقت تفصله.' },
      { type: 'run', code: 'curl -s -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d "{\\"title\\":\\"ab\\"}" | jq\ncurl -s -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d "{\\"title\\":\\"عنوان سليم\\",\\"body\\":\\"نص طويل كفاية\\"}" | jq' },
      { type: 'check', items: [
        'طلب بعنوان قصير رجّع <code>400</code> و<code>VALIDATION_FAILED</code>.',
        'التفاصيل فيها مسار الحقل ورسالته.',
        'حقل زيادة مش موجود في المخطط مش وصل للخدمة.',
        'المخطط مكتوب في ملف لوحده ومستخدم في المسار.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو كل الأخطاء بتطلع برسالة إنجليزي مش مفهومة، عدّلها في المخطط نفسه: <code>z.string().min(3, "العنوان قصير")</code>. رسالة التحقق أول حاجة بيشوفها المستخدم، فمكانها في المخطط.' },
      { type: 'cheer', text: 'بقى الـ API بيرفض الغلط من الباب، برسائل بتفهم. الخدمة بقت بتشتغل على بيانات مضمونة.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'وسّع المخطط.',
      steps: [
        'اعمل مخطط <code>updateArticleSchema</code> بحقول اختيارية.',
        'استخدم <code>z.coerce.number()</code> لمعامل <code>:id</code>.',
        'رجّع 400 بتفاصيل الأخطاء في كل مسار كتابة.',
        'جرّب طلب بحقل زيادة وشوف إنه اتشال.',
      ],
      hint: 'لو <code>safeParse</code> نجح والخدمة رمت خطأ، يبقى التحقق مش مغطي الحقل ده. زوّد الشرط في المخطط مش في الخدمة.',
    },
    next: { title: 'صيغة أخطاء موحدة', state: 'open' },
  },

  'express-22': {
    id: 'express-22',
    kicker: 'Express · الدرس 22',
    title: 'صيغة أخطاء موحدة',
    lead: 'كود خطأ بيفهمه الفرونت، ورسالة بتفهمها الناس، ومعرّف بيربط الاتنين بالسجل.',
    minutes: 12,
    starterCode: `// errors/api-error.js
// 1) كلاس ApiError
// 2) أكواد ثابتة
// 3) استخدامه في الخدمة

// TODO: اكتب الكلاس
`,
    blocks: [
      { type: 'p', text: 'لما كل مسار يرد بشكل مختلف، الفرونت بيكتب عشر حالات خاصة. الشكل الموحّد هو عقد: كل خطأ فيه <code>code</code> و<code>message</code>، وأحيانًا <code>details</code>. الكود بيتقرا بالبرنامج، والرسالة بتتقرا بالبني آدم، والاتنين مش بدل بعض.' },
      { type: 'p', text: 'الرسالة النصية بتتغير، اللغة بتتغير، والصياغة بتتحسن. لو الفرونت بيقارن نص الرسالة عشان يعرف يعمل إيه، أي تعديل في صياغة رسالة هيكسر منطق في مكان تاني. الكود الثابت زي <code>NOT_FOUND</code> أو <code>VALIDATION_FAILED</code> هو اللي بيتقرا بالبرنامج.' },
      { type: 'code', code: `export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static notFound(what = "المورد") {
    return new ApiError(404, "NOT_FOUND", what + " مش موجود");
  }

  static conflict(message) {
    return new ApiError(409, "CONFLICT", message);
  }
}`, caption: 'خطأ واحد بيوصف كل الحالات' },
      { type: 'p', text: 'لما الخدمة ترمي <code>ApiError.notFound("المقال")</code>، معالج الأخطاء المركزي بيقرا <code>status</code> و<code>code</code> ويرد بالشكل اللي اتفقنا عليه، ومعاه <code>requestId</code>. يعني المسار مكتوب فيه سطر واحد، والشكل الموحّد مضمون في كل الأخطاء من غير تكرار.' },
      { type: 'list', items: [
        '<code>VALIDATION_FAILED</code>: البيانات الداخلة مش مطابقة للمخطط.',
        '<code>UNAUTHENTICATED</code>: مفيش توكن أو غلط، والرد <code>401</code>.',
        '<code>FORBIDDEN</code>: معروف مين انت بس مش مسموح، والرد <code>403</code>.',
        '<code>NOT_FOUND</code>: المورد مش موجود.',
        '<code>CONFLICT</code>: تعارض مع حالة موجودة، زي بريد مسجل.',
      ] },
      { type: 'p', text: 'فيه تفصيلة أمنية: متبعتش رسالة الخطأ الأصلية من قاعدة البيانات أو من مكتبة خارجية. رسايل زي <code>duplicate key value violates unique constraint</code> بتكشف أسماء الجداول والأعمدة. حوّل الخطأ لرسالة بتاعتك، واحتفظ بالأصل في السجل بس.' },
      { type: 'p', text: 'وخلي الشكل ثابت في الحالتين: النجاح <code>{ data }</code> والفشل <code>{ error: { code, message } }</code>. لما الفرونت بيعمل <code>if (res.error)</code> مرة واحدة، بيعرف يتعامل مع كل الردود. الحاجة اللي بتكسر الاتفاق ده هي الحالات الخاصة اللي بتتعمل تحت ضغط الوقت.' },
      { type: 'run', code: 'curl -s http://localhost:3000/api/articles/999 | jq\ncurl -s -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d "{}" | jq' },
      { type: 'check', items: [
        'كل الأخطاء بترجع نفس الشكل.',
        'كل خطأ فيه <code>code</code> ثابت مش نص حر.',
        'أخطاء التحقق فيها <code>details</code> بمصفوفة.',
        'مفيش رسالة خطأ من مكتبة أو قاعدة بيانات وصلت للعميل.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'لو الفرونت محتاج يعرض رسالة للمستخدم بالعربي، سيب الرسالة في الرد وخلي الفرونت يستخدمها. الكود للتحكم، والرسالة للعرض. متعملش العكس.' },
      { type: 'cheer', text: 'بقى عندك عقد أخطاء واحد. أي فرونت هيتصل بالـ API ده هيلاقي نفسه عارف يتعامل معاه.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'استبدل الأخطاء اليدوية بالكلاس.',
      steps: [
        'اعمل <code>errors/api-error.js</code> بالكلاس.',
        'استبدل كل <code>res.status(404).json</code> في الخدمات بـ <code>throw</code>.',
        'ضيف <code>details</code> لأخطاء التحقق.',
        'اتأكد إن كل الأخطاء بتمر من معالج واحد.',
      ],
      hint: 'لو الكلاس مش بيوصل لمعالج الأخطاء، اتأكد إنك بترمي <code>throw</code> مش <code>return</code>، وإن الدالة async أو بتتنادى جوه async.',
    },
    next: { title: 'الترقيم والفلترة والترتيب', state: 'open' },
  },

  'express-23': {
    id: 'express-23',
    kicker: 'Express · الدرس 23',
    title: 'الترقيم والفلترة والترتيب',
    lead: 'قايمة كبيرة لازم تتقسم: page وlimit وsort، وكلها بقيم محدودة.',
    minutes: 13,
    starterCode: `// GET /articles?page=1&limit=10&sort=-createdAt
// 1) اقرا القيم
// 2) حدد سقف للـ limit
// 3) رجّع meta

// TODO: اكتب الترقيم
`,
    blocks: [
      { type: 'p', text: 'أي API بيرجّع قايمة هيكبر مع الوقت. لو رجّعت كل العناصر في رد واحد، أول ما البيانات تزيد هيبقى الرد تقيل، والسيرفر بيقضي وقت في تحويل حاجات مش هتتعرض. الترقيم مش تحسين اختياري، هو شرط إن الـ API يفضل شغال.' },
      { type: 'p', text: 'الاتفاق الشائع: <code>page</code> و<code>limit</code> في الاستعلام، والرد فيه <code>data</code> و<code>meta</code>. الميتا بتقول للعميل هو فين وإجمالي كام: <code>{ page, limit, total, pages }</code>. من غير الميتا، الفرونت مش هيعرف يعمل أزرار تنقّل، ومش هيعرف لو خلصت البيانات.' },
      { type: 'code', code: `app.get("/articles", (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);
  const skip = (page - 1) * limit;

  const total = service.count();
  const data = service.list({ skip, take: limit });

  res.json({
    data,
    meta: { page, limit, total, pages: Math.ceil(total / limit) },
  });
});`, caption: 'ترقيم بسقف واضح' },
      { type: 'p', text: 'السقف <code>Math.min(value, 50)</code> هو أهم سطر. من غيره، طلب واحد بـ <code>limit=100000</code> بيسحب كل حاجة من الذاكرة ويحوّلها JSON، ولو ده اتكرر من كذا عميل، السيرفر بيتعب من طلب مش مؤذي في شكله. السقف بيحمي السيرفر من غير ما يحتاج مصادقة.' },
      { type: 'list', items: [
        'الترتيب من قايمة مسموحة: <code>["createdAt", "title"]</code>، ومش من نص حر.',
        'اتجاه الترتيب في الإشارة: <code>?sort=-createdAt</code> تنازلي.',
        'الفلترة على حقول مفهرسة، ومش على أي حقل يجي في بالك.',
        'المجموع <code>total</code> بيتحسب من غير الترقيم، عشان الفرونت يعرف عدد الصفحات.',
      ] },
      { type: 'p', text: 'خطر الترتيب الحر إنه بيتحول لاستعلام في قاعدة البيانات. لو خدت <code>req.query.sort</code> وحطيته على طول، حد يقدر يبعت قيمة تسبب خطأ أو تكشف بيانات. الحل قايمة مسموحة: لو القيمة مش فيها، ارجع للافتراضي بدل ما ترفض الطلب أو تنفّذها.' },
      { type: 'p', text: 'فيه نوع تاني من الترقيم اسمه cursor، بيعتمد على آخر عنصر شفته بدل رقم الصفحة. أنسب للبيانات اللي بتتغير بسرعة، لأن صفحة 2 في الترقيم الرقمي ممكن تعيد عناصر أو تفوّت عناصر لو حاجة اتضافت. ابدأ بالرقمي، ولما تلاحظ المشكلة دي، اتحرك لـ cursor.' },
      { type: 'run', code: 'curl -s "http://localhost:3000/api/articles?page=1&limit=2" | jq ".meta"\ncurl -s "http://localhost:3000/api/articles?limit=100000" | jq ".meta.limit"\ncurl -s "http://localhost:3000/api/articles?sort=-title" | jq ".data | length"' },
      { type: 'check', items: [
        '<code>limit</code> بيترجع لـ 50 لو بعت رقم أكبر.',
        '<code>page</code> أقل من 1 بيرجع لـ 1 مش لصفحة سالبة.',
        '<code>meta</code> فيه <code>total</code> و<code>pages</code> صح.',
        'الترتيب بيقبل قيم من قايمة بس.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو <code>pages</code> طلع <code>0</code> والبيانات موجودة، يبقى بتقسم على <code>limit</code> قبل ما تتأكد إنه رقم. <code>Number("abc")</code> بترجع <code>NaN</code>، والقسمة عليها بتطلع <code>NaN</code>.' },
      { type: 'cheer', text: 'بقى الـ API بيقدر يرجّع ألف عنصر من غير ما يقع، والفرونت عارف يتنقل بينهم.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'وسّع الترقيم بفلترة.',
      steps: [
        'ضيف فلتر <code>?q=</code> بيبحث في العنوان.',
        'ضيف <code>?sort=</code> بقايمة مسموحة واتجاه.',
        'رجّع <code>meta</code> كامل مع كل رد قايمة.',
        'جرّب قيم غلط لكل معامل وسجّل اللي حصل.',
      ],
      hint: 'لو الفلترة والترقيم بيتنفذوا في ترتيب غلط، طبّق الفلترة الأول وبعدين الترقيم، وإلا <code>total</code> هيبقى عدد الصفحة مش عدد النتايج.',
    },
    next: { title: 'رفع الملفات بـ multer', state: 'open' },
  },

  'express-24': {
    id: 'express-24',
    kicker: 'Express · الدرس 24',
    title: 'رفع الملفات بـ multer',
    lead: 'الملفات مش JSON: بتيجي multipart، ولازم حد يقراها ويكتبها بأمان.',
    minutes: 14,
    starterCode: `// uploads/
// 1) multer بتخزين على القرص
// 2) حد للحجم ونوع مسموح
// 3) مسار بيرفع ملف

// TODO: اضبط الرفع
`,
    blocks: [
      { type: 'p', text: 'لما الفورم فيه ملف، الجسم بيبقى <code>multipart/form-data</code> مش JSON. <code>express.json()</code> مش بيفهم الشكل ده، فمحتاج محلل متخصص. <code>multer</code> هو الأشهر في Express، وبيقرا الأجزاء ويحط الملفات في مكان تحدده.' },
      { type: 'p', text: 'الاستخدام الأساسي: <code>upload.single("file")</code> كـ middleware على مسار واحد، وبعدها الملف موجود في <code>req.file</code>. باقي الحقول النصية بتوصل في <code>req.body</code>. لو أكتر من ملف، <code>upload.array("files", 5)</code> بيحطهم في <code>req.files</code>.' },
      { type: 'code', code: `import multer from "multer";
import { randomUUID } from "node:crypto";
import path from "node:path";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, randomUUID() + ext);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ok = ["image/png", "image/jpeg"].includes(file.mimetype);
    if (!ok) return cb(new Error("نوع الملف غير مسموح"));
    cb(null, true);
  },
});

app.post("/uploads", upload.single("file"), (req, res) => {
  res.status(201).json({ data: { name: req.file.filename, size: req.file.size } });
});`, caption: 'تخزين على القرص بحد ونوع مسموح' },
      { type: 'p', text: 'اسم الملف اللي بييجي من العميل (<code>originalname</code>) مش موثوق فيه. ممكن يكون فيه <code>../</code> أو حروف غريبة. عشان كده بنولّد اسم جديد بـ <code>randomUUID</code> ونحتفظ بالامتداد بس. الاسم الأصلي يتحفظ في قاعدة البيانات لو محتاج تعرضه للمستخدم، ومش بيتستخدم كمسار.' },
      { type: 'list', items: [
        '<code>limits.fileSize</code> بيمنع ملفات ضخمة، والخطأ بيبقى <code>MulterError</code> بكود <code>LIMIT_FILE_SIZE</code>.',
        '<code>fileFilter</code> بيرفض النوع، بس النوع اللي بيجي من العميل مش دليل، لازم تتحقق من المحتوى لو ده مهم.',
        'مجلد <code>uploads</code> ميتسجلش في Git، وبيتعمل لوحده في التشغيل.',
        'الملفات المرفوعة بتتقدم بـ <code>express.static</code> على مسار منفصل، ولو خاصة محتاج مسار محمي.',
      ] },
      { type: 'p', text: 'خطأ <code>LIMIT_FILE_SIZE</code> مش بيوصل لمعالج الأخطاء كخطأ HTTP جاهز، فهو هيطلع 500 إلا لو تعاملت معاه. أسهل طريقة: في معالج الأخطاء المركزي، شوف لو <code>err instanceof multer.MulterError</code> ورد <code>400</code> برسالة مفهومة. الحالات دي من أول حاجات بيختبرها أي حد بيجرّب الرفع.' },
      { type: 'p', text: 'لو التخزين على قرص مؤقت أو على خدمة تخزين خارجية، نفس الفكرة بتتغير بس المبدأ ثابت: تحقق من الحجم والنوع والعدد، واسم الملف بيتولد عندك، ومفيش مسار بيتبني من نص جاي من العميل. الملف اللي بياخد مسار من مدخلات المستخدم هو ثغرة بتسمح بالكتابة فوق ملفات تانية.' },
      { type: 'run', code: 'curl -s -X POST http://localhost:3000/uploads -F "file=@/tmp/test.png" | jq\ncurl -s -X POST http://localhost:3000/uploads -F "file=@/tmp/big.bin" | jq' },
      { type: 'check', items: [
        'ملف صورة اترفع ورجع اسم جديد بـ <code>uuid</code>.',
        'ملف أكبر من الحد رجع <code>400</code> مش <code>500</code>.',
        'نوع مش مسموح اترفض قبل ما يتكتب على القرص.',
        'الملف القديم بنفس الاسم مبيتكتبش فوقه، لأن الاسم بيتولد جديد.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو <code>req.file</code> طلع <code>undefined</code>، يبقى اسم الحقل في الفورم مش مطابق للاسم اللي في <code>upload.single("file")</code>. جرّب بـ <code>curl -F "file=@..."</code> الأول قبل ما تشك في الإعدادات.' },
      { type: 'cheer', text: 'بقى الـ API بياخد ملفات بأمان. الباب السادس خلص، واللي جاي المصادقة.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'ارفع ملفات وارفضها.',
      steps: [
        'اعمل مسار رفع بحد 1 ميجا ونوعين مسموحين.',
        'جرّب ملف كبير وملف بنوع غلط وسجّل الأكواد.',
        'اعمل مجلد <code>uploads</code> لوحده في التشغيل.',
        'قدّم الملفات على مسار <code>/files</code> واختبر الوصول.',
      ],
      hint: 'لو الرفع بيرجع 500، اطبع نوع الخطأ: <code>MulterError</code> حالاتها ليها أكواد زي <code>LIMIT_FILE_SIZE</code>، وكلها بتتحول لـ 400.',
    },
    next: { title: 'bcrypt: تجزئة كلمات المرور', state: 'open' },
  },
};
