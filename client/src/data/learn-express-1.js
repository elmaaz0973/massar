// شروح دروس Express: الدروس 1 لحد 12.
// المعيار زي قسم Node: كود حقيقي، وشرح بيقول ليه مش إيه بس، والبداية سقالة مش الحل.

export const expressBodies1 = {
  'express-1': {
    id: 'express-1',
    kicker: 'Express · الدرس 1',
    title: 'إيه هو Express وليه بنستخدمه',
    lead: 'Express إطار صغير فوق Node بيحوّل السيرفر من شروط if على المسار لتنظيم واضح: مسارات وطبقات.',
    minutes: 10,
    starterCode: `// server.js
// 1) ثبّت express في مشروع جديد
// 2) اكتب سيرفر بيرد على /health بـ JSON
// 3) شغّله واختبره بـ curl

// TODO: ابدأ من هنا
`,
    blocks: [
      { type: 'p', text: 'في قسم Node بنيت سيرفر بـ <code>http.createServer</code>، وكنت بتقرا <code>req.url</code> و<code>req.method</code> بنفسك وتقارنهم بشروط <code>if</code>، وتجمع جسم الطلب قطعة قطعة، وتكتب الرؤوس بإيدك. الشغل ده مطلوب في كل سيرفر، وكتابته من الأول كل مرة بتضيّع وقت وبتفتح باب للأخطاء.' },
      { type: 'p', text: 'Express مش سيرفر جديد، هو طبقة فوق سيرفر Node. جواه <code>app.listen</code> بتنادي <code>http.createServer(app)</code> وتمرّر <code>app</code> نفسها كدالة بتستقبل <code>(req, res)</code>. يعني كل اللي اتعلمته في Node لسه شغال: الـ event loop، والمنافذ، والرؤوس، وكود الحالة. Express بس رتّب الحاجات المتكررة اللي حواليهم.' },
      { type: 'p', text: 'اللي بيقدمه بالظبط: توجيه مبني على المسار والـ method بدل شروط if متشابكة، وسلسلة دوال بتعدّي عليها كل طلب بالترتيب (middleware)، ومساعدات على <code>req</code> و<code>res</code> زي <code>res.json</code> و<code>req.params</code>، وراوتر تقدر تركّبه جوه راوتر تاني. واللي مش بيقدمه: مفيش قاعدة بيانات، مفيش تحقق من البيانات، مفيش مصادقة، ومفيش محرك قوالب جواه. دي كلها حاجات بتضيفها بنفسك على قد ما تحتاج.' },
      { type: 'list', items: [
        'توجيه: <code>app.get</code> و<code>app.post</code> وأسماء مسارات فيها معاملات زي <code>/articles/:id</code>.',
        'middleware: دوال بتعدّي على الطلب واحدة ورا التانية، وكلها بتشوف نفس <code>req</code> و<code>res</code>.',
        'مساعدات الرد: <code>res.status</code> و<code>res.json</code> و<code>res.sendFile</code> و<code>res.redirect</code>.',
        'راوترات: كل مجموعة مسارات في ملف لوحدها، وتتركّب على مسار أساسي.',
        'مكتبات جاهزة لأي حاجة تقريبًا: CORS، تحقق، رفع ملفات، أمان، سجلات.',
      ] },
      { type: 'code', code: `// من غير Express: كل حاجة بإيدك
import http from "node:http";
http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
    return;
  }
  res.writeHead(404).end();
}).listen(3000);

// مع Express: نفس السلوك، تنظيم أوضح
import express from "express";
const app = express();
app.get("/health", (req, res) => res.json({ ok: true }));
app.use((req, res) => res.status(404).end());
app.listen(3000);`, caption: 'نفس السيرفر، الفرق في التنظيم' },
      { type: 'p', text: 'بص على النسختين: الأولى بتقارن النص بنفسك وبتكتب الرؤوس، والتانية بتقول نيّتك بس. الفرق مش إن Express أسرع ولا أقوى، الفرق إن الكود بيوصف المسارات بوضوح، ولما المشروع يكبر هتقدر تقسّمه ملفات بدل ما تفضل تزوّد شروط جوه شرط.' },
      { type: 'p', text: 'الإصدار اللي الكورس ده ماشي عليه هو Express 5. آخر إصدار وقت كتابة الدرس 5.3.0، و<code>npm i express</code> بيجيب 5 مش 4. أغلب الشروحات اللي على النت لسه على Express 4، فلو لقيت كود من شرح قديم مش شغال عندك، الاحتمال الأول إنه مكتوب للإصدار القديم مش إنك غلطت.' },
      { type: 'list', items: [
        'الأخطاء اللي بتحصل جوه دالة async بتوصل لمعالج الأخطاء لوحدها في 5، وفي 4 كانت بتضيع إلا لو عملت catch بنفسك.',
        'الوايلدكارد لازم يكون ليه اسم: <code>/*splat</code> بدل <code>/*</code>.',
        '<code>req.body</code> بيرجع <code>undefined</code> لو مفيش محلل جسم، مش كائن فاضي.',
        '<code>req.query</code> بقى getter مش خاصية بتتكتب، والمحلل الافتراضي بقى simple مش extended.',
      ] },
      { type: 'run', code: 'npm init -y\nnpm i express\nnpm ls express' },
      { type: 'check', items: [
        'المجلد فيه <code>package.json</code> و<code>node_modules</code>.',
        '<code>npm ls express</code> طلع رقم بيبدأ بـ <code>5.</code>.',
        'فهمت الفرق بين Express و<code>http</code> في جملة واحدة تقولها لنفسك.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو الشرح اللي بتقراه فيه <code>app.del</code> أو <code>res.send(200)</code> أو <code>res.json(obj, 201)</code>، فده كود Express قديم. في 5: <code>app.delete</code>، و<code>res.sendStatus(200)</code>، و<code>res.status(201).json(obj)</code>.' },
      { type: 'cheer', text: 'فهمت Express كطبقة مش كسيرفر. من هنا لآخر القسم هتبني API كامل بإيدك.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'ثبّت Express وشوف الفرق بعينك.',
      steps: [
        'اعمل مجلد جديد وشغّل <code>npm init -y</code>.',
        'ثبّت express وتأكد من الإصدار بـ <code>npm ls express</code>.',
        'اكتب سيرفر صغير بـ <code>http</code> يرد على <code>/health</code>، وشغّله واختبره.',
        'اكتب نفس السيرفر بـ Express وقارن عدد الأسطر.',
      ],
      hint: 'لو <code>npm ls express</code> طلع فاضي، يبقى التثبيت تم في مجلد تاني. اتأكد بـ <code>pwd</code> قبل التثبيت.',
    },
    next: { title: 'إنشاء أول سيرفر Express', state: 'open' },
  },

  'express-2': {
    id: 'express-2',
    kicker: 'Express · الدرس 2',
    title: 'إنشاء أول سيرفر Express',
    lead: 'من مجلد فاضي لسيرفر بيرد على المنفذ: المشروع، التثبيت، الملف، التشغيل.',
    minutes: 12,
    starterCode: `// server.js
// 1) اعمل app
// 2) اسمع على المنفذ من البيئة أو 3000
// 3) اطبع رابط التشغيل بعد ما يبدأ

// TODO: اكتب السيرفر
`,
    blocks: [
      { type: 'p', text: 'الخطوات أربعة: مشروع، تثبيت، ملف سيرفر، تشغيل. أول حاجة <code>npm init -y</code> عشان يتعمل <code>package.json</code>، وبعده <code>npm i express</code>. من هنا كل حاجة جوه المشروع ده بقت معروفة لـ Node.' },
      { type: 'p', text: 'قبل ما تكتب سطر، اختار نظام الوحدات. لو <code>package.json</code> فيه <code>"type": "module"</code> هتكتب <code>import</code>، ولو مش موجود هتكتب <code>require</code>. اختيار واحد وامشي عليه، لأن الخلط بينهم هو أشهر سبب لخطأ <code>Cannot use import statement outside a module</code>. القسم كله مكتوب بـ ESM.' },
      { type: 'p', text: 'فيه تفصيلة في <code>app.listen</code> اتغيرت في Express 5: الـ callback بتاعها بيستقبل خطأ لو السيرفر فشل في الاستماع، زي منفذ مشغول. في Express 4 كان الخطأ بيترمي وممكن يقفل العملية من غير رسالة واضحة. عشان كده الكود الصح بيستقبل الوسيط ويشوفه.' },
      { type: 'code', code: `import express from "express";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get("/", (req, res) => res.send("سيرفر شغال"));

const server = app.listen(PORT, (error) => {
  if (error) {
    console.error("فشل التشغيل:", error.code || error.message);
    process.exitCode = 1;
    return;
  }
  console.log("http://localhost:" + PORT);
});

// server هو نفس الكائن اللي http.createServer بيرجعه
console.log("نوع السيرفر:", server.constructor.name);`, caption: 'server.js كامل' },
      { type: 'p', text: '<code>app.listen</code> بترجّع كائن <code>http.Server</code> العادي، وده اللي بيخليك تقدر تقفله بـ <code>server.close()</code> في الدرس الأخير من القسم. و<code>app.listen(PORT)</code> من غير عنوان بيسمع على كل الواجهات، يعني أي جهاز على الشبكة يوصله؛ ولو عايزه محلي بس اكتب <code>app.listen(PORT, "127.0.0.1")</code>. جوه Docker لازم تسمع على <code>0.0.0.0</code> وإلا الحاوية مش هتوصّل الطلبات.' },
      { type: 'p', text: 'المنفذ 3000 شائع لدرجة إنك هتلاقيه مشغول كتير. عشان كده بنقراه من <code>process.env.PORT</code> الأول وبعدين نرجع لـ 3000، و<code>Number()</code> موجودة عشان متغيرات البيئة دايمًا نصوص: من غيرها <code>"3000"</code> مش رقم، و<code>listen</code> هتتعامل معاه كنص.' },
      { type: 'list', items: [
        '<code>EADDRINUSE</code>: المنفذ مستخدم. غيّر الرقم أو اقفل العملية القديمة.',
        '<code>Cannot find package express</code>: التثبيت اتعمل في مجلد تاني، أو محتاج <code>npm i</code> بعد نسخ المشروع.',
        '<code>ERR_MODULE_NOT_FOUND</code>: مسار ملف غلط، أو نسيت <code>.js</code> في الاستيراد.',
        '<code>EACCES</code>: بتحاول تسمع على منفذ محجوز زي 80 من غير صلاحية.',
      ] },
      { type: 'run', code: 'node server.js\n# في ترمنال تاني\ncurl -i http://localhost:3000' },
      { type: 'p', text: 'الرد اللي رجع من <code>curl -i</code> فيه سطر الحالة والرؤوس قبل الجسم. هتلاقي <code>Content-Type: text/html; charset=utf-8</code>، لأن <code>res.send</code> مع نص بيحط النوع ده تلقائيًا. وهتلاقي <code>ETag</code>، وده Express بيضيفه لوحده عشان يساعد المتصفح يعرف إن الصفحة متغيرتش.' },
      { type: 'check', items: [
        '<code>node server.js</code> طبع رابط التشغيل من غير أي خطأ.',
        '<code>curl -i</code> رجّع <code>HTTP/1.1 200 OK</code> والجسم فيه رسالتك.',
        'غيّرت <code>PORT</code> لرقم تاني وشغّلت، والرابط اتغير معاك.',
        'شغّلت نسختين على نفس المنفذ وشفت <code>EADDRINUSE</code> بيوصل للcallback.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'لو المتصفح فتح الصفحة بس الرد مش اللي متوقعه، شوف الترمنال الأول: Express ما بيطبعش الطلبات لوحده، فغياب السجل مش معناه إن الطلب موصلش. هتشوف السجلات دي في درس morgan.' },
      { type: 'cheer', text: 'بقى عندك سيرفر Express شغال على جهازك. ده أساس كل حاجة جاية.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'شغّل السيرفر واكسر حاجتين عن قصد.',
      steps: [
        'اعمل <code>package.json</code> بـ <code>"type": "module"</code> وثبّت express.',
        'اكتب السيرفر بالـ callback اللي بيستقبل الخطأ.',
        'شغّله، وبعدين شغّل نسخة تانية على نفس المنفذ وسجّل اللي حصل.',
        'اقرا المنفذ من متغير بيئة وغيّره لـ 4000 وجرّب.',
      ],
      hint: 'لو الـ callback مش بيستقبل الخطأ، يبقى عندك Express 4. اتأكد بـ <code>npm ls express</code>.',
    },
    next: { title: 'أول route ورد JSON', state: 'open' },
  },

  'express-3': {
    id: 'express-3',
    kicker: 'Express · الدرس 3',
    title: 'أول route ورد JSON',
    lead: 'المسار بيحدد مين يرد، والرد نفسه ليه أدوات: send و json و status.',
    minutes: 12,
    starterCode: `// app.js
// 1) اعمل مسار /health بيرد { ok: true }
// 2) اعمل مسار بيرد بكود 201
// 3) اعمل مسار بيرد 204 من غير جسم

// TODO: اكتب المسارات
`,
    blocks: [
      { type: 'p', text: 'المسار (route) بيتكوّن من تلاتة: الـ method، والنص بتاع المسار، ودالة بتستقبل <code>(req, res)</code>. <code>app.get("/health", handler)</code> معناها: لما يجي طلب GET على <code>/health</code> بالظبط، نفّذ الدالة دي. أي method تانية على نفس المسار مش هتدخل هنا.' },
      { type: 'p', text: 'جوّه الدالة عندك <code>req</code> فيه كل حاجة عن الطلب، و<code>res</code> فيها أدوات الرد. الفرق بين <code>res.send</code> و<code>res.json</code> مش شكلي: <code>res.send</code> لو خدت نص بيحط <code>text/html</code>، ولو خدت كائن بيحوّله JSON ويحط النوع الصح. <code>res.json</code> بيقول النية صريحة ويحط <code>application/json</code> دايمًا، وده اللي بتستخدمه في API.' },
      { type: 'p', text: 'كود الحالة جزء من الرد مش زينة. <code>res.status(201)</code> بتحدد الكود وبترجّع نفس <code>res</code> عشان تكمّل عليها بـ <code>.json()</code>. ولو الرد مش فيه جسم خالص، زي الحذف الناجح، استخدم <code>res.sendStatus(204)</code> أو <code>res.status(204).end()</code>.' },
      { type: 'list', items: [
        'رد واحد لكل طلب. لو بعتّ رد وبعدين حاولت ترد تاني هتاخد <code>ERR_HTTP_HEADERS_SENT</code>.',
        'الرؤوس بتتبعت قبل الجسم، فمينفعش تغيّر كود الحالة بعد ما بدأت تكتب الجسم.',
        '<code>res.end()</code> بيقفل الرد من غير جسم، ومناسب لما مفيش محتوى تقوله.',
        '<code>res.redirect(302, "/login")</code> ترتيب المعاملات في 5 هو الكود الأول بعدين المسار.',
      ] },
      { type: 'code', code: `app.get("/health", (req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

app.get("/articles", (req, res) => {
  res.json({ data: [] });
});

app.post("/articles", (req, res) => {
  const created = { id: 1, title: "أول مقال" };
  res.status(201).json({ data: created });
});

app.delete("/articles/1", (req, res) => {
  res.status(204).end();
});`, caption: 'أربع أنماط رد بتقابلك في كل API' },
      { type: 'p', text: 'فيه حالات رد تانية لازم تعرفها من الأول: <code>res.sendFile</code> بيبعت ملف من القرص ومساره لازم يكون مطلق أو تحدد <code>root</code>؛ و<code>res.render</code> بيستخدم محرك قوالب زي EJS عشان يبني HTML، ومش هيشتغل غير لما تحدّد <code>app.set("view engine", "ejs")</code> وتثبّت المحرك. الـ API اللي بنبنيه مش محتاجهم، بس متتفاجئ لما تشوفهم في كود غيرك.' },
      { type: 'p', text: 'شكل الرد مهم بقدر الكود نفسه. اختار شكل واحد وامشي عليه: <code>{ data }</code> للنجاح و<code>{ error }</code> للفشل. لما الفرونت يعرف إن كل نجاح جوه <code>data</code>، بيكتب سطر واحد يقرا بيه كل الردود، ومش هيفضل يسأل مع كل endpoint الشكل إيه.' },
      { type: 'run', code: 'curl -i http://localhost:3000/health\ncurl -s http://localhost:3000/health | jq\ncurl -o /dev/null -s -w "%{http_code}\\n" -X DELETE http://localhost:3000/articles/1' },
      { type: 'check', items: [
        '<code>/health</code> رجّع <code>200</code> و<code>Content-Type: application/json</code>.',
        '<code>POST /articles</code> رجّع <code>201</code> والجسم فيه <code>data</code>.',
        '<code>DELETE</code> رجّع <code>204</code> ومن غير جسم خالص.',
        'لو ناديت <code>res.json</code> مرتين في نفس المسار، شفت الخطأ بنفسك وفهمت سببه.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'أشهر خطأ في أول API: <code>res.json(...)</code> جوه <code>if</code> وبعده كود بيكمّل ويكتب رد تاني. الحل إنك تعمل <code>return res.status(400).json(...)</code> عشان الدالة تقف عند الرد.' },
      { type: 'cheer', text: 'بقى عندك مسارات وردود بأكواد صح. ده أول API حقيقي، ولو صغير.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'جرّب أنواع الردود كلها على مسار واحد.',
      steps: [
        'ضيف مسار <code>GET /ping</code> يرد <code>{ pong: true }</code> بـ <code>res.json</code>.',
        'ضيف <code>POST /echo</code> يرد نفس الجسم اللي استقبله بكود <code>201</code>.',
        'ضيف مسار بيرد <code>204</code> ومن غير جسم، وتأكد بـ <code>curl -i</code> إن مفيش جسم.',
        'غيّر <code>res.json</code> لـ <code>res.send</code> في مسار واحد وقارن <code>Content-Type</code>.',
      ],
      hint: '<code>POST /echo</code> مش هيشتغل غير لما تضيف محلل جسم. لو <code>req.body</code> طلع <code>undefined</code>، ده الدرس 11 اللي جاي.',
    },
    next: { title: 'هيكل مشروع Express', state: 'open' },
  },

  'express-4': {
    id: 'express-4',
    kicker: 'Express · الدرس 4',
    title: 'هيكل مشروع Express',
    lead: 'ليه بنفصل app عن server: عشان التطبيق يتختبر ويتشغّل من غير منفذ.',
    minutes: 11,
    starterCode: `// app.js و server.js
// 1) app.js يبني التطبيق ويصدّره
// 2) server.js يستورد app ويسمع

// TODO: اكتب الملفين
`,
    blocks: [
      { type: 'p', text: 'أول مشروع بيكتب كل حاجة في ملف واحد: <code>const app = express()</code> وبعده المسارات وبعده <code>app.listen</code>. ده شغال، وبيتحوّل لمشكلة أول ما تحاول تختبره. السبب إن الاستيراد بيبدأ السيرفر، والاختبار مش عايز منفذ ولا سيرفر شغال.' },
      { type: 'p', text: 'الحل فصل مسؤوليتين: ملف بيبني التطبيق ويسلّمه جاهز، وملف بيشغّله على منفذ. <code>app.js</code> بيعمل <code>export default app</code> ومن غير <code>listen</code> خالص. <code>server.js</code> بيستورد <code>app</code> وبيسمع. الاختبار بيستورد <code>app.js</code> مباشرة، والإنتاج بيستورد <code>server.js</code>.' },
      { type: 'code', code: `// src/app.js
import express from "express";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

export default app;

// src/server.js
import app from "./app.js";

const PORT = Number(process.env.PORT) || 3000;
const server = app.listen(PORT, (error) => {
  if (error) {
    console.error("فشل التشغيل:", error.code || error.message);
    process.exitCode = 1;
    return;
  }
  console.log("http://localhost:" + PORT);
});

export default server;`, caption: 'الفصل بين بناء التطبيق وتشغيله' },
      { type: 'p', text: 'الفايدة التانية إن نفس <code>app</code> يشتغل في أكتر من بيئة. مكتبة الاختبار <code>supertest</code> بتاخد <code>app</code> كدالة وبتنده عليها من غير شبكة ولا منفذ، فاختباراتك بتبقى سريعة ومستقلة. وفي بيئات serverless مفيش <code>listen</code> أصلًا، السيرفر بيستقبل الطلب ويبعت الـ handler.' },
      { type: 'list', items: [
        '<code>src/app.js</code>: كل الإعداد والمسارات، ومفيش فيه <code>listen</code>.',
        '<code>src/server.js</code>: المنفذ والتشغيل والإيقاف النظيف.',
        '<code>src/routes/</code>: ملفات الراوترات، وبتتركّب على <code>app</code> في <code>app.js</code>.',
        '<code>.env</code> و<code>.env.example</code>: الإعدادات، والدرس 17 بيفصلهم.',
      ] },
      { type: 'p', text: 'ملاحظة على التسمية: ناس بتسمي ملف التشغيل <code>index.js</code> وناس <code>server.js</code>. الاسم مش مهم، المهم إن الملف اللي بيعمل <code>listen</code> يكون واحد ومعروف، وكل باقي الملفات تستورد <code>app</code> من <code>app.js</code> مش العكس. لو لقيت <code>listen</code> في أكتر من ملف، يبقى فيه لخبطة هتظهر كخطأ منفذ مشغول أو سيرفرين شغالين.' },
      { type: 'p', text: 'تفصيلة صغيرة بس بتوفر وقت: في ESM لازم تكتب امتداد الملف في الاستيراد، <code>import app from "./app.js"</code> مش <code>"./app"</code>. ولو الملف جوه مجلد وفيه <code>package.json</code> بيحدد <code>type</code> تاني، لازم تتعامل معاه على أساسه. الاستيراد الدائري (ملفين بيستوردوا بعض) هو أشهر سبب لخطأ <code>Cannot access before initialization</code> في الهيكل ده.' },
      { type: 'run', code: 'node src/server.js\ncurl -i http://localhost:3000/health\n# وفي الاختبارات بعدين\nnode --test' },
      { type: 'check', items: [
        '<code>app.js</code> مفيش فيه <code>listen</code> ولا كلمة <code>PORT</code>.',
        '<code>server.js</code> هو الملف الوحيد اللي بيشغّل السيرفر.',
        'تقدر تشرح في سطر ليه الفصل ده بيسهّل الاختبار.',
        'لو حذفت <code>server.js</code>، باقي المشروع لسه صالح للاستيراد.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'متخليش <code>app.js</code> يستورد حاجة من <code>server.js</code>. الاتجاه دايمًا من التشغيل للتطبيق، مش العكس، وإلا هتحصل حلقة استيراد.' },
      { type: 'cheer', text: 'المشروع بقى ليه هيكل. من هنا كل ملف هتعمله هيعرف مكانه.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اقسم مشروعك ملفين.',
      steps: [
        'انقل كل المسارات من <code>server.js</code> لـ <code>app.js</code> وصدّر <code>app</code>.',
        'خلي <code>server.js</code> يستورد <code>app</code> ويسمع على المنفذ.',
        'استورد <code>app</code> في ملف تجربة صغير واطبع نوعه من غير ما تشغّل السيرفر.',
        'شغّل <code>server.js</code> وتأكد إن كل المسارات لسه بترد.',
      ],
      hint: 'لو ظهر <code>ERR_MODULE_NOT_FOUND</code>، راجع امتداد <code>.js</code> في سطر الاستيراد.',
    },
    next: { title: 'مسارات GET، POST', state: 'open' },
  },

  'express-5': {
    id: 'express-5',
    kicker: 'Express · الدرس 5',
    title: 'مسارات GET، POST',
    lead: 'GET بيقرا، POST بيضيف، والفرق بينهم مش في المسار بس في الجسم كمان.',
    minutes: 13,
    starterCode: `// app.js
// 1) GET /articles يرجّع مصفوفة
// 2) POST /articles يضيف عنصر ويرجّع 201
// 3) فعّل express.json قبل المسارات

// TODO: اكتب المسارات
`,
    blocks: [
      { type: 'p', text: 'كل method في HTTP ليها دالة بنفس الاسم في Express: <code>app.get</code> و<code>app.post</code> و<code>app.put</code> و<code>app.patch</code> و<code>app.delete</code>. وفيه <code>app.all</code> اللي بيشتغل مع أي method، وبتستخدمه نادرًا لما يكون عندك شغل مشترك على مسار معين. الفكرة إن المسار الواحد ممكن يكون ليه أكتر من دالة، واحدة لكل method.' },
      { type: 'p', text: 'الفرق العملي بين GET وPOST: الأول بيطلب قراءة، والتاني بيبعت بيانات في جسم الطلب. الجسم ده مش بيتقرا لوحده. لازم تضيف <code>app.use(express.json())</code> قبل المسارات، وإلا <code>req.body</code> هيرجع <code>undefined</code> في Express 5. في Express 4 كان بيرجع كائن فاضي، والفرق ده بيخلي كود قديم يبان شغال وهو مش شغال.' },
      { type: 'p', text: 'لما تضيف مورد جديد، الكود الصح <code>201 Created</code> مش <code>200</code>، ومعاه رأس <code>Location</code> فيه مسار المورد الجديد. ده مش شكليات: العميل بيعرف من الكود إن فيه حاجة اتعملت، ومن الرأس يعرف يقراها منين من غير ما يخمّن.' },
      { type: 'code', code: `app.use(express.json());

const articles = [{ id: 1, title: "أول مقال" }];

app.get("/articles", (req, res) => {
  res.json({ data: articles });
});

app.post("/articles", (req, res) => {
  const { title } = req.body ?? {};
  if (!title) return res.status(400).json({ error: "العنوان مطلوب" });

  const article = { id: articles.length + 1, title };
  articles.push(article);
  res.status(201).location("/articles/" + article.id).json({ data: article });
});`, caption: 'قراءة وإضافة على نفس المسار' },
      { type: 'p', text: 'لاحظ <code>req.body ?? {}</code>: لو حد بعت طلب من غير جسم خالص، <code>req.body</code> هيكون <code>undefined</code>، والتفكيك من <code>undefined</code> بيرمي خطأ. السطر ده بيمنع خطأ 500 بسبب طلب ناقص، ويرجّعه 400 مفهوم بدل ما السيرفر يقع.' },
      { type: 'p', text: 'لو المسار الواحد ليه أكتر من method، فيه صيغة بتجمعهم: <code>app.route("/articles").get(...).post(...)</code>. الفايدة إن المسار مكتوب مرة واحدة، ومش هتغلط في نسخة منهم. وفي الراوترات اللي جاية هتستخدم الشكل ده كتير.' },
      { type: 'list', items: [
        '<code>GET</code> مينفعش يغيّر بيانات. لو غير، أي زائر أو كاش أو متصفح بيعيد الطلب هيكرر التغيير.',
        '<code>POST</code> مش idempotent: لو اتبعت مرتين بيتعمل عنصرين. لو ده مش مقصود، محتاج مفتاح منع تكرار.',
        'اسم المسار جمع: <code>/articles</code> مش <code>/article</code>، لأنه بيرجّع مجموعة.',
        'الجسم بيرجع في الرد بنفس الشكل اللي استقبلته، عشان العميل يتأكد إن اللي اتحفظ هو اللي بعته.',
      ] },
      { type: 'p', text: 'فيه تفصيلة بتفرق في التصميم: نفس المسار <code>/articles</code> ليه GET وPOST، وده صح ومقصود. المسار بيعبّر عن المورد، والـ method بتعبّر عن الفعل. عشان كده مفيش <code>/getArticles</code> ولا <code>/createArticle</code>، لأن الفعل موجود أصلًا في الطلب نفسه.' },
      { type: 'run', code: 'curl -s http://localhost:3000/articles | jq\ncurl -i -X POST http://localhost:3000/articles -H "Content-Type: application/json" -d "{\\"title\\": \\"مقال جديد\\"}"\ncurl -i -X POST http://localhost:3000/articles -H "Content-Type: application/json" -d "{}"' },
      { type: 'check', items: [
        '<code>GET /articles</code> بيرجّع المصفوفة جوه <code>data</code>.',
        '<code>POST</code> بيرجّع <code>201</code> ورأس <code>Location: /articles/2</code>.',
        '<code>POST</code> بجسم فاضي بيرجّع <code>400</code> والرسالة مفهومة.',
        'لو شلت <code>express.json</code>، شفت <code>400</code> بدل <code>500</code> بسبب <code>?? {}</code>.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو بعت POST من غير <code>Content-Type: application/json</code>، <code>express.json</code> بيسيب الجسم فاضي ومش بيشتكي. الرد هيبقى <code>400</code> والسبب مش واضح، فاتأكد من الرأس الأول قبل ما تدوّر في الكود.' },
      { type: 'cheer', text: 'بقى عندك مورد بيتقرا وبيتضاف. ده نصف أي API هتعمله.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'كمّل المورد بأفعال تانية.',
      steps: [
        'ضيف <code>PATCH /articles/:id</code> بيعدّل العنوان.',
        'ضيف <code>DELETE /articles/:id</code> بيرجّع <code>204</code>.',
        'ضيف <code>app.route</code> على <code>/articles</code> يجمع GET وPOST في سطر واحد.',
        'اختبر الأربعة بـ curl وسجّل كود الحالة لكل واحد.',
      ],
      hint: 'لو <code>req.body</code> <code>undefined</code> مع إنك بعت جسم، راجع ترتيب <code>app.use(express.json())</code>: لازم يكون قبل المسارات.',
    },
    next: { title: 'معاملات المسار والاستعلام', state: 'open' },
  },

  'express-6': {
    id: 'express-6',
    kicker: 'Express · الدرس 6',
    title: 'معاملات المسار والاستعلام',
    lead: 'المعامل بيعرّف مورد معين، والاستعلام بيفلتر مجموعة. الاتنين نصوص دايمًا.',
    minutes: 13,
    starterCode: `// app.js
// 1) مسار /articles/:id
// 2) مسار /articles مع فلترة بـ ?tag=
// 3) اطبع الاتنين في كل طلب

// TODO: اكتب المسارات
`,
    blocks: [
      { type: 'p', text: 'لما تكتب <code>/articles/:id</code>، الجزء اللي بعد النقطتين بقى متغير. طلب على <code>/articles/42</code> هيوصلك <code>req.params.id === "42"</code>. تقدر تحط أكتر من معامل في نفس المسار: <code>/users/:userId/articles/:articleId</code>، وكل واحد بيوصل في <code>req.params</code> بنفس الاسم.' },
      { type: 'p', text: 'المعاملات دايمًا نصوص، حتى لو بعت رقم. <code>"42"</code> مش <code>42</code>، ولو قارنتها برقم بـ <code>===</code> المقارنة هتفشل. التحويل والتحقق مسؤوليتك: <code>Number(req.params.id)</code>، ولو الناتج <code>NaN</code> يبقى الطلب غلط ومكانه <code>400</code> مش <code>500</code>.' },
      { type: 'p', text: '<code>req.query</code> هو اللي بعد علامة الاستفهام. <code>/articles?tag=node&amp;page=2</code> بيوصلك كائن فيه <code>{ tag: "node", page: "2" }</code>. لو نفس المفتاح اتكرر <code>?tag=node&amp;tag=react</code> بتاخد مصفوفة. وفي Express 5 المحلل الافتراضي بقى simple، يعني المفاتيح المتداخلة زي <code>?filter[tag]=node</code> مش بتتحوّل لكائن، بتيجي كنص مفتاحه <code>filter[tag]</code>.' },
      { type: 'list', items: [
        'المعامل يوصف مورد واحد: <code>/articles/42</code>.',
        'الاستعلام يفلتر أو يرتب مجموعة: <code>/articles?tag=node&amp;sort=new</code>.',
        'لو حاجة مش جزء من هوية المورد، مكانها في الاستعلام مش في المسار.',
        'المعامل بيدخل في التوجيه، والاستعلام لا: مسارين مختلفين بيتقروا كأنهم موردين مختلفين.',
      ] },
      { type: 'code', code: `app.get("/articles/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "معرّف غير صالح" });
  }
  res.json({ data: { id } });
});

app.get("/articles", (req, res) => {
  const { tag, page = "1", limit = "10" } = req.query;
  const take = Math.min(Number(limit) || 10, 50);
  const skip = (Math.max(Number(page) || 1, 1) - 1) * take;
  res.json({ data: [], meta: { tag: tag ?? null, take, skip } });
});`, caption: 'معامل ومسارات مع فلترة' },
      { type: 'p', text: 'في Express 5 فيه تغييرات في صيغة المسارات لازم تعرفها عشان متحاولش تستخدم حاجة اتشالت: المعامل الاختياري بقى بأقواس معقوفة <code>/files/:name{.:ext}</code> بدل علامة الاستفهام، والوايلدكارد لازم يكون ليه اسم <code>/*splat</code> بدل <code>/*</code>، ولو عايزه يشمل الجذر <code>/{*splat}</code>. وأي معامل مش متطابق بيتشال من <code>req.params</code> خالص بدل ما يرجع نص فاضي.' },
      { type: 'p', text: 'لما تيجي تصمم مسار، اسأل نفسك: ده مورد واحد ولا مجموعة متفلترة؟ لو الإجابة مجموعة، المعاملات مكانها في الاستعلام. الخطأ الشائع إنك تعمل <code>/articles/tag/:tag</code>، وبعدها تحتاج تجمع فلترين فتبقى مضطر تعمل مسار لكل تركيبة.' },
      { type: 'run', code: 'curl -s "http://localhost:3000/articles/7" | jq\ncurl -s "http://localhost:3000/articles?tag=node&page=2&limit=5" | jq\ncurl -i "http://localhost:3000/articles/abc"' },
      { type: 'check', items: [
        '<code>/articles/7</code> رجّع <code>id</code> رقم مش نص.',
        '<code>/articles/abc</code> رجّع <code>400</code> والرسالة بتقول المعرّف غير صالح.',
        'الفلترة والترقيم وصلوا في <code>meta</code> بالقيم اللي بعتها.',
        'لو بعت <code>?tag=a&amp;tag=b</code> شفت المصفوفة في <code>req.query</code>.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'متعملش <code>Number(req.query.limit)</code> وتستخدمها على طول. لو المستخدم بعت <code>?limit=100000</code> هتجيب كل حاجة وتضرب السيرفر. حدد سقف زي <code>Math.min(value, 50)</code> في كل مرة.' },
      { type: 'cheer', text: 'بقى المسار بيوصف مورد، والاستعلام بيفلتر. الفرق ده هو أساس تصميم REST.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اختبر حدود المعاملات.',
      steps: [
        'اعمل مسار <code>/articles/:id</code> واطبع نوع <code>req.params.id</code> بـ <code>typeof</code>.',
        'جرّب <code>/articles/0</code> و<code>/articles/abc</code> و<code>/articles/-1</code>.',
        'ضيف فلتر <code>?q=</code> بيبحث في العنوان.',
        'ضيف سقف للـ <code>limit</code> وجرّب طلب بـ <code>100000</code>.',
      ],
      hint: 'لو محتاج تشوف الكائن كامل، استخدم <code>res.json({ params: req.params, query: req.query })</code> مؤقتًا وشيله بعدين.',
    },
    next: { title: 'express.Router وملفات المسارات', state: 'open' },
  },

  'express-7': {
    id: 'express-7',
    kicker: 'Express · الدرس 7',
    title: 'express.Router وملفات المسارات',
    lead: 'الراوتر تطبيق صغير: بيجمع مسارات مورد واحد ويتركّب على مسار أساسي.',
    minutes: 13,
    starterCode: `// routes/articles.js
// 1) اعمل router
// 2) ضيف عليه مسارات / و /:id
// 3) ركّبه في app.js على /api/articles

// TODO: اكتب الراوتر
`,
    blocks: [
      { type: 'p', text: 'لما كل المسارات تبقى في <code>app.js</code>، الملف بيكبر لحد ما تبقى بتدوّر على سطر جواه زي ما بتدوّر في ملف كبير. <code>express.Router</code> بيحل ده: كائن بيعمل كل اللي <code>app</code> بيعمله في التوجيه، بس مش بيسمع على منفذ ومش بيبقى تطبيق كامل.' },
      { type: 'p', text: 'الراوتر بتعرّفه في ملف لوحده، وتضيف عليه مسارات بمسارات نسبية، وفي <code>app.js</code> بتركّبه على مسار أساسي: <code>app.use("/api/articles", router)</code>. النتيجة إن <code>router.get("/:id")</code> بيبقى فعليًا <code>/api/articles/:id</code>. غيرت المسار الأساسي في مكان واحد، كل المسارات اتحركت معاه.' },
      { type: 'code', code: `// routes/articles.js
import { Router } from "express";

const router = Router();
const articles = [{ id: 1, title: "أول مقال" }];

router.get("/", (req, res) => res.json({ data: articles }));

router.get("/:id", (req, res) => {
  const article = articles.find((a) => a.id === Number(req.params.id));
  if (!article) return res.status(404).json({ error: "المقال مش موجود" });
  res.json({ data: article });
});

export default router;

// app.js
import express from "express";
import articlesRouter from "./routes/articles.js";

const app = express();
app.use(express.json());
app.use("/api/articles", articlesRouter);

export default app;`, caption: 'راوتر في ملف لوحده ومتركّب على مسار أساسي' },
      { type: 'p', text: 'الراوتر كمان بيشيل middleware مشترك: <code>router.use(authMiddleware)</code> جوه ملف المسارات بيشتغل على مسارات الملف ده بس، مش على التطبيق كله. ده اللي بيخليك تحمي مجموعة مسارات من غير ما تحط الشرط في كل مسار، ومن غير ما تأثر على مسارات تانية.' },
      { type: 'list', items: [
        'كل ملف راوتر بيصدّر <code>Router</code> واحد بمسارات نسبية.',
        '<code>app.use(prefix, router)</code> بيركّبه، والـ prefix ممكن يكون فيه معامل كمان.',
        '<code>router.use</code> بيشتغل على كل المسارات اللي تحته في نفس الملف.',
        '<code>mergeParams: true</code> بيخلي الراوتر يشوف معاملات المسار الأساسي.',
      ] },
      { type: 'p', text: 'آخر نقطة بتفرق لما تعمل مسار متداخل زي <code>/users/:userId/articles</code>. لو الراوتر ده عايز يقرا <code>userId</code> من المسار الأساسي، لازم تعمل <code>Router({ mergeParams: true })</code>، وإلا هتلاقي <code>req.params.userId</code> مش موجود جوه الراوتر. المشكلة دي بتضيّع وقت كتير لأن المسار شكله صح.' },
      { type: 'p', text: 'لما تتركّب، انتبه لسطر واحد: <code>app.use("/api/articles", router)</code> معناه كل طلب بيبدأ بـ <code>/api/articles</code> بيدخل الراوتر. مسار <code>/api/articles-archive</code> كمان بيدخل، لأن التطابق على بداية المسار مش عليه بالكامل. لو ده مش مقصود، خلي التسمية واضحة أو استخدم مسار أساسي أدق.' },
      { type: 'run', code: 'node src/server.js\ncurl -s http://localhost:3000/api/articles | jq\ncurl -s http://localhost:3000/api/articles/1 | jq' },
      { type: 'check', items: [
        '<code>app.js</code> فيه سطر <code>app.use</code> لكل راوتر، ومفيش مسارات مفصّلة.',
        'ملف الراوتر مفيهوش اسم <code>/api/articles</code> خالص.',
        'طلبت <code>/api/articles/1</code> ووصل للراوتر الصح.',
        'عرفت تعمل راوتر متداخل بـ <code>mergeParams</code> لو احتجت.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'لو حابب تعرف الراوتر وصل بإيه، اطبع <code>req.baseUrl</code> و<code>req.originalUrl</code> جوه المسار. الأول الجزء اللي اتركّب عليه، والتاني المسار الكامل زي ما جالك.' },
      { type: 'cheer', text: 'المشروع بقى ملفات صغيرة كل واحدة مسؤولة عن مورد. ده شكل المشاريع اللي بتكبر.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'انقل مسارات المقالات لراوتر.',
      steps: [
        'اعمل <code>src/routes/articles.js</code> فيه <code>Router</code>.',
        'انقل كل مسارات <code>/articles</code> إليه بمسارات نسبية.',
        'ركّبه في <code>app.js</code> على <code>/api/articles</code>.',
        'ضيف راوتر تاني للمستخدمين، واربط مسار مقالات المستخدم بـ <code>mergeParams</code>.',
      ],
      hint: 'لو المسارات القديمة بقت 404، يبقى نسيت تحذفها من <code>app.js</code> أو غيّرت المسار الأساسي.',
    },
    next: { title: '404 وترتيب المسارات', state: 'open' },
  },

  'express-8': {
    id: 'express-8',
    kicker: 'Express · الدرس 8',
    title: '404 وترتيب المسارات',
    lead: 'الترتيب مش تفصيلة: أول مسار يطابق هو اللي بيرد، والباقي مش بيتشاف.',
    minutes: 12,
    starterCode: `// app.js
// 1) مسار /articles/new قبل /articles/:id
// 2) معالج 404 في الآخر
// 3) اختبر الترتيب

// TODO: رتّب المسارات
`,
    blocks: [
      { type: 'p', text: 'Express بيمشي على المسارات بالترتيب اللي كتبتهم بيه، وأول واحد يطابق هو اللي بيدخل. مش بيختار الأخص ولا الأفضل، بياخد الأول. عشان كده ترتيب المسارات مش تفضيل شخصي، هو سلوك البرنامج.' },
      { type: 'p', text: 'المثال اللي بيوقع الناس: <code>/articles/new</code> و<code>/articles/:id</code>. لو حطيت <code>:id</code> الأول، طلب <code>/articles/new</code> هيدخل عليه و<code>id</code> هيبقى <code>"new"</code>، وبعدين تفشل في تحويله لرقم وترجّع 400. الحل إن المسار الثابت يبقى قبل المتغير دايمًا.' },
      { type: 'code', code: `// الترتيب الصح
app.get("/articles/new", (req, res) => res.json({ data: { draft: true } }));
app.get("/articles/:id", (req, res) => res.json({ data: { id: req.params.id } }));

// 404 في الآخر خالص
app.use((req, res) => {
  res.status(404).json({
    error: { code: "NOT_FOUND", message: "المسار " + req.method + " " + req.originalUrl + " مش موجود" },
  });
});`, caption: 'ثابت قبل متغير، و404 آخر حاجة' },
      { type: 'p', text: 'معالج 404 بيتكتب بـ <code>app.use</code> من غير مسار، فبيستقبل أي طلب ملقاش رد قبله. لازم يكون بعد كل المسارات، وقبل معالج الأخطاء. لو حطيته في الأول، كل طلب هيقف عنده ويرجع 404 وكأن مفيش مسارات أصلًا، والسبب مش هيبان.' },
      { type: 'p', text: 'رد 404 في API يكون JSON بنفس شكل أخطاءك، مش صفحة HTML. العميل اللي بيقرا <code>res.json()</code> هيفشل لو جاله HTML، وهتلاقي الخطأ في مكان غريب بعيد عن سببه. وده كمان سبب إن معالج 404 يكون في آخر <code>app.js</code> بعد كل الراوترات.' },
      { type: 'list', items: [
        'الأخص قبل الأعم: <code>/articles/new</code> قبل <code>/articles/:id</code>.',
        '<code>app.use</code> من غير مسار بيطابق كل حاجة، فمكانه الآخر.',
        'Express بيرجّع 404 لو المسار مش موجود، ومش بيرجّع 405 لو المسار موجود والـ method غلط.',
        'لو عايز 405، اعمله بنفسك بمسار <code>app.all</code> بعد المسارات.',
      ] },
      { type: 'p', text: 'الـ 405 مش تلقائي في Express، وده بيفاجئ ناس كتير. لو عندك <code>GET /articles</code> بس وجالك <code>POST /articles</code>، الرد هيكون 404 مش 405. لو ده بيفرق معاك، ضيف <code>app.all("/articles", ...)</code> بعد مسارات المورد بيرجّع <code>405</code> ورأس <code>Allow</code> فيه الأفعال المسموحة.' },
      { type: 'p', text: 'فيه حالة بتلخبط الناس أكتر: الراوترات نفسها بتحافظ على ترتيبها. لو ركّبت راوترين على نفس المسار الأساسي، الأول في <code>app.use</code> هو اللي بياخد الطلب الأول. ولو الراوتر الأول ملقاش مسار مطابق جواه، الطلب بيكمّل للراوتر التاني. يعني الترتيب بيشتغل على مستويين: جوه الملف، وبين الراوترات في <code>app.js</code>.' },
      { type: 'run', code: 'curl -i http://localhost:3000/articles/new\ncurl -i http://localhost:3000/articles/5\ncurl -i http://localhost:3000/nope' },
      { type: 'check', items: [
        '<code>/articles/new</code> رجّع المسار الثابت مش معامل <code>:id</code>.',
        'مسار غير موجود رجّع <code>404</code> بشكل JSON مش HTML.',
        'معالج 404 مكتوب بعد كل الراوترات وقبل معالج الأخطاء.',
        'جرّبت تحط 404 في الأول وشفت إن كل حاجة بقت 404، ورجّعت الترتيب.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو كل مساراتك بقت 404 بعد ما ضفت راوتر، شوف مكان <code>app.use</code> بتاع الراوتر بالنسبة لمعالج 404. أي راوتر متأخر عن 404 مش هيشتغل أبدًا.' },
      { type: 'cheer', text: 'بقى الترتيب في دمك، والـ 404 بيرد بلغة الـ API. التفاصيل دي هي اللي بتفرق بين API مفهوم وAPI بيتعب.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اكسر الترتيب وصلّحه.',
      steps: [
        'حط <code>/articles/:id</code> قبل <code>/articles/new</code> واختبر.',
        'رجّع الترتيب الصح واختبر تاني.',
        'ضيف معالج 404 بيرجّع JSON فيه المسار والـ method.',
        'ضيف 405 لمسار <code>/articles</code> بيرجّع <code>Allow: GET, POST</code>.',
      ],
      hint: 'لو معالج 404 ظهر في كل الطلبات، يبقى مكانه فوق المسارات. انقله لآخر <code>app.js</code>.',
    },
    next: { title: 'فكرة الـ Middleware', state: 'open' },
  },

  'express-9': {
    id: 'express-9',
    kicker: 'Express · الدرس 9',
    title: 'فكرة الـ Middleware',
    lead: 'كل طلب بيمشي في طابور دوال. كل واحدة تقرر: تكمّل، أو ترد، أو تبعت خطأ.',
    minutes: 14,
    starterCode: `// app.js
// 1) ضيف تلات middleware بيطبعوا ترتيبهم
// 2) ضيف مسار في الآخر
// 3) شوف الترتيب في الترمنال

// TODO: اكتب الـ middleware
`,
    blocks: [
      { type: 'p', text: 'Middleware هي أي دالة بتستقبل <code>(req, res, next)</code> وبتنفذ قبل المسار النهائي. الطلب بيدخل من أول التطبيق، ويعدّي على الدوال بالترتيب اللي انت كتبته، لحد ما واحدة فيهم ترد، أو توصل للمسار اللي بيطابق. الفكرة دي هي نص Express، والباقي تفاصيل عليها.' },
      { type: 'p', text: 'كل middleware عندها تلات اختيارات: تكمّل بالـ <code>next()</code>، أو ترد بـ <code>res.json</code> وخلاص، أو تبعت خطأ بـ <code>next(err)</code>. لو عملت الاتنين الأولين مع بعض، هتحصل مشكلة. ولو مكتبتش ولا واحدة، الطلب هيعلّق عندها والعميل هيقعد مستني لحد ما يـ timeout.' },
      { type: 'p', text: 'الفرق بين <code>app.use</code> و<code>app.get</code>: الأولى بتشتغل مع أي method وبتطابق بداية المسار، والتانية بتشتغل على method واحدة ومسار محدد. عشان كده الـ middleware المشترك زي قراءة الجسم أو السجلات بتتكتب بـ <code>app.use</code> قبل المسارات.' },
      { type: 'code', code: `app.use((req, res, next) => {
  console.log("1) أول middleware:", req.method, req.url);
  next();
});

app.use((req, res, next) => {
  console.log("2) تاني middleware");
  req.startedAt = Date.now();
  next();
});

app.get("/ping", (req, res) => {
  console.log("3) المسار نفسه");
  res.json({ ok: true, after: Date.now() - req.startedAt + "ms" });
});`, caption: 'تلات طبقات بترتيبهم' },
      { type: 'p', text: 'الترتيب اللي هيطلع في الترمنال هو 1 ثم 2 ثم 3، ومش ممكن يطلع بغير كده. لو حطيت <code>app.use</code> بعد المسار، مش هيشتغل مع الطلبات اللي المسار رد عليها، لأن الرد قفل الطلب. ده أكتر سبب بيخلي middleware مش شغال والناس مش فاهمة ليه.' },
      { type: 'list', items: [
        '<code>next()</code> معناها: كمّل للي بعده.',
        '<code>next(err)</code> معناها: اقفز لمعالج الأخطاء واتخطَّ باقي المسارات.',
        '<code>next("route")</code> معناها: اتخطَّ باقي دوال المسار ده وروح للمسار اللي بعده.',
        'مفيش <code>return</code> قبل <code>next()</code> معناها إن الكود هيكمّل بعد النداء، وده بيلخبط الترتيب.',
      ] },
      { type: 'p', text: 'ملاحظة على <code>return</code>: <code>next()</code> مش بوقف تنفيذ الدالة. لو كتبت <code>next(); res.json(...)</code>، الاتنين هيتنفذوا، والرد ممكن يحصل مرتين. الصح إنك تكتب <code>return next()</code> أو تخلي الرد آخر سطر من غير كود بعده.' },
      { type: 'p', text: 'طبقة تالتة مهمة: middleware اللي بتشتغل على مسار بس. <code>app.use("/admin", checkAuth)</code> بيشتغل على كل طلب بيبدأ بـ <code>/admin</code>، ومش بيلمس باقي التطبيق. ده اللي بيخليك تحمي جزء من الـ API من غير شرط في كل مسار جواه.' },
      { type: 'run', code: 'curl -s http://localhost:3000/ping | jq\n# وبعدها بص على الترمنال: 1 ثم 2 ثم 3' },
      { type: 'check', items: [
        'الترتيب في الترمنال طلع 1 ثم 2 ثم 3.',
        'لو شلت <code>next()</code> من طبقة، الطلب علّق لحد ما curl قطع.',
        'لو حطيت <code>app.use</code> بعد المسار، ماطلعش خالص في السجل.',
        'عرفت تفرّق بين <code>next()</code> و<code>next(err)</code> و<code>next("route")</code>.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'الطلب اللي بيعلّق من غير رد هو دايمًا middleware نسيت فيها <code>next()</code> أو <code>return</code>. لو الترمنال ساكت وcurl معلّق، ابدأ من أول <code>app.use</code> وشوف مين مش بيكمّل.' },
      { type: 'cheer', text: 'فهمت إن الطلب رحلة في طابور. من هنا كل طبقة تضيفها هتعرف بالظبط مكانها.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'جرّب الطابور بترتيب مقلوب.',
      steps: [
        'ضيف تلات middleware بيطبعوا أرقامهم.',
        'انقل واحدة منهم بعد المسار وشوف الفرق.',
        'شيل <code>next()</code> من واحدة واختبر بـ <code>curl -m 5</code>.',
        'ضيف <code>app.use("/admin", ...)</code> واختبر مسار بره <code>/admin</code>.',
      ],
      hint: '<code>curl -m 5</code> بيقطع بعد 5 ثواني، وبكده تعرف إن الطلب معلّق مش بطيء.',
    },
    next: { title: 'Middleware مخصص', state: 'open' },
  },

  'express-10': {
    id: 'express-10',
    kicker: 'Express · الدرس 10',
    title: 'Middleware مخصص',
    lead: 'من الطابور النظري لأدوات بتستخدمها كل يوم: سجل، وقت، معرّف طلب.',
    minutes: 14,
    starterCode: `// middlewares/request-log.js
// 1) معرّف لكل طلب
// 2) وقت البداية
// 3) سطر سجل بعد ما الرد يخلص

// TODO: اكتب الـ middleware
`,
    blocks: [
      { type: 'p', text: 'الـ middleware المخصصة هي أهم حاجة هتكسبها من الباب ده. أول واحدة بتحتاجها دايمًا: سجل بسيط يقول لك كل طلب وصل، وبيرد بكام، وفي كام مللي. من غيرها وانت بتصلّح مشكلة مش هتعرف أصلًا الطلب وصل للسيرفر ولا لأ.' },
      { type: 'p', text: 'الوقت الصح للسجل مش أول الطلب، هو بعد ما الرد يخلص، لأنك محتاج كود الحالة والزمن الكلي. <code>res.on("finish", ...)</code> بيشتغل لما الرد يتبعت فعلًا، وساعتها <code>res.statusCode</code> بقى نهائي. ده أدق من إنك تسجل قبل الرد وتخمّن.' },
      { type: 'code', code: `import { randomUUID } from "node:crypto";

export function requestLog(req, res, next) {
  req.id = req.get("x-request-id") ?? randomUUID();
  res.set("x-request-id", req.id);
  const startedAt = process.hrtime.bigint();

  res.on("finish", () => {
    const ms = Number(process.hrtime.bigint() - startedAt) / 1e6;
    console.log(req.id, req.method, req.originalUrl, res.statusCode, ms.toFixed(1) + "ms");
  });

  next();
}`, caption: 'سجل بمعرّف طلب وزمن دقيق' },
      { type: 'p', text: '<code>process.hrtime.bigint()</code> أنسب من <code>Date.now()</code> لقياس الزمن، لأنه مش بيتأثر بتغيير ساعة الجهاز ودقته أعلى. والقسمة على مليون بتحوّل النانوثانية لمللي ثانية. الفرق صغير في طلب واحد، بس في سجل فيه آلاف الطلبات الدقة بتفرق.' },
      { type: 'p', text: 'معرّف الطلب (<code>req.id</code>) هو الخيط اللي بيربط السجل بالخطأ. لو العميل بعت <code>x-request-id</code> بنفسه استخدمه، ولو مبعتش اعمل واحد. بعدين لما يشتكي من طلب معيّن، بتدور بالمعرّف في السجلات وتلاقي السطر بالظبط، بدل ما تدوّر بالتوقيت وتخمّن.' },
      { type: 'list', items: [
        'حط بياناتك على <code>req</code> زي <code>req.id</code> أو <code>req.user</code>، وكل الطبقات اللي بعده هتشوفها.',
        'لو محتاج بيانات تظهر في القوالب بس، مكانها <code>res.locals</code>.',
        'الـ middleware اللي بترفض طلب بترد بـ <code>return res.status(401)...</code> من غير <code>next()</code>.',
        'لو الـ middleware async، أي خطأ فيها لازم يروح لـ <code>next(err)</code> أو يترمي في async (Express 5 بيستقبله).',
      ] },
      { type: 'p', text: 'نموذج تاني بتستخدمه كتير: middleware بتحمي مسار. بتقرا حاجة من الطلب، ولو مش موجودة بترد، ولو موجودة بتحطها على <code>req</code> وتكمّل. الشكل ده هو اللي هيبقى بعده المصادقة كلها، فخد بالك من تفصيلة واحدة: بعد الرد لازم <code>return</code>، وإلا الكود هيكمّل لـ <code>next()</code> والمسار هيشتغل على مستخدم مش موجود.' },
      { type: 'p', text: 'تفصيلة أخيرة عن مكان الملف: خلي كل middleware في ملف جوه <code>src/middlewares/</code> وصدّرها بدالة باسم واضح. الـ middleware المكتوبة inline جوه <code>app.js</code> بتشتغل، بس مش هتعرف تختبرها لوحدها ولا تعيد استخدامها في مشروع تاني.' },
      { type: 'run', code: 'curl -i http://localhost:3000/ping\ncurl -i -H "x-request-id: test-123" http://localhost:3000/ping' },
      { type: 'check', items: [
        'كل رد فيه رأس <code>x-request-id</code>.',
        'لو بعت المعرّف بنفسك، السيرفر استخدمه زي ما هو.',
        'السجل بيطبع كود الحالة والزمن بعد الرد مش قبله.',
        'لو شلت <code>next()</code> من الطبقة، الطلب علّق وانت عرفت السبب.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'متحطش في السجل الرؤوس الحساسة زي <code>authorization</code> ولا جسم الطلب كامل. السجلات بتتقرا من ناس أكتر منك، وبيفضل موجودة بعد ما المشكلة تخلص.' },
      { type: 'cheer', text: 'بقى عندك سجل ومعرّف طلب. أول أداة تشخيص حقيقية في المشروع.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اعمل middleware للوقت والعدّ.',
      steps: [
        'انقل السجل لملف <code>src/middlewares/request-log.js</code> وركّبه في <code>app.js</code>.',
        'ضيف عدّاد طلبات في الذاكرة واطبعه في كل رد.',
        'ضيف middleware بترفض الطلبات اللي مش فيها رأس <code>x-api-key</code> بكود <code>401</code>.',
        'اختبر بـ <code>curl</code> مرة بالرأس ومرة من غيره.',
      ],
      hint: 'لو العدّاد بيزيد في كل طلب بس القيمة بتتصفّر، يبقى بتعرّفه جوه الـ middleware. خليه في نطاق الملف بره الدالة.',
    },
    next: { title: 'express.json وتحليل الجسم', state: 'open' },
  },

  'express-11': {
    id: 'express-11',
    kicker: 'Express · الدرس 11',
    title: 'express.json وتحليل الجسم',
    lead: 'الجسم بييجي على شكل stream. المحلل بيقراه ويحوّله كائن، ولو غلط بيرجّع 400.',
    minutes: 13,
    starterCode: `// app.js
// 1) فعّل express.json مع حد للحجم
// 2) جرّب JSON غلط
// 3) شوف كود الحالة والرسالة

// TODO: اضبط المحلل
`,
    blocks: [
      { type: 'p', text: 'الجسم في HTTP بييجي على شكل stream، مش كائن جاهز. <code>express.json()</code> هو middleware بيقرا الـ stream، ويتأكد إن النوع <code>application/json</code>، ويحوّل النص لكائن، ويحطه في <code>req.body</code>. من غير المحلل ده، <code>req.body</code> بيبقى <code>undefined</code> في Express 5.' },
      { type: 'p', text: 'المحلل ليه خيارات بتفرق في الأمان مش في الشكل: <code>limit</code> بيحدد أقصى حجم للجسم، و<code>strict</code> بيمنع أي حاجة مش كائن أو مصفوفة، و<code>type</code> بيحدد أنواع المحتوى اللي يتقبلها، و<code>verify</code> بياخد الجسم الخام قبل التحويل وده اللي بتستخدمه في توقيع الويب هوكس.' },
      { type: 'code', code: `app.use(express.json({ limit: "100kb" }));

app.post("/articles", (req, res) => {
  console.log(typeof req.body, req.is("application/json"));
  res.status(201).json({ data: req.body });
});`, caption: 'محلل الجسم بحد للحجم' },
      { type: 'p', text: 'لو الجسم مش JSON صالح، المحلل بيرمي خطأ نوعه <code>entity.parse.failed</code> وكوده <code>400</code>، وبيوصل لمعالج الأخطاء لوحده. ولو الجسم أكبر من <code>limit</code>، الخطأ بيبقى <code>entity.too.large</code> وكوده <code>413</code>. الاتنين مش محتاجين كود منك، بس محتاجين معالج أخطاء يرد بشكل مفهوم، وده درس اللي بعده.' },
      { type: 'list', items: [
        '<code>express.json()</code> للـ JSON، و<code>express.urlencoded()</code> لجسم الفورم العادي.',
        'في Express 5 الـ <code>extended</code> في <code>urlencoded</code> افتراضيًا <code>false</code>، فلو محتاج المفاتيح المتداخلة اكتب <code>{ extended: true }</code>.',
        '<code>express.raw()</code> بيرجّع <code>Buffer</code> زي ما هو، ومناسب لتوقيع الويب هوك.',
        '<code>express.text()</code> بيرجّع نص خام، ومناسب لبعض خدمات الدفع.',
      ] },
      { type: 'p', text: 'ترتيب التركيب مهم: <code>app.use(express.json())</code> لازم يكون قبل المسارات اللي بتقرا <code>req.body</code>. لو حطيته بعدهم، المسار هيتنفذ الأول و<code>req.body</code> هيكون <code>undefined</code>، والخطأ هيبان كأنك مبعتش جسم أصلًا.' },
      { type: 'p', text: 'ملاحظة على <code>verify</code>: بعض خدمات الدفع بتبعت توقيع محسوب على النص الخام للجسم. لو خليت المحلل يحوّل الجسم لكائن الأول، النص الأصلي بيضيع ومش هتقدر تتحقق من التوقيع. <code>verify</code> بياخد <code>(req, res, buf)</code> وبتخزن <code>buf</code> على <code>req</code> عشان تستخدمه بعدين.' },
      { type: 'run', code: 'curl -i -X POST http://localhost:3000/articles -H "Content-Type: application/json" -d "{bad json"\ncurl -i -X POST http://localhost:3000/articles -H "Content-Type: application/json" -d "{\\"title\\": \\"سليم\\"}"' },
      { type: 'check', items: [
        'JSON سليم رجّع <code>201</code> والجسم ظهر في الرد.',
        'JSON مكسور رجّع <code>400</code> مش <code>500</code>.',
        'جسم أكبر من <code>limit</code> رجّع <code>413</code>.',
        'لو بعت <code>text/plain</code>، المحلل سابه و<code>req.body</code> فضل <code>undefined</code>.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'متعملش <code>app.use(express.json())</code> بعد الراوترات، ومتحطش المحلل جوه الراوتر بعد مسار بيقرا الجسم. الترتيب هو اللي بيحدد مين شاف الجسم ومين لأ.' },
      { type: 'cheer', text: 'بقى الجسم بيوصلك كائن جاهز، والغلط بيرجع 400 بدل ما يقع السيرفر.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اختبر حدود المحلل.',
      steps: [
        'ركّب <code>express.json({ limit: "1kb" })</code> وجرّب جسم كبير.',
        'سجّل كود الخطأ ونوعه في معالج مؤقت.',
        'جرّب <code>express.urlencoded({ extended: false })</code> مع فورم بسيط.',
        'جرّب <code>extended: true</code> مع مفتاح متداخل وقارن النتيجة.',
      ],
      hint: 'لو مش عارف الخطأ وصل إزاي، اطبع <code>err.type</code> و<code>err.status</code> في معالج الأخطاء. القيمتين دول بيقولوا كل حاجة.',
    },
    next: { title: 'معالج الأخطاء المركزي', state: 'open' },
  },

  'express-12': {
    id: 'express-12',
    kicker: 'Express · الدرس 12',
    title: 'معالج الأخطاء المركزي',
    lead: 'مكان واحد لكل الأخطاء، شكل واحد للرد، ومفيش stack بيطلع للعميل.',
    minutes: 14,
    starterCode: `// middlewares/error-handler.js
// 1) دالة بأربع معاملات
// 2) تطبع الخطأ وترد بشكل موحّد
// 3) ركّبها آخر حاجة في app.js

// TODO: اكتب المعالج
`,
    blocks: [
      { type: 'p', text: 'معالج الأخطاء في Express بيتعرف عليه بحاجة واحدة: أربع معاملات <code>(err, req, res, next)</code>. لو كتبت تلاتة، Express هيعدّه middleware عادية ومش هيتنفذ عند الخطأ. ولازم يكون آخر حاجة متسجلة في <code>app.js</code>، بعد كل المسارات ومعالج 404.' },
      { type: 'p', text: 'في Express 5 فيه تحسين كبير: لو دالة async رمت خطأ أو رجّعت promise مرفوض، Express بياخد الخطأ ويبعته لمعالج الأخطاء لوحده. في Express 4 كان لازم تعمل <code>.catch(next)</code> بنفسك، ولو نسيت، الطلب كان بيعلّق والخطأ بيضيع. عشان كده كود الـ async هنا أنضف بكتير.' },
      { type: 'code', code: `export function notFound(req, res) {
  res.status(404).json({ error: { code: "NOT_FOUND", message: "المسار مش موجود" } });
}

export function errorHandler(err, req, res, next) {
  const status = Number(err.status ?? err.statusCode) || 500;
  console.error(req.id, status, err.message);

  if (res.headersSent) return next(err);

  res.status(status).json({
    error: {
      code: err.code ?? "INTERNAL_ERROR",
      message: status >= 500 ? "حصل خطأ في السيرفر" : err.message,
      requestId: req.id,
    },
  });
}`, caption: 'معالج 404 ومعالج أخطاء موحّد' },
      { type: 'p', text: 'السطر <code>if (res.headersSent) return next(err)</code> مش زيادة. لو الرد اتبعت جزء منه وبعدها حصل خطأ، مش هتقدر تغيّر كود الحالة، ومحاولة الرد تاني هترمي <code>ERR_HTTP_HEADERS_SENT</code>. في الحالة دي بتسلّم الخطأ لـ Express يقفل الاتصال، وده أفضل من إن العملية تقع.' },
      { type: 'p', text: 'قاعدة الرسالة: العميل يشوف رسالة مفهومة، والسجل يشوف التفاصيل. لو الخطأ 500، متبعتش <code>err.message</code> للعميل لأنه ممكن يكشف مسار ملف أو استعلام قاعدة بيانات. في المقابل، أخطاء 400 و401 و404 رسالتها للعميل أصلًا، فمنطقي تطلع له.' },
      { type: 'list', items: [
        'استخدم <code>next(err)</code> من أي middleware أو مسار عشان تنقل الخطأ للمعالج.',
        'اعمل كلاس <code>ApiError</code> بياخد <code>(status, code, message)</code> عشان ترمي أخطاء معبّرة.',
        '<code>err.status</code> و<code>err.statusCode</code> بيتقرأوا من مكتبات كتير، فخليك متوافق مع الاتنين.',
        'متعملش <code>res.json</code> جوه معالج الأخطاء من غير ما تشوف <code>headersSent</code>.',
      ] },
      { type: 'p', text: 'لما تعمل كلاس الخطأ، خليه يرث من <code>Error</code> وسمّي الكلاس. الفايدة إنك تقدر تميّز أنواع الأخطاء في السجل، وتقدر تضيف حقول زي <code>details</code> لأخطاء التحقق. ولو محتاج تفرّق بين خطأ متوقع وخطأ مفاجئ، ده الفرق اللي بيحدد هل تسجله كتحذير ولا كخطأ.' },
      { type: 'run', code: 'curl -i http://localhost:3000/nope\ncurl -i http://localhost:3000/boom\n# وبعدها بص على السجل: نفس معرّف الطلب في الرد والسطر' },
      { type: 'check', items: [
        'المعالج مكتوب بأربع معاملات ومتركّب آخر حاجة.',
        'خطأ 500 رجّع رسالة عامة، والتفاصيل ظهرت في السجل بس.',
        'خطأ 400 رجّع رسالته الحقيقية للعميل.',
        'مسار بيرمي خطأ في async رجع <code>500</code> من غير ما الطلب يعلّق.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو معالج الأخطاء مش بيتنفذ خالص، شوف ترتيبه: لازم بعد كل حاجة. ولو بيتنفذ ومش لاقي الخطأ، اتأكد إنك مش كاتب <code>next()</code> بدل <code>next(err)</code>.' },
      { type: 'cheer', text: 'خلص الباب التالت. بقى عندك طابور واضح، وجسم مفهوم، ومكان واحد للأخطاء. ده هيكل API حقيقي.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اختبر المعالج بأنواع أخطاء مختلفة.',
      steps: [
        'اعمل كلاس <code>ApiError</code> يرث من <code>Error</code> ويرمي <code>404</code>.',
        'ضيف مسار بيرمي خطأ عادي وشوف الرد <code>500</code>.',
        'ضيف مسار async بيرمي خطأ وشوف إنه وصل للمعالج من غير catch.',
        'شيل <code>if (res.headersSent)</code> وجرّب خطأ بعد بداية الرد، وقارن.',
      ],
      hint: 'لو الخطأ مش ظاهر في السجل، اطبع <code>err.stack</code> في المعالج. السجل للفريق، والرد للعميل، دول مسارين مختلفين.',
    },
    next: { title: 'تصميم REST وأفعال HTTP', state: 'open' },
  },
};
