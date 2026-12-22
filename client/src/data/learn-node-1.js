// شروح دروس Node.js — الدروس 1 لحد 6.
// المعيار: كل كود هنا اتشغّل فعلًا والناتج المكتوب هو اللي ظهر، والبداية سقالة مش الحل.

export const nodeBodies1 = {
  'node-1': {
    id: 'node-1',
    kicker: 'Node · الدرس 1',
    title: 'إيه هو Node.js وليه بنستخدمه',
    lead: 'JavaScript كانت محبوسة في المتصفح. Node خرجتها تشتغل على الجهاز نفسه.',
    starterCode: `// hello.js
// 1) اطبع إصدار Node اللي عندك
// 2) اطبع سطر ترحيب
// 3) اطبع سطر أخير

// TODO: اكتب أول سطر هنا
`,
    blocks: [
      {
        type: 'p',
        text: 'قبل Node، JavaScript كانت بتشتغل في مكان واحد: المتصفح. عشان تعمل سيرفر أو سكربت بيعدّل ملفات، كنت محتاج لغة تانية زي Python أو PHP أو Java. Node أخدت محرك V8 (نفس المحرك اللي في Chrome) وحطّت حواليه مكتبات تتعامل مع الملفات والشبكة والنظام، فبقيت تكتب JavaScript وتشغّلها على الجهاز مباشرة.',
      },
      {
        type: 'p',
        text: 'الفكرة اللي لازم تفهمها من أول يوم: Node بتشتغل على خيط واحد (single thread) بس مش بتستنى. لو الكود طلب قراءة ملف أو رد شبكة، Node بتبعت الطلب وتكمل شغل تاني، ولما البيانات توصل بترجع تكمل. الاسم العلمي للحكاية دي هو event loop، ومعناه العملي إن سيرفر Node واحد بيقدر يخدم آلاف الطلبات في نفس الوقت طالما الشغل أغلبُه انتظار مش حساب.',
      },
      {
        type: 'list',
        items: [
          'مناسبة لـ: الـ APIs، أدوات سطر الأوامر، السيرفرات اللي بتتكلم شبكة كتير، والمعالجة على دفعات (streams).',
          'ضعيفة في: الحسابات الثقيلة اللي بتاخد ثواني على المعالج، لأنها بتوقف كل حاجة تانية.',
          'مش لغة جديدة: نفس JavaScript، نفس المصفوفات والكائنات والدوال.',
          'الـ npm أكبر مستودع حزم في الدنيا، وده سبب إن أي حاجة تحتاجها ليها حل جاهز.',
        ],
      },
      {
        type: 'code',
        code: `console.log('Node', process.version);\nconsole.log('مرحبا من Node');\nsetTimeout(() => console.log('timer: بعد 0 مللي'), 0);\nPromise.resolve().then(() => console.log('microtask'));\nconsole.log('آخر سطر في الملف');`,
        caption: 'خمسة أسطر بتوضح ترتيب التنفيذ',
      },
      {
        type: 'p',
        text: 'شغّل الكود ده وركّز في الترتيب. المتوقع إن اللي بيكتبه ذهنك إن timer هيطلع قبل آخر سطر لأنه "صفر مللي"، لكن الحقيقة إن آخر سطر بيطلع الأول، وبعده microtask، وبعدهم timer. السبب إن الكود اللي في الملف بيتنفذ كله الأول، وبعدها الـ event loop بترجع للحاجات المؤجلة. الفكرة دي لوحدها هي نص فهم Node، وهنفكها بالتفصيل في الباب التالت.',
      },
      { type: 'p', text: "فيه تفصيلة بتفرق في الفهم: Node مش \"JavaScript أسرع\"، هي JavaScript في مكان تاني. المحرك V8 بيحوّل الكود لتعليمات الجهاز، ومكتبة libuv هي اللي بتدير الطلبات اللي بتستنى (ملفات، شبكة، تايمرز). لما تكتب <code>readFile</code>، V8 بتنفذ الاستدعاء، وlibuv بتاخد الطلب وترجّع النتيجة بعدين. عشان كده دالة بسيطة زي <code>readFile</code> مش بتحبس البرنامج، لكن حلقة <code>for</code> طويلة بتحبسه، لأن الحلقة شغل V8 مش شغل libuv." },
      { type: 'list', items: ["استخدم Node لما الشغل أغلبُه انتظار شبكة أو ملفات.", "لو الشغل حساب ثقيل، افصله في خدمة تانية أو worker.", "متحاولش تعمل كل حاجة في Node لأنها \"بتعرف\" — اختر الأداة على حسب الشغل."] },
      { type: 'run', code: 'node hello.js' },
      {
        type: 'check',
        items: [
          'شوفت سطر بيبدأ بـ <code>Node v</code> وفيه رقم إصدارك.',
          'سطر الترحيب ظهر.',
          'ترتيب السطور: آخر سطر في الملف، بعدين microtask، بعدين timer.',
          'مفيش أي رسالة خطأ حمراء في الترمنال.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو الترمنال قال <code>node: command not found</code>، يبقى Node مش متثبتة أو مش في الـ PATH. اتأكد بـ <code>node -v</code>، ولو ظهر رقم يبقى تمام.',
      },
      { type: 'cheer', text: 'أول ملف Node ليك اشتغل. من هنا كل حاجة هتتبني فوق السطر ده.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'غيّر الكود وشوف الترتيب بيتحرك إزاي.',
      steps: [
        'ضيف سطر تاني بـ <code>Promise.resolve().then(...)</code> بعد الأول.',
        'شغّل الملف تاني وسجّل الترتيب الجديد.',
        'شيل الـ <code>setTimeout</code> خالص وشغّل، وقارن.',
        'غيّر الرقم من 0 لـ 1000 وشوف الفرق في الترتيب.',
      ],
      hint: 'لو الترتيب مش واضح، اطبع رقم مع كل سطر زي <code>console.log(1, "...")</code> عشان متتلخبطش.',
    },
    next: { title: 'تشغيل ملف ووسائط سطر الأوامر', state: 'open' },
  },

  'node-2': {
    id: 'node-2',
    kicker: 'Node · الدرس 2',
    title: 'تشغيل ملف ووسائط سطر الأوامر',
    lead: 'السكربت بياخد مدخلاته من الترمنال، وبيرجّع نتيجة بكود خروج يفهمه النظام.',
    starterCode: `// args.js
// المطلوب: لو مفيش وسيط، اطبع رسالة استخدام على stderr واخرج بكود 1
// ولو فيه وسيط، اطبع ترحيب وعدد الوسائط واخرج بكود 0

const [, , ...args] = process.argv;

// TODO: اكتب الشرط هنا
`,
    blocks: [
      {
        type: 'p',
        text: 'لما بتكتب <code>node args.js Ahmed</code>، Node بتحط كل الكلام في مصفوفة اسمها <code>process.argv</code>. أول عنصرين ثابتين دايمًا: مسار Node نفسه، ومسار الملف اللي بيتنفذ. أي حاجة بعد كده هي مدخلاتك، وعشان كده بنكتب <code>const [, , ...args] = process.argv</code> عشان ناخد الباقي بس.',
      },
      {
        type: 'p',
        text: 'في حاجة أهم من الوسائط نفسها وهي كود الخروج (exit code). أي برنامج على النظام بيرجع رقم لما يخلص: صفر معناها نجاح، وأي رقم تاني معناها فشل. الأدوات اللي بتشغّل سكربتك (CI، cron، سكربت تاني) مش بتقرا كلامك، هي بتقرا الرقم ده. سكربت بيرجع صفر وهو فاشل معناه إن الأتمتة كلها هتفتكر إن الشغل تم.',
      },
      {
        type: 'p',
        text: 'وفي تفصيلة تالتة: فين بتكتب الرسالة. <code>console.log</code> بيروح على stdout، و<code>console.error</code> بيروح على stderr. لما حد يعمل <code>node args.js > out.txt</code>، اللي بيروح للملف هو stdout بس. عشان كده رسائل الخطأ مكانها stderr، والنتيجة العادية مكانها stdout.',
      },
      {
        type: 'code',
        code: `const [, , ...args] = process.argv;\n\nif (args.length === 0) {\n  console.error('استخدم: node args.js <اسمك>');\n  process.exit(1);\n}\n\nconsole.log(\`أهلًا \${args[0]}\`);\nconsole.log('عدد الوسائط:', args.length);`,
        caption: 'النسخة الكاملة',
      },
      {
        type: 'p',
        text: 'في فرق بين <code>process.exit(1)</code> و<code>process.exitCode = 1</code>. الأول بيقطع العملية فورًا، ولو فيه كتابة على الترمنال لسه بتتم ممكن تضيع. التاني بيحدد الرقم ويسيب العملية تخلص شغلها طبيعي. في السكربتات الصغيرة الاتنين شغالين، لكن في سكربت بيكتب ملفات استخدم <code>exitCode</code>.',
      },
      { type: 'p', text: "الأوامر اللي بتشغّل سكربتك بتقرا كود الخروج مش الكلام. لو سكربت نسخ احتياطي فشل ورجع صفر، الـ cron هيفتكر إن النسخة تمت وهيكمل حياته، والكارثة بتظهر يوم ما تحتاج النسخة. عشان كده أي سكربت بيتشغّل تلقائيًا لازم يرجّع كود غير صفر عند أي فشل، والكود يبقى معبّر: 1 خطأ عام، 2 استخدام غلط، 3 فشل شبكة مثلًا." },
      { type: 'list', items: ["خلي الأرقام موثقة في README عشان الأتمتة تعرف معناها.", "استخدم <code>process.exitCode</code> مش <code>exit()</code> لو لسه بتكتب ملفات.", "افحص <code>echo $?</code> بعد كل أمر وانت بتجرّب."] },
      { type: 'p', text: "جرّب تقرا وسائط بصيغة <code>--port=3000</code>: محتاج تحللها بنفسك، لأن <code>process.argv</code> مجرد نصوص. لو الأداة بتاعتك هتكبر، افصل التحليل في دالة صغيرة بترجع كائن إعدادات وتتحقق من القيم. وده اللي بيفرق بين سكربت بيكسر مع أول وسيط غريب، وأداة بتفهم المستخدم وتقول له إيه الصح." },
      { type: 'run', code: 'node args.js\n# وبعدها\nnode args.js Ahmed\necho "exit=$?"' },
      {
        type: 'check',
        items: [
          'من غير وسيط: رسالة <code>استخدم: node args.js &lt;اسمك&gt;</code> ظهرت، و<code>echo $?</code> طلع <code>1</code>.',
          'مع وسيط: ظهر <code>أهلًا Ahmed</code> و<code>عدد الوسائط: 1</code>، و<code>echo $?</code> طلع <code>0</code>.',
          'الرسالة الغلط ظهرت في stderr: جرّب <code>node args.js 2>/dev/null</code> ولو اختفت يبقى مكانها صح.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو <code>args[0]</code> طلع <code>undefined</code>، يبقى بتقرا <code>process.argv[0]</code> أو <code>[1]</code> بدل ما تشيل أول عنصرين. ولو الكود بيرجع صفر وهو بيرمي خطأ، محتاج <code>exitCode = 1</code> في الـ catch.',
      },
      { type: 'cheer', text: 'بقى سكربتك بيكلم النظام بلغة النظام: مدخلات وكود خروج.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'وسّع السكربت ليقبل اسمين.',
      steps: [
        'خلي السكربت يطبع ترحيب بأول وسيط وتاني وسيط لو موجودين.',
        'لو فيه وسيط واحد بس، اطبع رسالة بتقول ناقص اسم تاني واخرج بكود 2.',
        'شغّل الحالات التلاتة وسجّل كود الخروج لكل واحدة.',
        'جرّب <code>node args.js 2>/dev/null</code> وشوف إيه اللي اختفى.',
      ],
      hint: 'عدد الوسائط موجود في <code>args.length</code>. متحاولش تعرف الناقص من النص، خده من الطول.',
    },
    next: { title: 'الوحدات: ESM وCommonJS', state: 'open' },
  },

  'node-3': {
    id: 'node-3',
    kicker: 'Node · الدرس 3',
    title: 'الوحدات: ESM وCommonJS',
    lead: 'ملف واحد لكل مسؤولية، وربط بينهم بـ import وexport.',
    starterCode: `// math.js
// 1) اكتب دالة add بترجع مجموع رقمين
// 2) اصدّرها مع ثابت PI

// app.js
// 3) استورد add وPI من ./math.js
// 4) اطبع الناتج واسم الملف الحالي

// TODO: ابدأ من math.js
`,
    blocks: [
      {
        type: 'p',
        text: 'أي مشروع بيبدأ بملف واحد وينتهي بعشرين. عشان يفضل مفهوم، كل ملف بيبقى مسؤولية واحدة، وبيصدّر الحاجات اللي غيره محتاجها. Node فيها نظامين للوحدات: CommonJS القديم بـ <code>require</code> و<code>module.exports</code>، وESM الحديث بـ <code>import</code> و<code>export</code>. النظامين شغالين، لكن الجديد هو الافتراضي في المشاريع الجديدة.',
      },
      {
        type: 'p',
        text: 'عشان تستخدم <code>import</code>، لازم <code>package.json</code> يكون فيه <code>"type": "module"</code>، أو يكون امتداد الملف <code>.mjs</code>. لو نسيت ده، Node هتقرا الملف كـ CommonJS وهتطلع لك رسالة <code>Cannot use import statement outside a module</code>، وده أشهر خطأ بيقابل أي حد بيبدأ.',
      },
      {
        type: 'code',
        code: `// math.js\nexport function add(a, b) {\n  return a + b;\n}\n\nexport const PI = 3.14;\n\n// app.js\nimport { add, PI } from './math.js';\nconsole.log(add(2, 3), PI);`,
        caption: 'ملفين: وحدة وحاجة بتستخدمها',
      },
      {
        type: 'list',
        items: [
          'المسار النسبي لازم يبدأ بـ <code>./</code> أو <code>../</code>، وإلا Node هتدور في الحزم.',
          'في ESM لازم تكتب الامتداد: <code>./math.js</code> مش <code>./math</code>.',
          'الاستيراد الافتراضي <code>import x from</code> للتصدير الافتراضي، واللي بين قوسين للتصدير المسمّى.',
          'لو ملفين استوردوا بعض، واحد منهم هيلاقي قيمة ناقصة. رتّب التبعيات في اتجاه واحد.',
        ],
      },
      {
        type: 'p',
        text: 'فيه كمان <code>import.meta.url</code>، وهو عنوان الملف الحالي. بنستخدمه لما نحتاج نبني مسار لملف جنب الكود، لأن <code>process.cwd()</code> بيتغير حسب المكان اللي شغّلت منه السكربت، لكن مكان الملف ثابت. الفرق ده هو سبب أعطال كتير في السكربتات اللي بتشتغل من مجلدات مختلفة.',
      },
      { type: 'p', text: "الوحدة بتتنفذ مرة واحدة وبتتخزن في الكاش. يعني لو ملفين استوردوا نفس الوحدة، الاتنين بياخدوا نفس الكائن ونفس الحالة. الحكاية دي مفيدة (اتصال قاعدة بيانات واحد مشترك) وخطر في نفس الوقت (متغير عام بيتغير من مكانين). لما تلاقي قيمة بتتغير من غير ما تعرف مين غيّرها، دوّر على وحدة فيها حالة مشتركة." },
      { type: 'list', items: ["الوحدة اللي فيها حالة لازم تصدّر دوال تتحكم فيها، مش المتغير نفسه.", "الملف اللي بيستورد كتير من ملفات تانية اسمه barrel، وبيخلي التتبع أصعب لو زاد.", "لو محتاج حالة منفصلة لكل استخدام، صدّر دالة بترجع كائن جديد."] },
      { type: 'p', text: "لو عندك ملفين بيتنادوا على بعض (أ بيستورد ب، وب بيستورد أ)، واحد منهم هيلاقي القيمة ناقصة في لحظة الاستيراد. الأخطاء دي شكلها غريب لأنها مش أخطاء صياغة، هي حالة ترتيب. الحل المعماري إنك ترتّب التبعيات في اتجاه واحد: طبقة بيانات، فوقها خدمة، فوقها مسار. أي دورة في الاتجاه ده علامة على مسؤولية مش واضحة." },
      { type: 'run', code: 'node app.js' },
      {
        type: 'check',
        items: [
          'ظهر <code>2 + 3 = 5</code> و<code>PI = 3.14</code>.',
          'ظهر <code>الملف الحالي: app.js</code>، يعني <code>import.meta.url</code> رجّع اسم الملف مش مجلد التشغيل.',
          'لو شغّلت من مجلد تاني، السطر التالت لسه بيقول <code>app.js</code>.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو جالك <code>ERR_MODULE_NOT_FOUND</code>، غالبًا المسار ناقص <code>./</code> أو ناقص <code>.js</code>. ولو جالك <code>Cannot use import statement</code>، يبقى <code>type</code> مش <code>module</code> في <code>package.json</code>.',
      },
      { type: 'cheer', text: 'بقى كودك مقسّم لوحدات. ده أول خطوة إن المشروع يكبر من غير ما يقع.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اعمل وحدة تالتة واستخدمها.',
      steps: [
        'اعمل ملف <code>strings.js</code> فيه دالة <code>shout(text)</code> بترجع النص بحروف كبيرة وعلامة تعجب.',
        'استوردها في <code>app.js</code> واستخدمها على كلمة.',
        'ضيف تصدير افتراضي لدالة تانية وشوف الفرق في الاستيراد.',
        'شغّل واتأكد إن كل الاستيرادات شغالة.',
      ],
      hint: 'لو الاستيراد الافتراضي مش شغال، تأكد إنك استخدمت <code>export default</code> مش <code>export</code>.',
    },
    next: { title: 'npm وpackage.json', state: 'open' },
  },

  'node-4': {
    id: 'node-4',
    kicker: 'Node · الدرس 4',
    title: 'npm وpackage.json',
    lead: 'ملف واحد بيوصف المشروع: أوامره وتبعياته وإصداراته.',
    starterCode: `// package.json — كمّل السكربتات
{
  "name": "l04",
  "type": "module",
  "scripts": {
    // TODO: start يشغّل report.js
    // TODO: check يطبع رسالة تأكيد
  }
}

// report.js — اطبع عدد العناصر وقايمة مرقّمة
`,
    blocks: [
      {
        type: 'p',
        text: '<code>package.json</code> هو هوية المشروع. فيه اسمه، ونوع الوحدات، والأوامر اللي بتشغّله، والحزم اللي محتاجها. لما حد يستلم المشروع منك، أول حاجة بيعملها <code>npm install</code> وبعدها <code>npm run start</code>، ولو الملف ده مش مظبوط مش هيعرف يبدأ منين.',
      },
      {
        type: 'p',
        text: 'الجزء الأهم عمليًا هو <code>scripts</code>. كل أمر فيه بيتنفذ بـ <code>npm run اسمه</code>، و<code>npm start</code> شغال من غير كلمة run. الفايدة إن كل الأوامر الطويلة بتتحول لاسم قصير، والفريق كله بيشغّل نفس الحاجة بنفس الكلمة بدل ما كل واحد يفتكر الأمر بنفسه.',
      },
      {
        type: 'code',
        code: `{\n  "name": "l04",\n  "type": "module",\n  "scripts": {\n    "start": "node report.js",\n    "check": "node -e \\"console.log('check ok')\\""\n  }\n}`,
        caption: 'سكربتين: واحد للتشغيل وواحد للتحقق',
      },
      {
        type: 'list',
        items: [
          '<code>dependencies</code> حزم محتاجها وقت التشغيل، و<code>devDependencies</code> حزم للتطوير والاختبار بس.',
          '<code>package-lock.json</code> بيثبّت الإصدارات بالظبط، ولازم يدخل مع الكود.',
          '<code>node_modules</code> مش بيتحفظ في git، بيتولد بـ <code>npm install</code>.',
          '<code>npm ci</code> في السيرفر بيثبّت من الـ lockfile بالظبط، أسرع وأأمن من install.',
        ],
      },
      {
        type: 'p',
        text: 'لاحظ إن <code>npm run</code> بيضيف مجلد <code>node_modules/.bin</code> للـ PATH وقت التنفيذ، فتقدر تنادي أي أداة متثبتة باسمها من غير مسار. ده السبب إن <code>"dev": "nodemon server.js"</code> شغال من غير <code>./node_modules/.bin/nodemon</code>.',
      },
      { type: 'p', text: "أرقام الإصدارات ليها معنى: أول رقم تغيير كاسر، والتاني ميزة جديدة متوافقة، والتالت إصلاح. الحزمة اللي بتلتزم بالمعنى ده بتخليك تحدّث بثقة، والحزمة اللي بتكسر في تحديث صغير بتخليك تتقفل على نسخة واحدة. لو مشروعك انت، التزم بالمعنى ده، لأنه بيوفر على الناس اللي بتستخدمك وقت كبير." },
      { type: 'list', items: ["<code>npm outdated</code> بيوريك اللي فاتك، و<code>npm audit</code> بيوريك الثغرات المعروفة.", "ثبّت النسخ بالظبط في المشاريع الحرجة بدل <code>^</code>.", "راجع التحديثات في فرع منفصل، مش على الفرع الرئيسي مباشرة."] },
      { type: 'p', text: "السكربتات ليها دورة حياة كمان: <code>pre</code> قبل و<code>post</code> بعد. مثلًا <code>prestart</code> بيتنفذ قبل <code>start</code> تلقائيًا، وممكن تستخدمه في بناء المشروع. متستخدمهاش في حاجة بطيئة أو بتغيّر ملفات، لأن أي حد بيعمل <code>npm start</code> هيتفاجئ بخطوة مش متوقعها." },
      { type: 'p', text: "متحطش أسرار في <code>scripts</code> ولا في <code>package.json</code>، لأن الملف بيتحفظ في git وبيتبعت لأي حد بيستخدم المشروع. كمان متستخدمش سكربت بيعدّل ملفات المشروع نفسه بشكل تلقائي عند كل تشغيل، لأن الفريق هيلاقي تغييرات مش مفهومة. السكربت أداة، والملفات اللي بيولّدها لازم تكون معروفة ومتجاهلة في git." },
      { type: 'run', code: 'npm install\nnpm run start\nnpm run check' },
      {
        type: 'check',
        items: [
          '<code>npm run start</code> طبع <code>عدد العناصر: 3</code> وبعده قايمة مرقّمة من 1 لـ 3.',
          '<code>npm run check</code> طبع <code>check ok</code>.',
          'الأمرين خرجوا بكود صفر: <code>echo $?</code> بعد كل واحد.',
          'مفيش رسالة <code>Missing script</code>.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو جالك <code>npm ERR! Missing script: "start"</code>، الاسم في <code>scripts</code> مختلف. ولو <code>npm install</code> بيعمل مشاكل غريبة، امسح <code>node_modules</code> و<code>package-lock.json</code> وأعد التثبيت.',
      },
      { type: 'cheer', text: 'بقى مشروعك بيتشغّل بأمر واحد. ده اللي بيخلي حد تاني يشتغل معاك.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'ضيف سكربت تالت وثبّت حزمة.',
      steps: [
        'ضيف سكربت <code>count</code> بيطبع عدد الملفات في المجلد الحالي.',
        'شغّله بـ <code>npm run count</code>.',
        'ثبّت حزمة صغيرة بـ <code>npm i</code> وشوف إيه اللي اتغير في <code>package.json</code>.',
        'امسح <code>node_modules</code> وأعد التثبيت بـ <code>npm ci</code> وشوف الفرق.',
      ],
      hint: 'لو <code>npm ci</code> رفض يشتغل، معناه مفيش <code>package-lock.json</code>؛ اعمل <code>npm install</code> مرة الأول.',
    },
    next: { title: 'path وos', state: 'open' },
  },

  'node-5': {
    id: 'node-5',
    kicker: 'Node · الدرس 5',
    title: 'path وos',
    lead: 'مسارات آمنة على أي نظام، ومعلومات الجهاز من غير أي حزمة.',
    starterCode: `// paths.js
// 1) اطبع مسار مبني من data/2026/file.json بـ join
// 2) اطبع نفس المسار بـ resolve وقارن
// 3) اطبع basename وextname للمسار /tmp/a/b.txt
// 4) اطبع اسم النظام وعدد المعالجات

import path from 'node:path';
import os from 'node:os';

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'أي سكربت بيتعامل مع ملفات محتاج يبني مسارات. الغلط الشائع إنك تجمع النصوص بـ <code>"data/" + name</code>، وده بيطلع مسار غلط لو فيه سلاش زيادة، وبيختلف تمامًا على Windows. وحدة <code>node:path</code> بتحل ده: بتعرف فاصل المسار الصح لكل نظام، وبتشيل السلاشات الزيادة، وبتفك المسار لأجزاء.',
      },
      {
        type: 'p',
        text: 'الفرق بين <code>join</code> و<code>resolve</code> مهم: <code>join</code> بيلزق الأجزاء على بعض وينضّفها وخلاص، و<code>resolve</code> بيرجع مسار مطلق بيعتمد على مجلد التشغيل الحالي. يعني نفس الكود بـ <code>resolve</code> بيطلع مسار مختلف لو شغّلته من مجلد تاني. لو محتاج مسار جنب ملفك انت، استخدم <code>import.meta.url</code> مع <code>fileURLToPath</code>.',
      },
      {
        type: 'code',
        code: `import path from 'node:path';\nimport os from 'node:os';\n\nconsole.log('join:', path.join('data', '2026', 'file.json'));\nconsole.log('resolve:', path.resolve('data', 'file.json'));\nconsole.log('basename:', path.basename('/tmp/a/b.txt'));\nconsole.log('extname:', path.extname('report.tar.gz'));\nconsole.log('platform:', os.platform(), os.cpus().length);`,
        caption: 'الاستخدام الأساسي',
      },
      {
        type: 'list',
        items: [
          '<code>path.parse</code> بيفك المسار لـ root وdir وbase وext وname.',
          '<code>path.extname("report.tar.gz")</code> بيرجع <code>.gz</code> بس، مش <code>.tar.gz</code>.',
          '<code>os.totalmem()</code> بالبايت، فحولها قبل ما تطبعها.',
          'متعتمدش على شكل المسار في المقارنة، قارن بـ <code>path.resolve</code> للطرفين.',
        ],
      },
      {
        type: 'p',
        text: 'وحدة <code>os</code> بتديك معلومات النظام: اسم النظام، عدد المعالجات، الذاكرة، مجلد المستخدم المؤقت. بنستخدمها في أدوات التشخيص وفي ضبط الأداء (مثلًا عدد الـ workers = عدد المعالجات). ومهم إنك متحطّش أرقام ثابتة زي مسار <code>/home/ahmed</code> في الكود، لأن الكود هيتشغل عند ناس تانية وعلى سيرفرات مختلفة.',
      },
      { type: 'p', text: "لما تقارن مسارين، قارنهم بعد <code>resolve</code> للطرفين. السبب إن <code>./data</code> و<code>data</code> و<code>/project/data</code> ممكن يكونوا نفس المجلد بالظبط، لكن كنصوص مختلفين تمامًا. المقارنة النصية بتخلي كودك يرفض مسار صحيح أو يقبل مسار غلط، والأخطر إن الفرق بيظهر على نظام تشغيل واحد بس، فمش هتلاقيه وانت بتطور." },
      { type: 'list', items: ["<code>path.relative(a, b)</code> بيديك الفرق بين مسارين، ولو رجّع <code>..</code> يبقى واحد بره التاني.", "استخدم <code>fileURLToPath</code> مع <code>import.meta.url</code> لأي مسار جنب الكود.", "متحطش فاصل مسار مكتوب بالإيد في أي مقارنة."] },
      { type: 'p', text: "المسارات المطلقة بتختلف بين الأنظمة كمان في حاجة تانية: حساسية حالة الحروف. على Linux <code>Data.json</code> و<code>data.json</code> ملفين مختلفين، وعلى Windows وmacOS غالبًا نفس الملف. الكود اللي بيعتمد على حالة الحروف بيشتغل عندك ويفشل على السيرفر، والحل إنك تلتزم بحالة واحدة في كل المشروع." },
      { type: 'run', code: 'node paths.js' },
      {
        type: 'check',
        items: [
          '<code>join</code> طلع <code>data/2026/file.json</code> بدون سلاش في الأول.',
          '<code>resolve</code> طلع مسار مطلق بيبدأ بـ <code>/</code> وبيحتوي اسم مجلدك الحالي.',
          '<code>extname</code> طلع <code>.gz</code>.',
          '<code>platform</code> وعدد المعالجات ظهروا بأرقام حقيقية من جهازك.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو مسار بيشتغل عندك ويفشل على السيرفر، غالبًا مبني بـ <code>resolve</code> من مجلد التشغيل. استخدم مسار نسبي لمكان الملف بـ <code>fileURLToPath(import.meta.url)</code>.',
      },
      { type: 'cheer', text: 'بقيت تبني مسارات بتشتغل على أي نظام. حاجة صغيرة بتوفر ساعات تصحيح.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'ابني مسار لملف جنب الكود.',
      steps: [
        'استخدم <code>fileURLToPath</code> و<code>path.dirname</code> تجيب مجلد الملف الحالي.',
        'ابني مسار <code>data/items.json</code> جواه.',
        'اطبع المسار، وشغّل السكربت من مجلدين مختلفين وتأكد إنه ثابت.',
      ],
      hint: 'لو المسار بيتغير مع مجلد التشغيل، يبقى لسه بتستخدم <code>resolve</code> أو مسار نسبي.',
    },
    next: { title: 'fs: قراءة وكتابة', state: 'open' },
  },

  'node-6': {
    id: 'node-6',
    kicker: 'Node · الدرس 6',
    title: 'fs: قراءة وكتابة',
    lead: 'قراءة وكتابة الملفات بأمان، ومعالجة الأخطاء بكودها مش برسالتها.',
    starterCode: `// files.js
// 1) اكتب ملف note.txt فيه سطر أول
// 2) ضيف عليه سطر تاني بـ appendFile
// 3) اقراه بـ utf8 واطبع عدد السطور
// 4) جرّب تقرا ملف مش موجود واطبع كود الخطأ

import fs from 'node:fs/promises';

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'وحدة <code>node:fs</code> فيها نسختين: callback قديمة، و<code>fs/promises</code> اللي بترجع Promise وبتشتغل مع <code>await</code>. في المشاريع الجديدة استخدم نسخة الـ promises، لأنها بتخلي الكود يتقري من فوق لتحت بدل دوال جوه دوال.',
      },
      {
        type: 'p',
        text: 'أهم تفصيلة في القراءة هي الترميز. <code>readFile(path)</code> من غير ترميز بيرجع Buffer، وهو بايتات مش نص. لو طبعته هتشوف أرقام، ولو عايز نص لازم <code>readFile(path, "utf8")</code>. النقطة دي بتفرق بشكل خاص مع العربي، لأن كل حرف عربي بياخد أكتر من بايت، ولو الترميز غلط هتشوف رموز غريبة.',
      },
      {
        type: 'code',
        code: `import fs from 'node:fs/promises';\n\nawait fs.writeFile('note.txt', 'السطر الأول\\n');\nawait fs.appendFile('note.txt', 'السطر الثاني\\n');\n\nconst text = await fs.readFile('note.txt', 'utf8');\nconsole.log('عدد السطور:', text.trim().split('\\n').length);`,
        caption: 'كتابة ثم إضافة ثم قراءة',
      },
      {
        type: 'list',
        items: [
          '<code>writeFile</code> بتمسح المحتوى القديم، و<code>appendFile</code> بتضيف في الآخر.',
          '<code>writeFile</code> مش بتعمل المجلد لو مش موجود؛ محتاج <code>mkdir</code> الأول.',
          'الأخطاء ليها <code>code</code> ثابت: <code>ENOENT</code> ملف مش موجود، <code>EACCES</code> صلاحيات.',
          'افحص <code>err.code</code> مش <code>err.message</code>، لأن الرسالة بتتغير مع اللغة والإصدار.',
        ],
      },
      {
        type: 'p',
        text: 'في الكتابة المهمة (زي حفظ بيانات) الأسلوب الآمن إنك تكتب في ملف مؤقت وبعدها تعمل <code>rename</code>. السبب إن <code>rename</code> على نفس القرص عملية ذرية: إما تحصل كاملة أو مش تحصل. لو كتبت مباشرة على الملف الأصلي وانقطع الكهربا في النص، هتفضل بملف نصه مكتوب ونصه ضايع. هنستخدم الحكاية دي في درس تخزين البيانات.',
      },
      { type: 'p', text: "قبل ما تكتب ملف، اسأل: هل الملف صغير ولا كبير؟ الملفات الصغيرة (<code>readFile</code>) أسهل في الكود. الملفات الكبيرة محتاجة ستريم، لأن قراءة 500 ميجا في نص واحد هتاكل الذاكرة وتقفل الخيط لحد ما تخلص. والفرق مش في السرعة، الفرق في إن السيرفر بيفضل مستجيب ولا لأ." },
      { type: 'list', items: ["<code>fs.stat</code> بتديك الحجم والتواريخ قبل القراءة.", "اكتب دالة واحدة للقراءة والكتابة في مشروعك، عشان الترميز يبقى موحد.", "لو الملف بيتقرا ويستخدم بعدين، خزّنه في الذاكرة مع صلاحية بدل قراءته كل طلب."] },
      { type: 'p', text: "خد بالك من <code>writeFile</code> مع كائنات: لو بعت كائن، هيتحول لنص <code>[object Object]</code> وتفقد البيانات من غير أي خطأ. لازم <code>JSON.stringify</code> بنفسك، وتتأكد إن الناتج نص. ولو الملف فيه بيانات مهمة، اقراه قبل ما تكتب عليه، لأن <code>writeFile</code> بيمسح كل حاجة موجودة." },
      { type: 'run', code: 'node files.js\ncat note.txt' },
      {
        type: 'check',
        items: [
          'ظهر <code>عدد السطور: 2</code> و<code>أول سطر: السطر الأول</code> بالعربي صح بدون رموز غريبة.',
          'ظهر <code>كود الخطأ: ENOENT</code>.',
          '<code>cat note.txt</code> بيوريك السطرين.',
          'لو شلت <code>utf8</code> من القراءة، الاستدعاء <code>text.trim</code> هيرمي <code>TypeError: buf.trim is not a function</code>، لأن الناتج Buffer مش نص.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو جالك <code>ENOENT</code> على ملف انت متأكد إنه موجود، المسار نسبي لمجلد التشغيل مش لمجلد السكربت. اطبع <code>process.cwd()</code> وشوف انت فين.',
      },
      { type: 'cheer', text: 'بقيت تقرا وتكتب ملفات بثقة. ده أساس كل أداة هتبنيها.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'خزّن قايمة واقراها.',
      steps: [
        'اعمل مصفوفة فيها 3 أسماء وحوّلها لـ JSON بـ <code>JSON.stringify(items, null, 2)</code>.',
        'اكتبها في ملف <code>items.json</code>.',
        'اقراها تاني وحوّلها بـ <code>JSON.parse</code> واطبع الطول.',
        'جرّب تقرا ملف فيه JSON غلط، وامسك الخطأ واطبع رسالة واضحة.',
      ],
      hint: 'لو <code>JSON.parse</code> بيرمي، الملف مش JSON صالح. اطبع أول 100 حرف من الملف عشان تشوف المشكلة.',
    },
    next: { title: 'fs: مجلدات ومسارات متعددة', state: 'open' },
  },
};
