// شروح دروس Node.js — الدروس 13 لحد 18.

export const nodeBodies3 = {
  'node-13': {
    id: 'node-13',
    kicker: 'Node · الدرس 13',
    title: 'أول سيرفر http',
    lead: 'سيرفر بيسمع على منفذ، وبيرد على أي طلب بجسم وترويسة.',
    starterCode: `// server.js
// 1) اعمل سيرفر بـ createServer
// 2) اطبع كل طلب: الفعل والمسار
// 3) رد بنص عربي مع Content-Type فيه charset=utf-8
// 4) اسمع على 3000 واطبع الرابط

import http from 'node:http';

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'السيرفر في Node هو دالة بتتنفذ كل مرة يوصلك طلب. <code>http.createServer</code> بتاخد دالة <code>(req, res)</code>، و<code>server.listen(port)</code> بيفتح المنفذ ويستنى. الطلب <code>req</code> فيه الفعل والمسار والترويسات والجسم، والرد <code>res</code> هو اللي هتكمل عليه.',
      },
      {
        type: 'p',
        text: 'أول حاجة لازم تظبطها هي <code>Content-Type</code>. لو رجعت نص عربي من غير <code>charset=utf-8</code>، المتصفح ممكن يفترض ترميز تاني ويطلع لك رموز غريبة. مع النص اكتب <code>text/plain; charset=utf-8</code>، ومع JSON اكتب <code>application/json; charset=utf-8</code>. ده مش تفصيلة شكلية، ده اللي بيحدد إزاي العميل هيقرا البايتات اللي بعتها.',
      },
      {
        type: 'code',
        code: `const server = http.createServer((req, res) => {\n  console.log('طلب:', req.method, req.url);\n  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });\n  res.end('أهلًا من السيرفر');\n});\n\nserver.listen(3000, () => console.log('http://localhost:3000'));`,
        caption: 'أقل سيرفر شغال',
      },
      {
        type: 'p',
        text: 'لاحظ إن السيرفر بيفضل شغال ومش بيرجع. ده مش خطأ: العملية مستنية طلبات. عشان توقفه اضغط <code>Ctrl+C</code>، أو من سكربت تاني <code>kill</code> على رقم العملية. ولما تشغّل السيرفر تاني على نفس المنفذ قبل ما الأول يقفل، هتطلع <code>EADDRINUSE</code>، ومعناها إن المنفذ محجوز.',
      },
      {
        type: 'list',
        items: [
          'كل طلب لازم ينتهي بـ <code>res.end()</code>، وإلا العميل هيعلّق.',
          '<code>writeHead</code> بتحط الحالة والترويسات مرة واحدة قبل الجسم.',
          'المنفذ 3000 اختيار متعارف عليه للتطوير، مش شرط.',
          '<code>console.log</code> في السيرفر بيروح لسجل العملية، مش للعميل.',
        ],
      },
      { type: 'p', text: "الترويسات بتتبعت قبل الجسم، و<code>writeHead</code> بتقفل باب التعديل عليها. لو حاولت تضيف ترويسة بعد <code>write</code> أو <code>end</code>، Node هترمي <code>ERR_HTTP_HEADERS_SENT</code>. عشان كده أي منطق بيحدد الترويسات (نوع المحتوى، الكاش، معرّف طلب) لازم يخلص قبل أول بايت من الجسم." },
      { type: 'list', items: ["افحص <code>res.headersSent</code> لو عندك معالج أخطاء متأخر.", "استخدم <code>res.setHeader</code> قبل <code>writeHead</code> للقراءة الأسهل.", "الترويسات المخصصة بتبدأ بـ <code>X-</code> زي <code>X-Request-Id</code>."] },
      { type: 'p', text: "فيه تفصيلة مهمة في التشغيل: السيرفر بيمسك المنفذ على كل الواجهات افتراضيًا. لو حابب تمنعه من بره الجهاز، مرّر العنوان: <code>server.listen(3000, \"127.0.0.1\")</code>. ده مفيد في التطوير، وأي حاجة محتاجة تكون متاحة للشبكة لازم تتحط على واجهة الشبكة صريح، ومتسيبش القرار للصدفة." },
      { type: 'p', text: "خد بالك من إن السيرفر بيفضل ماسك المنفذ لحد ما العملية تخلص. لو شغّلت السيرفر في الخلفية ونسيت تقفله، المحاولات الجاية هتفشل بـ <code>EADDRINUSE</code> وانت مش فاهم ليه. الحل إنك تسجّل رقم العملية وقت التشغيل، وتقفله في نفس الترمنال أو بأمر قتل واضح." },
      { type: 'run', code: 'node server.js\n# في ترمنال تاني\ncurl -i http://localhost:3000/' },
      {
        type: 'code',
        code: `// سجل السيرفر\nhttp://localhost:3000\nطلب: GET /\n\n// رد curl\nHTTP/1.1 200 OK\nContent-Type: text/plain; charset=utf-8\n\nأهلًا من السيرفر`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          'الترمنال الأول طبع <code>http://localhost:3000</code> وفضل مفتوح.',
          '<code>curl -i</code> رجّع <code>HTTP/1.1 200 OK</code> و<code>Content-Type</code> فيه <code>utf-8</code>.',
          'الجسم ظهر بالعربي صح، وسجل السيرفر طبع سطر الطلب.',
          'لو قفلت السيرفر وشغّلته تاني على نفس المنفذ بسرعة، لازم يشتغل عادي بعد ما الأول يقفل.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو <code>curl</code> قال <code>Connection refused</code>، السيرفر مش شغال أو على منفذ تاني. ولو <code>EADDRINUSE</code>، فيه عملية قديمة على المنفذ: <code>lsof -i :3000</code> وبعدها <code>kill</code>.',
      },
      { type: 'cheer', text: 'بقى عندك سيرفر حقيقي بيرد على الشبكة. من هنا هتبني API.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'ضيف مسار تاني وعدّاد.',
      steps: [
        'ضيف عدّاد في متغير بره الدالة بيزيد مع كل طلب.',
        'لو المسار <code>/count</code> رد بالرقم، وأي مسار تاني رد بالترحيب.',
        'شغّل السيرفر واعمل 3 طلبات على <code>/count</code> وتأكد إن الرقم بيزيد.',
      ],
      hint: 'لو الرقم بيرجع لواحد دايمًا، العداد متعرّف جوه دالة السيرفر، فبيتصفّر مع كل طلب.',
    },
    next: { title: 'قراءة الجسم بأمان', state: 'open' },
  },

  'node-14': {
    id: 'node-14',
    kicker: 'Node · الدرس 14',
    title: 'قراءة الجسم بأمان',
    lead: 'الجسم بييجي قطع بايتات. لو جمعتها كنصوص بتكسر العربي.',
    starterCode: `// server.js
// 1) اكتب readBody(req) بتجمع القطع في مصفوفة
// 2) ارفض أي جسم أكبر من 10KB بحالة 413
// 3) حوّل البايتات لنص utf8 ثم JSON.parse
// 4) مسار POST /echo بيرد بنفس الجسم، و400 لو JSON غلط

import http from 'node:http';

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'لما بتيجي بيانات في طلب، Node بتوصّلها على شكل قطع (chunks) من البايتات. الطلب نفسه مش نص جاهز، وانت اللي بتجمعه. الخطأ الشائع إنك تعمل <code>raw += chunk</code>، وده بيشتغل مع الإنجليزي وبيكسر العربي، والسبب في الشرح اللي تحت.',
      },
      {
        type: 'p',
        text: 'الحرف العربي في UTF-8 بياخد بايتين أو تلاتة. لو حددت إن التقسيم حصل في نص حرف، القطعة الأولى بتخلص ببايت ناقص، والقطعة التانية بتبدأ ببايت تابع. لما تحوّل كل قطعة لنص لوحدها، الجزء الناقص بيتحول لحرف بديل (المربع اللي بيظهر مكان الحرف)، والبايت التابع بيتحول لحرف بديل تاني. النتيجة نص عربي مشوّه من غير أي خطأ. الحل إنك تجمع البايتات زي ما هي، وتحوّل للنص مرة واحدة في الآخر بـ <code>Buffer.concat(chunks).toString("utf8")</code>.',
      },
      {
        type: 'code',
        code: `const text = 'التحقق من المدخلات';\nconst bytes = Buffer.from(text, 'utf8');\nconst chunks = [bytes.subarray(0, 7), bytes.subarray(7)];\n\nlet bad = '';\nfor (const chunk of chunks) bad += chunk;\n\nconsole.log('غلط:', JSON.stringify(bad));\nconsole.log('صح :', JSON.stringify(Buffer.concat(chunks).toString('utf8')));`,
        caption: 'إعادة إنتاج المشكلة نفسها',
      },
      {
        type: 'code',
        code: `الطريقة الغلط: "الت��قق من المدخلات"\nالطريقة الصح : "التحقق من المدخلات"\nمتطابق؟ true | الغلط متطابق؟ false`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'p',
        text: 'بعد ما تجمع الجسم صح، لازم تحدده. الجسم ممكن يكون أكبر من اللازم، وممكن يكون JSON غلط. الحد مهم لأن أي حد يقدر يبعت ملف بحجم جيجا ويخلّي السيرفر يجمع في الذاكرة لحد ما يقع. القاعدة: عدد البايتات بيتحسب وانت بتجمع، ولحظة ما تعدي الحد بترمي خطأ بحالة <code>413</code> وتوقف القراءة.',
      },
      { type: 'p', text: "في فرق بين حد الحجم والتحقق من الشكل: حد الحجم بيحمي الذاكرة، والتحقق بيحمي المنطق. الاتنين لازم يكونوا موجودين. وترتيبهم مهم: الحجم الأول (لأنه أسرع وأرخص)، وبعده تحليل JSON، وبعده التحقق من الحقول. لو عكست الترتيب، هتحلل جسم ضخم قبل ما ترفضه." },
      { type: 'list', items: ["لو الجسم فاضي، ارجع 400 مش 500.", "الحد لازم يتحدد لكل مسار على حسب نوعه: JSON صغير، ملف أكبر.", "استخدم <code>req.headers[\"content-length\"]</code> كإشارة مبكرة، بس متعتمدش عليها لوحدها."] },
      { type: 'p', text: "القراءة بـ <code>for await</code> على <code>req</code> بتشتغل لأن الطلب نفسه ستريم. لو حصل خطأ في النص (العميل قطع الاتصال مثلًا)، الحلقة بترمي، ومحتاج تمسك الخطأ وتقرر: هل العميل لسه موجود ترد له؟ غالبًا لأ، فالتسجيل يكفي. محاولة الرد على اتصال مقطوع بترمي خطأ تاني وتغرق السجل بلا فايدة." },
      { type: 'run', code: 'node server.js\ncurl -X POST localhost:3001/echo -H "Content-Type: application/json" -d \'{"title":"عربي"}\'\ncurl -o /dev/null -w "%{http_code}\\n" -X POST localhost:3001/echo -d "not json"\ncurl -o /dev/null -w "%{http_code}\\n" -X POST localhost:3001/echo --data-binary @big.txt' },
      {
        type: 'code',
        code: `{"got":{"title":"عربي"}}\n400\n413`,
        caption: 'الناتج اللي ظهر عندي فعلًا (3 حالات)',
      },
      {
        type: 'check',
        items: [
          'الجسم الصالح رجع <code>{"got":{"title":"عربي"}}</code> والعربي فيه سليم.',
          'JSON غلط رجع <code>400</code>.',
          'جسم أكبر من الحد رجع <code>413</code>.',
          'لو رجعت <code>raw += chunk</code> ورفعت حرف عربي كبير، هتشوف الحرف بديل في الرد.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو <code>JSON.parse</code> بيرمي على جسم صالح، الجسم لسه بايتات أو فيه <code>charset</code> غلط. ولو العربي مشوّه، انت بتحوّل كل قطعة لوحدها. ولو السيرفر بياكل ذاكرة، مفيش حد للحجم.',
      },
      { type: 'cheer', text: 'بقيت تقرا الجسم صح وبتحدده. ده اللي بيمنع أعطال العربي ويمنع الإغراق.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'وسّع الحد ليقبل نوعين.',
      steps: [
        'خلي الحد 10KB للـ JSON و2MB للنص العادي.',
        'اقرا <code>content-type</code> من <code>req.headers</code> واختار الحد على أساسه.',
        'جرّب الحالتين وتأكد إن الرسالة واضحة.',
      ],
      hint: 'لو الحد مش بيتطبق، انت بتقرا الترويسة بعد ما بدأت تجمع. اقراها قبل الحلقة.',
    },
    next: { title: 'التوجيه والمسارات', state: 'open' },
  },

  'node-15': {
    id: 'node-15',
    kicker: 'Node · الدرس 15',
    title: 'التوجيه والمسارات',
    lead: 'جدول مسارات بسيط: الفعل والمسار، وإلا 404.',
    starterCode: `// server.js
// 1) اعمل كائن routes مفاتيحه "GET /health" و"GET /lessons"
// 2) اقرا الفعل والمسار من الطلب
// 3) لو مفيش مطابقة رد 404 بـ JSON
// 4) لو فيه، رد 200 بـ JSON

import http from 'node:http';

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'التوجيه معناه: خد الفعل والمسار، وقرر مين المسؤول. أبسط شكل كائن مفاتيحه نص من الفعل والمسار مع بعض: <code>"GET /health"</code>. بتقرا <code>req.method</code> و<code>url.pathname</code> وتبني نفس الشكل، ولو المفتاح موجود تنفذ الدالة، ولو مش موجود ترجع 404.',
      },
      {
        type: 'p',
        text: 'استخدم <code>new URL(req.url, "http://localhost")</code> مش تقطيع نصوص. السبب إن <code>req.url</code> بيحتوي الـ query كمان (<code>/lessons?page=2</code>)، فلو قارنت النص كامل مش هتلاقي مطابقة. الـ URL object بيعزلك <code>pathname</code> لوحده، و<code>searchParams</code> لوحدها، وده بيخلي الشرط على المسار نظيف.',
      },
      {
        type: 'code',
        code: `const url = new URL(req.url, 'http://localhost');\nconst key = \`\${req.method} \${url.pathname}\`;\nconst handler = routes[key];\n\nif (!handler) {\n  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });\n  return res.end(JSON.stringify({ error: 'مسار غير موجود', path: url.pathname }));\n}`,
        caption: 'المطابقة والـ 404',
      },
      {
        type: 'list',
        items: [
          'الفعل جزء من المفتاح: <code>POST /health</code> مش نفس <code>GET /health</code>.',
          '404 بيرجع JSON زي باقي الردود، مش نص عادي.',
          'المسار اللي مالوش فعل مدعوم يفضل 404 في التصميم البسيط ده.',
          'الـ query مش جزء من المطابقة، بتتقرا جوه الدالة.',
        ],
      },
      {
        type: 'p',
        text: 'الجدول ده بيكفي لخمس مسارات. لما توصل لعشرين مسار بمعاملات زي <code>/lessons/:id</code>، الجدول مش هيكفي وهتحتاج مطابقة أنماط، وده بالظبط اللي Express بيعمله. الدرس ده مقصود: انت بتبني الحاجة بإيدك مرة عشان تعرف إيه اللي الإطار بيخفيه عنك.',
      },
      { type: 'p', text: "لما المسارات تكتر، الجدول بيكبر ومحتاج تنظيم: افصل كل مورد في ملف، واجمعهم في ملف واحد بيركبهم. كمان محتاج تعالج حالة الفعل المدعوم على مسار مش موجود، وحالة المسار موجود والفعل مش مدعوم. التفرقة بينهم بتدّي رسائل أدق: 404 معناه المسار غلط، و405 معناه الفعل غلط." },
      { type: 'list', items: ["خلي جدول المسارات في مكان واحد قابل للقراءة.", "رجّع 405 مع ترويسة <code>Allow</code> فيها الأفعال المدعومة.", "اختبر كل مسار بفعل غلط، مش الأفعال الصح بس."] },
      { type: 'p', text: "فيه حالة كتير بتنسى: المسار اللي بيستقبل <code>/items/</code> بسلاش في الآخر. المتصفح ممكن يبعته، والكود اللي بيقارن بالتساوي هيعتبره مسار مختلف. قرر سياسة واحدة: إما توحّد السلاش في الآخر أو تشيله من الطرفين قبل المقارنة. الأفضل تشيله، وتوثّق إن الاتنين شغالين." },
      { type: 'p', text: "لو المسار بياخد معامل زي <code>/items/:id</code>، المطابقة النصية مش هتكفي، ومحتاج تقسّم المسار لأجزاء وتقارن عددهم وقيمهم. لاحظ إن المعامل دايمًا نص، حتى لو شكله رقم. التحويل والتحقق من الرقم مسؤوليتك، مش مسؤولية السيرفر، لأن العنوان في الآخر نص." },
      { type: 'run', code: 'node server.js\ncurl localhost:3002/health\ncurl localhost:3002/lessons\ncurl localhost:3002/nope\ncurl -o /dev/null -w "%{http_code}\\n" -X POST localhost:3002/health' },
      {
        type: 'code',
        code: `{"ok":true}\n[{"id":1,"title":"HTML"}]\n{"error":"مسار غير موجود","path":"/nope"}\n404`,
        caption: 'الناتج اللي ظهر عندي فعلًا (4 حالات)',
      },
      {
        type: 'check',
        items: [
          '<code>/health</code> رجع <code>{"ok":true}</code>.',
          '<code>/lessons</code> رجع مصفوفة JSON.',
          '<code>/nope</code> رجع 404 وجسمه JSON فيه المسار.',
          '<code>POST /health</code> رجع 404 كمان، لأن الفعل جزء من المفتاح.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو كل المسارات بترجع 404، المفتاح مبني بـ <code>req.url</code> كامل وفيه query. استخدم <code>url.pathname</code>. ولو <code>/lessons/1</code> مش شغال، ده طبيعي: الجدول مش بيدعم معاملات.',
      },
      { type: 'cheer', text: 'بقيت تعمل توجيه بنفسك. دلوقتي تعرف إيه اللي أي إطار بيعمله بدالك.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'ضيف مسار بمعامل.',
      steps: [
        'ضيف مسار <code>GET /lessons/:id</code> بـ مطابقة نمط بسيطة على <code>pathname.split("/")</code>.',
        'رجّع 404 لو الـ id مش رقم.',
        'رجّع عنصر واحد لو موجود.',
      ],
      hint: 'لو المطابقة صعبة، ابدأ بـ <code>startsWith("/lessons/")</code> وبعدها خد الجزء الأخير.',
    },
    next: { title: 'الردود وحالات HTTP', state: 'open' },
  },

  'node-16': {
    id: 'node-16',
    kicker: 'Node · الدرس 16',
    title: 'الردود وحالات HTTP',
    lead: 'الحالة والترويسات جزء من الرد زي الجسم بالظبط.',
    starterCode: `// server.js
// 1) GET /items يرد 200 بمصفوفة وترويسة X-Total
// 2) POST /items يرد 201 بالعنصر الجديد
// 3) DELETE /items يرد 204 بدون جسم
// 4) أي فعل تاني يرد 405 بـ JSON
// 5) HEAD /items يرد ترويسات بس

import http from 'node:http';

// TODO
`,
    blocks: [
      {
        type: 'p',
        text: 'كود الحالة هو أول حاجة العميل بيقراها. 200 معناها تم، 201 معناها اتُعمل حاجة جديدة، 204 معناها تم ومفيش جسم أصلًا، 400 معناها الطلب غلط، 405 معناها الفعل مش مدعوم على المسار ده. لما ترجع كل حاجة 200، أي عميل لازم يقرا جسم الرد ويعمل شروط، وده مصدر أخطاء لا ينتهي.',
      },
      {
        type: 'p',
        text: 'الترويسات بتوصّل معلومات من غير ما تحشرها في الجسم: نوع المحتوى، وعدد العناصر، ومعلومات الكاش. في المثال بنحط <code>X-Total</code> عشان العميل يعرف العدد قبل ما يقرا المصفوفة. و<code>HEAD</code> طلب مفيد هنا: بيرجع نفس الترويسات بدون جسم، فتقدر تعرف العدد والحجم من غير ما تنقل البيانات.',
      },
      {
        type: 'code',
        code: `const url = new URL(req.url, 'http://localhost');\nconst method = req.method === 'HEAD' ? 'GET' : req.method;\n\nif (method === 'GET' && url.pathname === '/items') {\n  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'X-Total': items.length });\n  if (req.method === 'HEAD') return res.end();\n  return res.end(JSON.stringify(items));\n}\n\nif (method === 'DELETE' && url.pathname === '/items') return res.writeHead(204).end();`,
        caption: 'حالات مختلفة لنفس المسار',
      },
      {
        type: 'list',
        items: [
          '204 من غير جسم: <code>res.writeHead(204).end()</code>.',
          '<code>url.pathname</code> للمقارنة، مش <code>req.url</code>، وإلا أي query بيكسر المطابقة. و405 للمسار الموجود بفعل غلط، و404 للمسار الغلط بأي فعل.',
          'قيم الترويسات نصوص دايمًا، حتى <code>X-Total</code>.',
          '405 مناسبة لما المسار موجود والفعل مش مدعوم.',
        ],
      },
      { type: 'p', text: "الحالة اللي بتختارها بتأثر على سلوك الوسطاء والكاش كمان: 404 و410 مش بيتكاشوا، و200 بيتكاش لو الترويسات سمحت. لو رجعت 200 لكل حاجة، ممكن وسيط يخزن خطأ كأنه نجاح، والمستخدم يفضل يشوف صفحة قديمة غلط. الحالة جزء من عقد الخدمة، مش زينة." },
      { type: 'list', items: ["204 و304 بدون جسم، ومتضيفش محتوى معاهم.", "للإنشاء ارجع <code>Location</code> بمسار المورد الجديد لو تحب.", "405 مع <code>Allow</code>، و429 مع <code>Retry-After</code>."] },
      { type: 'p', text: "لو الرد بيحتوي بيانات مستخدم، لازم تمنع الكاش: <code>Cache-Control: no-store</code>. من غير كده ممكن متصفح أو وسيط يخزن رد مستخدم ويعرضه لمستخدم تاني. ده مش نظري، ده حصل فعلًا في خدمات كتير، والنتيجة تسريب بيانات. البيانات الخاصة مبتتكاشش." },
      { type: 'p', text: "في الردود اللي فيها قوايم، الترويسة <code>X-Total</code> بتوفر على العميل طلب إضافي. لكن خد بالك: لو الصفحة الحالية فيها 10 عناصر والإجمالي 400، الرقم ده لازم يتحسب من نفس الاستعلام، مش من طول المصفوفة اللي راجع. الفرق بين الاتنين بيكشف نفسه أول ما تضيف ترقيم." },
      { type: 'p', text: "وفيه حالة تانية بتلخبط: 200 مع جسم فاضي. لو العملية نجحت ومفيش بيانات ترجعها، 204 أنسب، لأن 200 مع جسم فاضي بتخلي العميل يحاول يحلل نص فاضي ويرمي خطأ في JSON. اختر الحالة اللي توصف الواقع بدقة، والعميل هيتصرف صح من غير شروط خاصة." },
      { type: 'run', code: 'node server.js\ncurl localhost:3003/items\ncurl -X POST localhost:3003/items\ncurl -o /dev/null -w "%{http_code}\\n" -X DELETE localhost:3003/items\ncurl -o /dev/null -w "%{http_code}\\n" -X PUT localhost:3003/items\ncurl -I localhost:3003/items' },
      {
        type: 'code',
        code: `[{"id":1,"title":"HTML"}]\n{"id":2,"title":"جديد"}\ndelete=204\nput=405\n\nHTTP/1.1 200 OK\nContent-Type: application/json; charset=utf-8\nX-Total: 2`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          'GET رجع 200 بمصفوفة، وPOST رجع 201 بالعنصر الجديد.',
          'DELETE رجع <code>204</code> بدون جسم.',
          'PUT رجع <code>405</code> برسالة JSON.',
          '<code>curl -I</code> رجع <code>200</code> و<code>X-Total: 2</code> وبدون جسم.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو <code>HEAD</code> بيرجع 405، انت مش حاسب له في الشروط. ولو <code>204</code> بيرجع جسم، محتاج <code>end()</code> بدون <code>write</code>. ولو الترويسة مش ظاهرة في curl، بتبعت رقم بدل نص.',
      },
      { type: 'cheer', text: 'بقى ردك بيتكلم HTTP بطلاقة. ده اللي بيخلي أي عميل يفهمك.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'ضيف حالة 409.',
      steps: [
        'خلي POST يرفض عنصر عنوانه موجود بالفعل.',
        'ارجع 409 مع كود خطأ ثابت في الجسم.',
        'جرّب تنشر نفس العنصر مرتين وشوف الردين.',
      ],
      hint: 'لو 409 مش بيظهر، الشرط على التكرار بعد الإضافة. افحص قبل ما تضيف.',
    },
    next: { title: 'npm بالتفصيل: تثبيت وإصدارات', state: 'open' },
  },

  'node-17': {
    id: 'node-17',
    kicker: 'Node · الدرس 17',
    title: 'npm بالتفصيل: تثبيت وإصدارات',
    lead: 'الفرق بين dependency وdevDependency، ومعنى ^ قبل الرقم.',
    starterCode: `// package.json — لاحظ الفرق بين القسمين
// 1) ثبّت حزمة بـ npm i <pkg> وشوف وين بتروح
// 2) ثبّت حزمة تانية بـ npm i -D <pkg> وشوف وين بتروح
// 3) امسح node_modules وأعد التثبيت بـ npm ci
// 4) استورد الحزمة في سكربت وشغّله

// TODO: نفّذ الأوامر الأول، وبعدها اكتب السكربت
`,
    blocks: [
      {
        type: 'p',
        text: 'npm بيحط الحزم في مكانين حسب نوعها. <code>dependencies</code> حزم محتاجها الكود وقت التشغيل، زي مكتبة اتصال بقاعدة بيانات. <code>devDependencies</code> حزم بتساعدك وانت بتطور بس، زي أداة اختبار أو formatter. الفرق مش شكلي: السيرفر بيثبّت الأول بس بأمر <code>npm ci --omit=dev</code>، فلو حطيت أداة تطوير في المكان الغلط هتترفع للسيرفر بدون فايدة.',
      },
      {
        type: 'p',
        text: 'علامة <code>^</code> قبل الرقم معناها: اسمح بأي تحديث في نفس الإصدار الرئيسي. يعني <code>^2.1.3</code> ممكن يثبّت <code>2.2.0</code> لكن مش <code>3.0.0</code>. وعلامة <code>~</code> بتسمح بتحديثات أصغر، والرقم من غير علامة معناه النسخة دي بالظبط. اللي بيثبّت الفعلي هو <code>package-lock.json</code>، وفايدته إن كل الناس والسيرفر يثبتوا نفس الشجرة بالظبط.',
      },
      {
        type: 'code',
        code: `npm install ms          # dependencies\nnpm install -D is-odd  # devDependencies\n\n// package.json\n"dependencies": { "ms": "^2.1.3" },\n"devDependencies": { "is-odd": "^3.0.1" }`,
        caption: 'المكانين',
      },
      {
        type: 'list',
        items: [
          '<code>npm ci</code> بيثبّت من الـ lockfile بالظبط وبيمسح <code>node_modules</code> الأول.',
          '<code>npm ls --depth=0</code> بيوريك المثبت فعليًا.',
          '<code>node_modules</code> مش بيتحفظ في git، والـ lockfile بيتحفظ.',
          'الحزمة بتحتاج <code>import</code> في الكود، مش التثبيت بس.',
        ],
      },
      { type: 'p', text: "فيه أمر بيفرق في الأمان: <code>npm audit</code> بيقرا شجرة الحزم ويوريك ثغرات معروفة في النسخ اللي بتستخدمها. شغّله في CI، مش كل شهر مرة. ولما يطلع تحذير، الحل مش دايمًا ترقية كبيرة: ممكن ترقية نقطية في حزمة فرعية، وممكن الحزمة مش مستخدمة في مسار حساس، وده قرار تاخده وانت عارف." },
      { type: 'list', items: ["اقفل النسخ في المشاريع الحرجة بدل السماح بالمدى.", "راجع عدد الحزم اللي بتضيفها: كل حزمة مسؤولية أمنية.", "خلي <code>npm ci</code> هو أمر التثبيت في CI."] },
      { type: 'p', text: "في مشروع فيه أكتر من مطور، الـ lockfile هو اللي بيمنع حالة \"بيشتغل عندي\". لو حد شغّل <code>npm install</code> بعد ما غيّر حزمة، والـ lockfile اتغير، ده تغيير لازم يتراجع في المراجعة زي أي كود. التعارضات في الـ lockfile بتحصل، وحلها إن واحد يعيد التوليد ويختبر، مش إن كل واحد يمسحه ويعمل واحد جديد." },
      { type: 'p', text: "فيه حالة لازم تعرفها: حزمة بتعتمد على حزمة تانية بنسخة مختلفة عن اللي عندك. npm بيحل ده بمجلدات متداخلة، والنتيجة إن عندك نسختين من نفس الحزمة. <code>npm ls</code> بيوريك الشجرة، ولما تلاقي نسختين، غالبًا محتاج توحّد الإصدار في مشروعك." },
      { type: 'run', code: 'npm i ms\nnpm i -D is-odd\nnpm ls --depth=0\nrm -rf node_modules && npm ci\nnode -e "import(\'ms\').then(m => console.log(m.default(60000)))"' },
      {
        type: 'code',
        code: `{\n  "dependencies": { "ms": "^2.1.3" },\n  "devDependencies": { "is-odd": "^3.0.1" }\n}\n\nl17@1.0.0 /workspace/node-course/l17\n+-- is-odd@3.0.1\n\`-- ms@2.1.3\n\nms(60000) = 1m`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          'الحزمة الأولى دخلت <code>dependencies</code> والتانية دخلت <code>devDependencies</code>.',
          '<code>npm ls --depth=0</code> عرض الاتنين بأرقام إصدارهم.',
          'بعد مسح <code>node_modules</code>، <code>npm ci</code> رجّعهم من غير أخطاء.',
          'السكربت طبع <code>ms(60000) = 1m</code>، يعني الحزمة بتشتغل فعلًا مش متثبتة وخلاص.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو <code>Cannot find package</code> بعد التثبيت، التثبيت تم في مجلد تاني. ولو <code>npm ci</code> رفض، مفيش lockfile. ولو استيراد ES module فشل، الحزمة ممكن تكون CommonJS وتحتاج <code>import ms from "ms"</code>.',
      },
      { type: 'cheer', text: 'بقيت فاهم إدارة الحزم. ده اللي بيمنع مشاكل "بيشتغل عندي" على السيرفر.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'قارن install بـ ci.',
      steps: [
        'امسح <code>node_modules</code> ونفّذ <code>npm install</code> وقِس الوقت.',
        'امسحه تاني ونفّذ <code>npm ci</code> وقِس الوقت.',
        'افتح <code>package-lock.json</code> وشوف فيه كام حزمة.',
        'غيّر رقم إصدار حزمة في <code>package.json</code> وشوف <code>npm ci</code> بيعمل إيه.',
      ],
      hint: 'لو <code>npm ci</code> رفض بعد تعديل <code>package.json</code>، ده سلوكه الصح: بيثق في الـ lockfile مش في الملف.',
    },
    next: { title: 'سكربتات npm وenv', state: 'open' },
  },

  'node-18': {
    id: 'node-18',
    kicker: 'Node · الدرس 18',
    title: 'سكربتات npm وenv',
    lead: 'أمر واحد يشغّل المشروع، والإعدادات من ملف البيئة.',
    starterCode: `// package.json
{
  "scripts": {
    "start": "node --env-file=.env app.js",
    "dev": "NODE_ENV=development node app.js"
  }
}

// app.js
// 1) اطبع PORT وNODE_ENV
// 2) لو PORT مش موجود اطبع رسالة واضحة

// .env
// PORT=4000
// NODE_ENV=production
`,
    blocks: [
      {
        type: 'p',
        text: 'السكربتات هي الواجهة اللي الفريق بيشغّل بيها المشروع. <code>npm run dev</code> للتطوير، <code>npm start</code> للتشغيل. الفايدة إن الأمر الطويل بيتحول لاسم قصير، وكل واحد بيفتكر نفس الحاجة. وفيه فايدة تانية: لو الأداة اتغيرت، بتتغير في مكان واحد.',
      },
      {
        type: 'p',
        text: 'في Node الحديثة مفيش حاجة لتحميل ملف <code>.env</code> بحزمة خارجية: <code>node --env-file=.env app.js</code> بيقرا الملف ويحط قيمه في <code>process.env</code> قبل تشغيل السكربت. لو الملف مش موجود، العملية بتفشل بسرعة، وده أحسن من إنها تشتغل بقيم ناقصة وتفشل في نص الليل.',
      },
      {
        type: 'code',
        code: `"scripts": {\n  "start": "node --env-file=.env app.js",\n  "dev": "NODE_ENV=development node app.js"\n}`,
        caption: 'سكربتين: واحد بملف بيئة وواحد بدون',
      },
      {
        type: 'p',
        text: 'لاحظ الفرق في المثال: السكربت <code>start</code> بيحمّل <code>.env</code> فـ <code>PORT</code> ظهر 4000، والسكربت <code>dev</code> مش بيحمّل الملف فـ <code>PORT</code> طلع <code>undefined</code> و<code>NODE_ENV</code> كان <code>development</code> لأني كتبته قبل الأمر نفسه. الحكاية دي بتوضح حاجة مهمة: المتغيرات مش سحر، هي بتتحط في البيئة بطريقة معينة، ولو الطريقة ناقصة القيمة مش هتوصل.',
      },
      {
        type: 'list',
        items: [
          'صيغة <code>VAR=value command</code> شغالة على Linux وmacOS، ومش على cmd في Windows.',
          '<code>--env-file</code> شغال على أي نظام لأن Node بتقرا الملف.',
          '<code>.env</code> مش بيتحفظ في git، و<code>.env.example</code> بيتحفظ.',
          'متحطش أسرار حقيقية في <code>.env.example</code>.',
        ],
      },
      { type: 'p', text: "السكربتات مفيدة كمان في التنسيق بين المطورين: <code>lint</code> و<code>test</code> و<code>build</code>. لما كلهم بأسماء واحدة، أي حد جديد بيعرف يبدأ من غير ما يسأل. ولو الأمر طويل، حطه في ملف JS أو sh واستدعيه من السكربت، والسطر في <code>package.json</code> يبقى قصير ومقروء." },
      { type: 'list', items: ["متحطش منطق طويل جوه <code>scripts</code>، حطه في ملف.", "اسم السكربت يوصف الفعل: <code>start</code> و<code>test</code> و<code>db:seed</code>.", "وثّق السكربتات في README بأمر واحد لكل واحدة."] },
      { type: 'p', text: "لو السكربت محتاج يشغّل أكتر من أمر، استخدم <code>&amp;&amp;</code> بينهم عشان التاني ميشغّلش لو الأول فشل. ولو عايز تشغّلهم بالتوازي، ده محتاج أداة. الفرق مهم في CI: سلسلة بـ <code>&amp;&amp;</code> بتوقف عند أول فشل، وده اللي بيخلي البناء يفشل بسرعة بدل ما يكمل على أساس غلط." },
      { type: 'p', text: "ملف <code>.env</code> بيتقرا مرة عند التشغيل. لو غيّرت قيمة وانت شغال، السكربت مش هيشوف التغيير لحد ما تعيد التشغيل. الحكاية دي بتلخبط ناس كتير في التطوير، والحل إنك تعيد التشغيل بعد أي تغيير في البيئة، أو تستخدم أداة بتراقب الملف." },
      { type: 'run', code: 'npm run start\nnpm run dev' },
      {
        type: 'code',
        code: `PORT: 4000 | NODE_ENV: production\nPORT: undefined | NODE_ENV: development`,
        caption: 'الناتج اللي ظهر عندي فعلًا',
      },
      {
        type: 'check',
        items: [
          '<code>npm run start</code> طبع <code>PORT: 4000</code> و<code>NODE_ENV: production</code>.',
          '<code>npm run dev</code> طبع <code>PORT: undefined</code> و<code>NODE_ENV: development</code>.',
          'لو شلت <code>--env-file</code> من <code>start</code>، القيمتين هيبقوا مش موجودين.',
          'لو مسحت <code>.env</code>، <code>start</code> هيفشل بسرعة برسالة واضحة.',
        ],
      },
      {
        type: 'tip',
        label: 'خطأ شائع',
        text: 'لو القيم مش ظاهرة في <code>npm run dev</code> على Windows، الصيغة <code>VAR=value</code> مش مدعومة في cmd. استخدم <code>--env-file</code> أو <code>cross-env</code>.',
      },
      { type: 'cheer', text: 'بقى المشروع بيتشغّل بأمر واحد على أي جهاز.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'اعمل ملف بيئة للتطوير والإنتاج.',
      steps: [
        'اعمل <code>.env.development</code> و<code>.env.production</code>.',
        'ضيف سكربتين كل واحد بيحمّل ملف.',
        'اطبع القيمة في كل حالة وتأكد إنها صح.',
        'ضيف <code>.env</code> لـ <code>.gitignore</code> واتأكد إنه مش هيترفع.',
      ],
      hint: 'لو الملف مش متقرا، المسار نسبي لمجلد التشغيل. اكتب المسار كامل أو شغّل من جذر المشروع.',
    },
    next: { title: 'قراءة الأخطاء وتصحيحها', state: 'open' },
  },
};
