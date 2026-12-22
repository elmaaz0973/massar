// شروح دروس Node.js — الدروس 7 لحد 12.

export const nodeBodies2 = {
  'node-7': {
    id: 'node-7',
    kicker: 'Node · الدرس 7',
    title: 'fs: مجلدات ومسارات متعددة',
    lead: 'إنشاء مجلدات، قراءة محتوى، إعادة تسمية، وحذف آمن.',
    starterCode: `// dirs.js
// 1) اعمل مجلد workspace-demo جواه مجلد reports
// 2) حط ملفين في الأول وملف في reports
// 3) اقرا المجلد بـ withFileTypes واطبع نوع كل عنصر
// 4) غيّر اسم a.txt لـ a-renamed.txt واطبع المحتوى تاني

import fs from 'node:fs/promises';
import path from 'node:path';

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'الشغل الحقيقي مش ملف واحد، ده مجلدات فيها ملفات ومجلدات. ووحدة <code>fs/promises</code> فيها كل اللي تحتاجه: <code>mkdir</code> لإنشاء مجلد، <code>readdir</code> لقراءة محتواه، <code>rename</code> لتغيير اسم أو نقل، و<code>rm</code> للحذف. الفرق بينها وبين ملف واحد إن كل واحدة ليها خيارات أمان لازم تعرفها.',
      },
      {
        type: 'p',
        text: '<code>mkdir(path, { recursive: true })</code> بتنشئ المجلد وكل الآباء اللي ناقصة، ومش بتعمل خطأ لو موجود. من غير <code>recursive</code> لو الأب مش موجود هتطلع <code>ENOENT</code>. و<code>readdir(dir, { withFileTypes: true })</code> بترجع كائنات لكل عنصر فيه <code>isDirectory()</code> و<code>isFile()</code>، وده اللي بيخليك تميز الملف من المجلد قبل ما تعمل عليه عملية.',
      },
      {
        type: 'code',
        code: `const entries = await fs.readdir(dir, { withFileTypes: true });\nfor (const entry of entries) {\n  console.log(entry.isDirectory() ? 'dir :' : 'file:', entry.name);\n}\n\nawait fs.rename(path.join(dir, 'a.txt'), path.join(dir, 'a-renamed.txt'));`,
        caption: 'تمييز النوع وإعادة التسمية',
      },
      {
        type: 'p',
        text: 'الحذف أخطر عملية في الوحدة دي. <code>fs.rm(dir)</code> على مجلد فيه ملفات هتفشل، ومحتاج <code>{ recursive: true }</code> عشان تمسح الشجرة كلها. <code>{ force: true }</code> بتخليها متعملش خطأ لو المسار مش موجود. اجتماع الاتنين معناه "امسح كل حاجة هنا مهما كانت"، ولازم يكون ده في سكربت تجريبي مش في كود بيشتغل على بيانات حقيقية.',
      },
      {
        type: 'list',
        items: [
          '<code>readdir</code> بترجع أسماء بس، و<code>withFileTypes</code> بتديك النوع.',
          '<code>rename</code> بتنقل كمان لو المسار التاني في مجلد مختلف على نفس القرص.',
          '<code>rm</code> مش بترمي الملفات في سلة المهملات: الحذف نهائي.',
          'ابنِ المسارات بـ <code>path.join</code> مش بجمع نصوص.',
        ],
      },
      { type: 'p', text: "المرور على مجلد بشجرة كاملة محتاج دالة بتنده نفسها: تقرا المحتوى، لكل عنصر ملف تعالجه، ولكل مجلد تنده نفسها عليه. الخطر في التكرار ده إنه بيلف على روابط رمزية (symlinks) ممكن تعمل دورة لا نهائية، وبيوصل لمجلدات ممنوعة بصلاحيات. عشان كده أي أداة بتلف على مجلد محتاجة حد أقصى للعمق وقايمة استثناءات." },
      { type: 'list', items: ["<code>entry.isSymbolicLink()</code> بيحميك من الدورات.", "سجّل المسار اللي بترفضه بدل ما تتجاهله بصمت.", "اختبر الأداة على مجلد فيه شجرة عميقة قبل ما تشغّلها على مجلد حقيقي."] },
      { type: 'run', code: 'node dirs.js' },
      {
        type: 'code',
        code: `file: a.txt\nfile: b.md\ndir : reports\nبعد التغيير: a-renamed.txt, b.md, reports`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          'المجلد <code>reports</code> ظهر بنوع <code>dir</code> والملفين بنوع <code>file</code>.',
          'بعد إعادة التسمية ظهر <code>a-renamed.txt</code> ومفيش <code>a.txt</code>.',
          'شغّل السكربت تاني: لازم يشتغل من غير خطأ، لأن البداية بتمسح المجلد القديم.',
          'افتح المجلد بنفسك: <code>ls -R workspace-demo</code> وشوف الشجرة زي ما هي.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو <code>rename</code> طلع <code>ENOENT</code>، الملف المصدر مش موجود أو المسار مبني غلط. ولو <code>rm</code> رفض، فيه ملف مفتوح أو صلاحيات. ولو <code>readdir</code> بيرجع مصفوفة نصوص وانت مستني كائنات، نسيت <code>withFileTypes</code>.',
      },
      { type: 'cheer', text: 'بقيت تتحكم في مجلدات كاملة. ده اللي بيخلي السكربت أداة مش تجربة.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اعمل أداة تمسح الملفات الفاضية.',
      steps: [
        'اقرا مجلد بـ <code>withFileTypes</code>.',
        'لكل ملف، هات حجمه بـ <code>fs.stat</code>.',
        'امسح الملفات اللي حجمها صفر واطبع عدد اللي اتمسح.',
        'جرّب على مجلد فيه ملف فاضي وملف فيه بيانات، وتأكد إن التاني ما اتمسحش.',
      ],
      hint: 'لو الحجم مش ظاهر، <code>stat</code> بترجع كائن فيه <code>size</code>، مش رقم على طول.',
    },
    next: { title: 'process وenv', state: 'open' },
  },

  'node-8': {
    id: 'node-8',
    kicker: 'Node · الدرس 8',
    title: 'process وenv',
    lead: 'إعدادات السكربت من بره: متغيرات البيئة، ومكان التشغيل، والخروج.',
    starterCode: `// env.js
// 1) اقرا PORT من البيئة، ولو مش موجود خليه 3000
// 2) اقرا NODE_ENV، ولو مش موجود خليه development
// 3) اطبع PORT ونوعه (لازم number)
// 4) اطبع مجلد التشغيل الحالي

const port = Number(process.env.PORT || 3000);

// TODO: الباقي
`,
    blocks: [
      {
        type: 'p',
        text: 'مفيش إعداد بيتكتب في الكود. نفس السكربت لازم يشتغل على جهازك وعلى السيرفر، والفرق بينهم في المنفذ ومسار البيانات ومفاتيح الخدمات. الحل إن الإعدادات تيجي من البيئة: <code>process.env</code> كائن فيه كل متغيرات البيئة اللي اتحددت وقت التشغيل.',
      },
      {
        type: 'p',
        text: 'أهم تفصيلة: كل القيم نصوص. <code>PORT=8080</code> بترجع <code>"8080"</code> مش <code>8080</code>، ولو جمعتها على رقم هتطلع نص ملزوق. عشان كده بنلفها بـ <code>Number()</code> وبعدها نتأكد إنها رقم صالح. لو سبتها نص، أول مقارنة أو حساب هيديك نتيجة غريبة من غير أي خطأ.',
      },
      {
        type: 'code',
        code: `const port = Number(process.env.PORT || 3000);\nif (!Number.isInteger(port) || port < 1 || port > 65535) {\n  console.error('PORT غير صالح');\n  process.exit(1);\n}\n\nconst mode = process.env.NODE_ENV || 'development';\nconsole.log('PORT:', port, '| النوع:', typeof port);\nconsole.log('NODE_ENV:', mode);`,
        caption: 'قراءة إعدادات مع تحقق',
      },
      {
        type: 'list',
        items: [
          'القيمة الافتراضية في الكود للتطوير، وفي الإنتاج الإعداد إجباري.',
          '<code>NODE_ENV</code> مجرد متغير بنتفق على قيمه، مش حاجة Node بتفهمها لوحدها.',
          'الأسرار (مفاتيح، كلمات مرور) مكانها البيئة، مش الكود ولا الريبو.',
          '<code>process.cwd()</code> هو مجلد التشغيل، وممكن يختلف عن مجلد السكربت.',
        ],
      },
      {
        type: 'p',
        text: 'فيه كمان <code>process.exitCode</code> و<code>process.exit()</code>، وأحداث زي <code>SIGINT</code> و<code>SIGTERM</code> اللي بتوصل للسكربت لما حد يقفله. في درس التشغيل هنستخدمهم عشان السيرفر يقفل الاتصالات قبل ما يخرج بدل ما يقطع الشغل في النص. دلوقتي كفاية تعرف إن السكربت ليه دورة حياة، مش سطور بتخلص وخلاص.',
      },
      { type: 'p', text: "أفضل وقت لفحص الإعدادات هو بداية التشغيل. لو <code>DATA_DIR</code> مش موجود، السكربت لازم يوقف فورًا برسالة واضحة، مش يشتغل ويكتشف المشكلة بعد ساعة لما مستخدم يحاول يرفع ملف. الفحص في البداية بيمنع حالة أسوأ: خدمة شغالة، ومبتشتغلش صح، ومحدش عارف ليه." },
      { type: 'list', items: ["اجمع كل الإعدادات في ملف واحد واستورد منه، بدل <code>process.env</code> في كل مكان.", "اطبع أسماء الإعدادات الناقصة كلها مرة واحدة، مش واحد كل تشغيل.", "لو المفتاح اتغير، محتاج إعادة تشغيل، ومتعتمدش على قراءته كل طلب."] },
      { type: 'p', text: "الفرق بين إعداد وسر مهم: الإعداد ممكن يظهر في السجل (منفذ، اسم قاعدة)، والسر لأ. عشان كده لو بتطبع الإعدادات عند التشغيل، اطبع الأسماء بس أو قيم مختصرة، ومتطبعش مفاتيح ولا كلمات مرور. السجل بيترفع لمنصات مراقبة، وأي سر فيه بيفضل هناك سنين." },
      { type: 'run', code: 'node env.js\nPORT=8080 NODE_ENV=production node env.js' },
      {
        type: 'code',
        code: `PORT: 3000 | النوع: number\nNODE_ENV: development\ncwd: /workspace/node-course\nالمستخدم: sandbox\n--- مع متغيرات ---\nPORT: 8080 | النوع: number\nNODE_ENV: production`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          'من غير متغيرات: <code>PORT: 3000</code> و<code>النوع: number</code>.',
          'مع <code>PORT=8080</code>: الرقم اتغير لـ 8080 والنوع لسه <code>number</code>.',
          'لو شلت <code>Number()</code>: النوع هيبقى <code>string</code>، وده إثبات إن التحويل مش زيادة.',
          'جرّب <code>PORT=abc node env.js</code> وتأكد إنه بيوقف برسالة واضحة.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو القيمة الافتراضية بتتاخد دايمًا وانت حاطط المتغير، يبقى المتغير مش واصل للعملية: في bash لازم <code>PORT=8080 node env.js</code> في نفس السطر، أو <code>export</code> قبله.',
      },
      { type: 'cheer', text: 'بقى سكربتك بيتظبط من بره بدون ما تلمس الكود.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'خلي السكربت يرفض إعداد ناقص.',
      steps: [
        'ضيف متغير <code>DATA_DIR</code> اقراه من البيئة.',
        'لو مش موجود، اطبع رسالة على stderr واخرج بكود 1.',
        'شغّل السكربت مرة من غير المتغير ومرة بيه، وسجّل كود الخروج في الحالتين.',
      ],
      hint: 'لو السكربت بيكمل رغم الرسالة، انت مستخدم <code>console.error</code> من غير <code>exit</code>.',
    },
    next: { title: 'callbacks وPromises', state: 'open' },
  },

  'node-9': {
    id: 'node-9',
    kicker: 'Node · الدرس 9',
    title: 'callbacks وPromises',
    lead: 'الأنماط القديمة والحديثة، وإزاي تحوّل الأولى للتانية.',
    starterCode: `// promisify.js
// 1) حوّل fs.readFile (نسخة callback) لنسخة Promise بـ promisify
// 2) اقرا الملف الحالي بـ utf8 واطبع عدد الحروف
// 3) امسك الخطأ واطبع كوده
// 4) اكتب دالة wait(ms) بترجع Promise واستخدمها

import { promisify } from 'node:util';
import fs from 'node:fs';
import path from 'node:path';

// TODO: اقرا ملف الدرس نفسه بـ import.meta.dirname مش باسم نسبي
`,
    blocks: [
      {
        type: 'p',
        text: 'قبل ما تيجي الـ Promises، كل عملية غير متزامنة في Node كانت بتاخد دالة تتنفذ لما تخلص، اسمها callback. القاعدة إن الدالة بتاخد الخطأ كأول معامل: <code>(err, data)</code>. النمط ده شغال، لكن لو عندك ثلاث عمليات ورا بعض بتلاقي نفسك جوه ثلاث دوال متداخلة، وده اللي بيتقال عليه callback hell.',
      },
      {
        type: 'p',
        text: 'الـ Promise بتحل الشكل: العملية بترجع كائن بيتحل أو يفشل، وانت بتستنى عليه بـ <code>await</code> في سطر واحد. ومش محتاج تعيد كتابة كل حاجة: <code>promisify</code> من <code>node:util</code> بياخد دالة بنمط error-first ويرجع نسخة Promise منها. عشان كده الحزم القديمة لسه قابلة للاستخدام.',
      },
      {
        type: 'code',
        code: `import { promisify } from 'node:util';\nimport fs from 'node:fs';\n\nconst readFile = promisify(fs.readFile);\n\nconst text = await readFile('promisify.js', 'utf8');\nconsole.log('عدد الحروف:', text.length);`,
        caption: 'من callback لـ await',
      },
      {
        type: 'list',
        items: [
          '<code>await</code> شغال في ESM top-level، أو جوه دالة <code>async</code>.',
          'الأخطاء مع <code>await</code> بتتمسك بـ <code>try/catch</code> مش بالمعامل الأول.',
          '<code>new Promise</code> بيتكتب لما تغلّف API قديم، ومش لازم في كل حاجة.',
          'نسيان <code>return</code> جوه <code>.then</code> بيسيب Promise معلقة من غير ما حد يستناها.',
        ],
      },
      {
        type: 'p',
        text: 'فيه حالة مهمة: دالة بترجع Promise ومش مستنيها. الكود بيكمل، والخطأ اللي جواها بيطلع كـ unhandled rejection، وممكن ما تلاحظهوش غير لما العملية تقع. أي دالة بترجع Promise ولازم تخلص قبل ما تكمل، استنى عليها بـ <code>await</code> أو رجّعها.',
      },
      { type: 'p', text: "الـ Promise اللي محدش استناها بتبقى مشكلة مؤجلة. Node بتحذّرك بـ unhandledRejection، ولو مفيش معالج، العملية بتقع في الإصدارات الحديثة. وده في الحقيقة مفيد: الخطأ بيظهر بدل ما يفضل مدفون. لكن في سيرفر شغال، الوقوع مش حل، فحط معالج على مستوى العملية يسجّل الخطأ ويعطي فرصة للإغلاق النظيف." },
      { type: 'list', items: ["<code>process.on(\"unhandledRejection\")</code> للسجل، مش لتجاهل الخطأ.", "رجّع الـ Promise دايمًا لو حد محتاج ينتظرها.", "استخدم <code>try/catch</code> حوالين <code>await</code> مش حوالين الاستدعاء بس."] },
      { type: 'p', text: "في حاجة اسمها async iterator، وهي بتخليك تلف على مصدر بيانات بييجي على دفعات بـ <code>for await</code>. نفس الشكل اللي هتستخدمه مع الستريم في الدرس الجاي. الفكرة إن الواجهة واحدة سواء المصدر ملف أو استعلام قاعدة بيانات أو استجابة شبكة، وده بيخلي الكود بتاعك ما يعرفش تفاصيل المصدر." },
      { type: 'run', code: 'cd l09\nnode promisify.js' },
      {
        type: 'code',
        code: `عدد الحروف: 462\nخلص الانتظار`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          'عدد الحروف ظهر برقم قريب من حجم ملفك، والملف اتحل بـ <code>import.meta.dirname</code> فالأمر شغال من جوه مجلد الدرس.',
          '<code>خلص الانتظار</code> ظهر بعد وقفة قصيرة، مش فورًا.',
          'لو غيّرت المسار لملف مش موجود، لازم يطلع <code>ENOENT</code> من غير ما العملية تقع.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو جالك <code>SyntaxError: await is only valid in async functions</code>، انت جوه دالة عادية. حوّلها لـ <code>async function</code> أو انقل الكود للمستوى الأعلى في ESM.',
      },
      { type: 'cheer', text: 'بقيت تتعامل مع النظامين. ده بيخليك تقرا أي كود Node قديم أو جديد.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'غلّف API قديم بنفسك.',
      steps: [
        'اكتب دالة <code>wait(ms, cb)</code> بنمط callback بتنادي <code>cb(null, ms)</code> بعد الوقت.',
        'حوّلها لـ Promise بـ <code>promisify</code>.',
        'استخدمها بـ <code>await</code> واطبع الوقت اللي عدّى.',
        'اعمل نسخة بترمي خطأ بعد الوقت، وامسكها بـ try/catch.',
      ],
      hint: 'لو <code>promisify</code> مش شغال، الدالة لازم تاخد callback كآخر معامل وتناديها بـ (err, value).',
    },
    next: { title: 'async/await والتوازي', state: 'open' },
  },

  'node-10': {
    id: 'node-10',
    kicker: 'Node · الدرس 10',
    title: 'async/await والتوازي',
    lead: 'الفرق بين الانتظار ورا بعض والانتظار في نفس الوقت.',
    starterCode: `// parallel.js
// 1) اكتب wait(ms) ودالة one(ms) بترجع ms بعد انتظار
// 2) نفّذ 3 عمليات متسلسلة وقِس الوقت
// 3) نفّذ نفس التلاتة بـ Promise.all وقِس
// 4) استخدم allSettled مع عملية ناجحة وعملية فاشلة

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'أول ما تتعلم <code>await</code>، بتحس إنك لازم تحطه على كل سطر. لكن <code>await</code> معناه "استنى هنا"، ولو استنيت على ثلاث عمليات مش محتاج بعض، انت بتضيّع وقت. الثلاث عمليات بتاخد 100 مللي كل واحدة، فتسلسلهم 300 مللي، وتشغيلهم مع بعض 100 مللي. نفس النتيجة، تلت الوقت.',
      },
      {
        type: 'p',
        text: 'الفرق مش تحسين صغير. لو عندك صفحة بتجيب بيانات من ثلاث خدمات خارجية، المتسلسل بيضرب مجموع الأزمنة، والمتوازي بياخد أبطأ واحد فيهم. في المقابل، فيه عمليات لازم تتسلسل: لو محتاج المعرّف من الطلب الأول عشان تجيب التفاصيل، مفيش توازي ممكن. القرار بيتاخد بالسؤال: هل العملية التانية محتاجة ناتج الأولى؟',
      },
      {
        type: 'code',
        code: `const t1 = Date.now();\nconst a = await one(100);\nconst b = await one(100);\nconst c = await one(100);\nconsole.log('متسلسل:', Date.now() - t1, 'ms');\n\nconst t2 = Date.now();\nconst all = await Promise.all([one(100), one(100), one(100)]);\nconsole.log('متوازي:', Date.now() - t2, 'ms', all.join(','));`,
        caption: 'نفس الشغل، زمنين مختلفين',
      },
      {
        type: 'p',
        text: 'و<code>Promise.all</code> ليها سلوك مهم: لو واحدة فيهم فشلت، النتيجة كلها بتفشل بسرعة، والباقي بيكمل شغل في الخلفية من غير ما حد يستنى نتيجته. لما تكون عايز نتيجة كل واحدة سواء نجحت أو فشلت، استخدم <code>Promise.allSettled</code>، وبترجع لكل واحدة حالة <code>fulfilled</code> أو <code>rejected</code>.',
      },
      {
        type: 'list',
        items: [
          'عمليات مستقلة → <code>Promise.all</code>.',
          'محتاج تعرف كل النتايج حتى الفاشلة → <code>allSettled</code>.',
          'أول واحدة تنجح → <code>Promise.race</code>.',
          'توازي بلا حد على 1000 عنصر بيغرق الخدمة: قسّمهم دفعات.',
        ],
      },
      { type: 'p', text: "التوازي مش مجاني: لو شغّلت ألف عملية في نفس الوقت على خدمة خارجية، هتاخد أخطاء 429 أو توصل لحد الاتصالات. الحل نمط دفعات: قسّم القايمة لمجموعات بحجم ثابت، ونفّذ كل مجموعة بـ <code>Promise.all</code>، وبعدها انتقل للتانية. كده بتاخد فايدة التوازي في الحدود الآمنة." },
      { type: 'list', items: ["اختار حجم الدفعة على حسب حدود الخدمة اللي بتكلمها.", "استخدم <code>Promise.race</code> مع تايمر لعملية مهلة.", "خد بالك من العمليات اللي بتعدّل نفس الملف: التوازي فيها غلط."] },
      { type: 'p', text: "خد بالك من الفرق بين <code>all</code> و<code>allSettled</code> في التعامل مع الأخطاء: لو عندك ثلاث عمليات وواحدة بتفشل دايمًا، <code>all</code> هتفشل كل مرة وانت مش هتشوف نتايج التانيتين. في التقارير والمعالجة على دفعات، <code>allSettled</code> هو الاختيار الصح لأنك محتاج تعرف مين نجح ومين فشل." },
      { type: 'run', code: 'node parallel.js' },
      {
        type: 'code',
        code: `متسلسل: 301 ms 100 100 100\nمتوازي: 100 ms 100,100,100\nsettled: 51 ms fulfilled,rejected`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          'المتسلسل قريب من 300 مللي، والمتوازي قريب من 100.',
          'القيم في الحالتين هي نفسها: 100,100,100.',
          '<code>allSettled</code> رجّع حالة لكل عملية، واحدة <code>fulfilled</code> وواحدة <code>rejected</code>، والسكربت ما وقعش.',
          'لو استخدمت <code>Promise.all</code> مكان <code>allSettled</code> على نفس المصفوفة، السكربت هيرمي خطأ. جرّبها وشوف.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو المتوازي بياخد نفس وقت المتسلسل، يبقى انت كاتب <code>await</code> جوه المصفوفة: <code>[await one(), await one()]</code> مش متوازي. شيل <code>await</code> من جوه واتركه على <code>Promise.all</code>.',
      },
      { type: 'cheer', text: 'بقيت تفرّق بين انتظار وانتفاع. ده بيفرق في سرعة أي تطبيق.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'شغّل دفعات بحد أقصى.',
      steps: [
        'اعمل مصفوفة 10 عمليات كل واحدة بتاخد 100 مللي.',
        'نفّذها كلها بـ <code>Promise.all</code> وقِس الوقت.',
        'قسّمها دفعات من 3 ونفّذ كل دفعة لوحدها.',
        'قارن الوقت، واشرح لنفسك إمتى تكون الدفعات أفضل.',
      ],
      hint: 'لو الدفعات أبطأ، ده طبيعي: انت بتشتري تحكمًا في الحمل مقابل وقت.',
    },
    next: { title: 'streams: قراءة ملف كبير', state: 'open' },
  },

  'node-11': {
    id: 'node-11',
    kicker: 'Node · الدرس 11',
    title: 'streams: قراءة ملف كبير',
    lead: 'الملف بيتقري على دفعات، فالذاكرة تفضل ثابتة مهما كبر.',
    starterCode: `// stream-lines.js
// 1) شغّل node make-big.js الأول عشان يولد big.txt
// 2) اقرا big.txt سطر سطر بـ readline وcreateReadStream
// 2) عدّ السطور واطبع العدد والوقت والذاكرة
// 3) اعمل نفس الشغل بـ readFileSync في ملف تاني وقارن

import fs from 'node:fs';
import readline from 'node:readline';

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'لما بتقرا ملف بـ <code>readFile</code>، الملف كله بيتحول لنص في الذاكرة. ملف 42 ميجا معناه نص 42 ميجا، وأي عملية عليه زي <code>split</code> بتعمل نسخ إضافية. على جهازك ده عادي، على سيرفر شغال عليه عشر عمليات في نفس الوقت بقى مش عادي. الـ stream بيحل ده: بيقرا الملف قطع صغيرة (chunks) وبيسيب كل قطعة تروح لما تتعالج.',
      },
      {
        type: 'p',
        text: 'في القياس اللي تحت، نفس الملف 42 ميجا و600 ألف سطر: القراءة الكاملة خدت 352 مللي واستهلكت 160 ميجا من الذاكرة، والستريم خد 366 مللي و68 ميجا. لاحظ إن الوقت تقريبًا واحد. يعني الستريم مش أسرع، الستريم بيوفر ذاكرة. وده اللي يخليك تقرا ملف أكبر من ذاكرة السيرفر أصلًا.',
      },
      {
        type: 'code',
        code: `const rl = readline.createInterface({ input: fs.createReadStream('big.txt', 'utf8') });\nlet lines = 0;\nfor await (const line of rl) {\n  if (line) lines++;\n}\nconsole.log('سطور:', lines);`,
        caption: 'قراءة سطر سطر',
      },
      {
        type: 'list',
        items: [
          '<code>for await</code> بيشتغل مع الستريم، فبتتعامل معاه كأنه قايمة.',
          '<code>readline</code> بيفصل السطور وبيتعامل مع العربي صح لو الترميز utf8.',
          'الضغط (backpressure) معناه إن الستريم بيبطأ القراءة لو المعالجة بطيئة.',
          'للنسخ من ملف لملف استخدم <code>pipeline</code> بدل ما تكتب حلقة.',
        ],
      },
      {
        type: 'p',
        text: 'الفرق بين قراءة وكتابة ستريم مهم في العد: <code>createReadStream</code> بيقرا، و<code>createWriteStream</code> بيكتب. ولما تكتب على ستريم، لازم تتأكد إن الكتابة خلصت قبل ما تعتبر العملية تمت: استنى حدث <code>finish</code> أو استخدم <code>await</code> على نسخة promises. من غير كده هتقرا الملف قبل ما يتكتب كامل، وتلاقي ناقص.',
      },
      { type: 'p', text: "الضغط (backpressure) معناه إن الستريم مش هيقرا أسرع من ما بتستهلك. لو المعالجة بطيئة، القراءة بتبطأ لوحدها، والذاكرة بتفضل ثابتة. لو حاولت تتخطى ده بجمع كل القطع في مصفوفة، انت رجعت لنفس مشكلة قراءة الملف كامل، بس بشكل مستتر." },
      { type: 'list', items: ["<code>pipeline</code> بيقفل الملفات لوحده لو حصل خطأ.", "استخدم <code>highWaterMark</code> لو محتاج تتحكم في حجم القطعة.", "اختبر على ملف أكبر من ذاكرة السيرفر عشان تتأكد."] },
      { type: 'p', text: "الستريم مش للقراءة بس: <code>createWriteStream</code> للكتابة، و<code>pipeline</code> للربط بينهم. لو بتعمل تحويل (زي ضغط أو تشفير)، الربط بيضمن إن الأخطاء تنتقل للطرفين والملفات تتقفل. الكتابة بستريم مفيدة لما بتولّد ملف كبير من مصدر بيانات مش موجود كله في الذاكرة." },
      { type: 'run', code: 'cd l11\nnode make-big.js\nnode read-all.js\nnode stream-lines.js' },
      {
        type: 'code',
        code: `اتعمل big.txt | 600000 سطر | 42MB\nreadFile: 600000 سطر | 352 ms | RSS 160MB\nstream: 600000 سطر | 366 ms | RSS 68MB`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          'العدد في الحالتين نفس الرقم (600000 سطر).',
          'الذاكرة في الستريم أقل بشكل واضح من القراءة الكاملة.',
          'الوقت قريب في الحالتين، وده يثبت إن الفايدة ذاكرة مش سرعة.',
          'لو شغّلت على ملف أكبر من ذاكرة جهازك، الستريم هيشتغل والقراءة الكاملة هتفشل.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو العربي طالع رموز غريبة، الترميز مش محدد: <code>createReadStream(file, "utf8")</code>. ولو عدد السطور صفر، انت بتقرا الملف قبل ما الكتابة تخلص.',
      },
      { type: 'cheer', text: 'بقيت تعالج ملفات كبيرة من غير ما توقع السيرفر.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'انسخ ملف كبير بستريم.',
      steps: [
        'استخدم <code>pipeline</code> من <code>node:stream/promises</code> لنسخ <code>big.txt</code>.',
        'قِس الوقت والذاكرة.',
        'قارن الناتج بـ <code>readFile</code> ثم <code>writeFile</code>.',
        'تأكد إن حجم الملفين متساوي بـ <code>stat</code>.',
      ],
      hint: 'لو النسخة ناقصة، انت مش مستني انتهاء الـ pipeline. اعمل await عليه.',
    },
    next: { title: 'event loop وترتيب التنفيذ', state: 'open' },
  },

  'node-12': {
    id: 'node-12',
    kicker: 'Node · الدرس 12',
    title: 'event loop وترتيب التنفيذ',
    lead: 'ليه الكود بيتنفذ بالترتيب ده، وإزاي تمنع تعليق السيرفر.',
    starterCode: `// order.js
// 1) اطبع سطر من الملف
// 2) سجّل setTimeout بـ 0، وPromise، وnextTick
// 3) ضيف حلقة حساب ثقيلة قبل آخر سطر
// 4) قِس وقت كل حاجة عشان تشوف التأخير

const t0 = Date.now();

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'Node بتشتغل على خيط واحد، لكن الكود مش بيتنفذ بالترتيب اللي انت متوقعه. الكود المتزامن في الملف بيتنفذ الأول بالكامل، وبعدها بترجع الحاجات المؤجلة: callbacks التايمرز، وأحداث الشبكة، والـ promises. الحاجة دي اسمها الـ event loop، وفهمها هو الفرق بين كود بيشتغل وكود بيعلّق.',
      },
      {
        type: 'p',
        text: 'جرب الكود اللي تحت واقرا الترتيب: سطر الملف الأول، بعدها سطر الملف التاني، وبعدها الـ microtask، وبعدها nextTick، وبعدها التايمر. القاعدة العملية: أي حاجة جوه <code>.then</code> أو <code>setTimeout</code> بتتنفذ بعد ما الملف يخلص. أما ترتيب nextTick مع الـ microtask فيعتمد على السياق اللي الكود بيتنفذ فيه، فمتأسسش منطقك عليه: ده تفصيل داخلي مش عقد.',
      },
      {
        type: 'p',
        text: 'النقطة الأهم في الدرس كله: الحساب الثقيل بيقفل كل حاجة. في المثال، الحلقة خدت 273 مللي، والتايمر اللي مكتوب عليه صفر مللي اتنفذ بعد 274 مللي. المعنى إن أي شغل متزامن طويل بيخلي كل الطلبات التانية تستنى، حتى اللي جاهزة. في سيرفر، الحلقة دي معناها إن كل المستخدمين اتحبسوا 273 مللي عشان طلب واحد.',
      },
      {
        type: 'code',
        code: `const t0 = Date.now();\nconsole.log('1 ملف');\nsetTimeout(() => console.log('timer بعد', Date.now() - t0, 'ms'), 0);\nPromise.resolve().then(() => console.log('microtask بعد', Date.now() - t0, 'ms'));\n\nlet x = 0;\nfor (let i = 0; i < 4e8; i++) x += i;\nconsole.log('ملف خلص بعد', Date.now() - t0, 'ms');`,
        caption: 'قياس التأخير',
      },
      {
        type: 'list',
        items: [
          'الكود المتزامن الأول، وبعده الحاجات المؤجلة.',
          'الحساب الطويل بيأخر كل حاجة تانية بنفس المدة.',
          'الحل: قسّم الشغل دفعات، أو انقله لـ <code>worker_threads</code>.',
          'متستخدمش حلقة انتظار (busy wait) بدل تايمر.',
        ],
      },
      { type: 'p', text: "القاعدة العملية اللي تخرج بيها من الدرس: الكود المتزامن بياخد الأولوية دايماً، وأي حاجة مؤجلة بتستنى لحد ما يخلص. مش مهم تعرف الترتيب الدقيق بين nextTick والـ promise، المهم تعرف إن الاتنين مستنيين. لو محتاج ترتيب مضمون بين عمليتين، اربطهم بـ await بدل ما تعتمد على أولوية الطوابير." },
      { type: 'list', items: ["أي عملية بتاخد أكتر من 50 مللي متزامن لازم تتقسم.", "<code>readFileSync</code> جوه مسار طلب = تعليق لكل المستخدمين.", "قِس الزمن قبل ما تقرر إن الشغل خفيف."] },
      { type: 'run', code: 'node order.js\nnode light.js' },
      {
        type: 'code',
        code: `1 ملف\nملف خلص الحساب الثقيل بعد 273 ms\nmicrotask بعد 274 ms\nnextTick بعد 274 ms\ntimer بعد 274 ms\n--- بدون حساب ثقيل ---\n1 ملف\nملف خلص بعد 3 ms\nmicrotask بعد 3 ms\nnextTick بعد 4 ms\ntimer بعد 5 ms`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          'في النسخة التقيلة، التايمر اتنفذ بعد 274 مللي مش صفر.',
          'في النسخة الخفيفة، التايمر اتنفذ بعد 5 مللي.',
          'الفرق بين الرقمين هو مدة الحلقة نفسها، وده إثبات إن الحلقة بتأخر كل حاجة.',
          'لو شلت الحلقة، التايمر هيرجع يظهر بسرعة.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو السيرفر بيبطأ مع طلبات قليلة، دوّر على حلقة أو <code>JSON.parse</code> على نص ضخم أو <code>readFileSync</code> جوه مسار طلب. كلهم شغل متزامن بيقفل الخيط.',
      },
      { type: 'cheer', text: 'بقيت تفهم ليه الكود بيتأخر. ده اللي بيخليك تلاقي مشاكل الأداء قبل ما تحصل.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'أثبت التعليق بنفسك.',
      steps: [
        'اعمل سيرفر http بيرد بعد تايمر 10 مللي.',
        'ضيف مسار تاني بيعمل حلقة 300 مللي.',
        'اطلب المسار التاني وبعده المسار الأول بـ curl، وقِس زمن الرد.',
        'شيل الحلقة وأعد القياس، وقارن.',
      ],
      hint: 'لو الزمن مش متأثر، انت بتقيس رد المسار الأول قبل ما التاني يبدأ. شغّل الطلبين ورا بعض بسرعة.',
    },
    next: { title: 'أول سيرفر http', state: 'open' },
  },
};
