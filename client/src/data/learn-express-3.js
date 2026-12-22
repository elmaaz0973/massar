// شروح دروس Express: الدروس 25 لحد 36.
// الباب السابع مصادقة، والثامن جودة وأمان، والتاسع أربع مشاريع بتجمع القسم كله.

export const expressBodies3 = {
  'express-25': {
    id: 'express-25',
    kicker: 'Express · الدرس 25',
    title: 'bcrypt: تجزئة كلمات المرور',
    lead: 'كلمة المرور متتخزنش زي ما هي. بتتخزن كتجزئة، ومقارنتها بتحصل على التجزئة نفسها.',
    minutes: 12,
    starterCode: `// services/auth.service.js
// 1) تجزئة كلمة المرور
// 2) مقارنتها بعدين
// 3) اتأكد إن الناتج مختلف كل مرة

// TODO: اكتب التجزئة
`,
    blocks: [
      { type: 'p', text: 'تخزين كلمة المرور كنص هو أخطر غلطة في أي مشروع. لو قاعدة البيانات اتكشفت، كل حساب بقى مفتوح، والناس بتستخدم نفس كلمة المرور في مواقع تانية. التخزين الصح إنك تحفظ تجزئة (hash) مش الكلمة نفسها، والتجزئة دي مينفعش ترجع للكلمة الأصلية.' },
      { type: 'p', text: 'bcrypt مصمم للتجزئة دي تحديدًا: بياخد الكلمة ومعاها ملح (salt) عشوائي، ويطلع نص ثابت الطول. الملح بيتحفظ جوه النص الناتج نفسه، فمش محتاج عمود زيادة. وكل مرة بتجزّئ نفس الكلمة، الناتج بيختلف، لأن الملح مختلف.' },
      { type: 'code', code: `import bcrypt from "bcrypt";

const hash = await bcrypt.hash("كلمة سر قوية", 10);
console.log(hash); // $2b$10$...

const same = await bcrypt.compare("كلمة سر قوية", hash);
console.log(same); // true

const wrong = await bcrypt.compare("كلمة تانية", hash);
console.log(wrong); // false`, caption: 'تجزئة ومقارنة' },
      { type: 'p', text: 'لاحظ إن المقارنة مش <code>hash === hash</code>. الناتج بيختلف كل مرة بسبب الملح، فالمقارنة الصح بتحصل بـ <code>compare</code>، وهي اللي بتقرا الملح من النص وتعيد التجزئة وتقارن. أي محاولة تقارن النصوص بنفسك هتفشل دايمًا.' },
      { type: 'p', text: 'الرقم <code>10</code> هو عدد دورات الحساب (cost factor). كل زيادة في الرقم بتضاعف الوقت المطلوب لتجربة كلمة مرور، وده بيبطّئ المهاجم كتير ويبطّئ سيرفرك شوية. القيمة الشائعة بين 10 و12. لو السيرفر بياخد أكتر من نص ثانية في تسجيل الدخول، الرقم عالي أكتر من اللازم لبيئتك.' },
      { type: 'list', items: [
        'كلمة المرور متترجعش في أي رد، ولا في أي سجل، ولا في أي رسالة خطأ.',
        '<code>compare</code> بترجع boolean، ومش بترمي خطأ لو الكلمة غلط.',
        'bcrypt بيقرا أول 72 بايت من الكلمة بس، فلو بتسمح بكلمات أطول، ده حد لازم تعرفه.',
        'التجزئة عملية حسابية مقصود إنها تقيلة، فخد بالك إنها مش بتحصل في كل طلب، بس عند التسجيل والدخول.',
      ] },
      { type: 'p', text: 'فيه مكتبة تانية اسمها <code>bcryptjs</code> بنفس الواجهة بالظبط، ومكتوبة JavaScript خالص فمش محتاجة بناء على السيرفر. لو عندك مشكلة في تثبيت <code>bcrypt</code> على بيئة معينة، بدّلها من غير ما تغيّر كود. النص الناتج من الاتنين متوافق.' },
      { type: 'p', text: 'تفصيلة أمنية: متبعتش رسالة مختلفة لما البريد مش موجود ولما كلمة المرور غلط. الرسالة المختلفة بتقول للمهاجم إن البريد ده مسجل عندك. الرد واحد في الحالتين: بيانات الدخول غلط، وكود <code>401</code>.' },
      { type: 'run', code: 'node -e "import(\'bcrypt\').then(async b => { const h = await b.hash(\'123456\', 10); console.log(h); console.log(await b.compare(\'123456\', h)); })"' },
      { type: 'check', items: [
        'التجزئة بتطلع نص مختلف كل مرة لنفس الكلمة.',
        '<code>compare</code> بترجع <code>true</code> للكلمة الصح و<code>false</code> للغلط.',
        'مفيش كلمة مرور بتظهر في أي رد أو سجل.',
        'عرفت إن رقم الـ cost هو اللي بيحدد الوقت، وإنه بين 10 و12 في الغالب.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو <code>compare</code> بترجع <code>false</code> دايمًا، يبقى بتخزّن الكلمة الأصلية في مكان والتجزئة في مكان تاني، أو بتجزّئ تاني قبل المقارنة. خزّن الناتج من <code>hash</code> زي ما هو ومرّره لـ <code>compare</code>.' },
      { type: 'cheer', text: 'بقى عندك طريقة آمنة لتخزين كلمات المرور. ده أساس أي تسجيل دخول.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'جرّب التجزئة بعينك.',
      steps: [
        'جزّئ نفس الكلمة مرتين وقارن الناتجين.',
        'قارن الكلمة الصح والغلط بـ <code>compare</code>.',
        'جرّب cost من 8 و12 وسجّل الوقت.',
        'اكتب دالة <code>hashPassword</code> و<code>verifyPassword</code> في خدمة.',
      ],
      hint: 'لو الوقت طويل جدًا مع cost عالي، ده طبيعي ومقصود. اختار قيمة توازن بين الأمان وسرعة تسجيل الدخول.',
    },
    next: { title: 'تسجيل ودخول', state: 'open' },
  },

  'express-26': {
    id: 'express-26',
    kicker: 'Express · الدرس 26',
    title: 'تسجيل ودخول',
    lead: 'مسارين: واحد بيضيف مستخدم، وواحد بيرجّع توكن. وكل حالة ليها كودها.',
    minutes: 14,
    starterCode: `// POST /auth/register
// POST /auth/login
// 1) تحقق من البيانات
// 2) تجزئة كلمة المرور
// 3) رجّع توكن

// TODO: اكتب المسارين
`,
    blocks: [
      { type: 'p', text: 'التسجيل والدخول مسارين منفصلين بمسؤوليات واضحة. التسجيل بياخد بيانات، بيتأكد إن البريد مش مستخدم، بيجزّئ كلمة المرور، بيحفظ المستخدم، وبيرجّع بياناته من غير كلمة المرور. الدخول بياخد بريد وكلمة، بيدوّر، بيقارن، وبيرجّع توكن.' },
      { type: 'p', text: 'التسجيل ممكن يفشل بسبب تعارض: البريد مسجل قبل كده. الكود الصح <code>409 Conflict</code>، لأن الطلب نفسه سليم بس بيتعارض مع حالة موجودة. لو رجّعت <code>400</code>، الفرونت مش هيعرف يفرّق بين بريد مكرر وبيانات ناقصة.' },
      { type: 'code', code: `router.post("/register", async (req, res) => {
  const data = registerSchema.parse(req.body);
  if (users.find((u) => u.email === data.email)) {
    throw new ApiError(409, "CONFLICT", "البريد مسجل بالفعل");
  }
  const passwordHash = await bcrypt.hash(data.password, 10);
  const user = { id: nextId++, email: data.email, passwordHash, role: "user" };
  users.push(user);
  res.status(201).json({ data: { id: user.id, email: user.email } });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = users.find((u) => u.email === email);
  const ok = user && (await bcrypt.compare(password ?? "", user.passwordHash));
  if (!ok) throw new ApiError(401, "UNAUTHENTICATED", "بيانات الدخول غير صحيحة");

  const token = jwt.sign({ sub: user.id, role: user.role }, env.jwtSecret, { expiresIn: "1h" });
  res.json({ data: { token } });
});`, caption: 'تسجيل ودخول بالتوكن' },
      { type: 'p', text: 'في سطر الدخول فيه تفصيلة صغيرة بتوفر مشكلة: لو المستخدم مش موجود، <code>user</code> بيبقى <code>undefined</code>، و<code>user.passwordHash</code> هيرمي خطأ. عشان كده <code>user &amp;&amp;</code> قبل <code>compare</code>. النتيجة إن الحالتين (مستخدم مش موجود أو كلمة غلط) بترجع نفس الـ <code>401</code> بنفس الرسالة، وده مطلوب أمنيًا.' },
      { type: 'p', text: 'رد التسجيل فيه <code>id</code> و<code>email</code> بس. مفيش <code>passwordHash</code> ولا حتى كلمة المرور. القاعدة: أي كائن مستخدم بيطلع من السيرفر لازم يعدّي على دالة بتحوّله لشكل آمن، مش إنك تفتكر تشيل الحقل كل مرة. الفلترة اليدوية بتنسى في مسار واحد وتبقى مصيبة.' },
      { type: 'list', items: [
        'التسجيل: <code>201</code> مع بيانات المستخدم من غير أسرار.',
        'البريد المكرر: <code>409</code>.',
        'بيانات ناقصة أو غلط: <code>400</code> من مخطط التحقق.',
        'دخول فاشل: <code>401</code> برسالة واحدة للحالتين.',
        'دخول ناجح: <code>200</code> مع التوكن.',
      ] },
      { type: 'p', text: 'المسارين دول من أول المسارات اللي بتحتاج حد للطلبات: أي حد يقدر يجرّب كلمات مرور بسرعة. حط لهم limiter في الدرس 29، ومتستناش لحد ما المشكلة تحصل. التحديد مش بديل عن كلمة مرور قوية، بس بيقلل التجربة العشوائية بشكل كبير.' },
      { type: 'run', code: 'curl -s -X POST http://localhost:3000/auth/register -H "Content-Type: application/json" -d "{\\"email\\":\\"a@b.com\\",\\"password\\":\\"12345678\\"}" | jq\ncurl -s -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\\"email\\":\\"a@b.com\\",\\"password\\":\\"12345678\\"}" | jq' },
      { type: 'check', items: [
        'التسجيل بيرجع <code>201</code> ومن غير أي كلمة مرور في الرد.',
        'التسجيل بنفس البريد بيرجع <code>409</code>.',
        'الدخول بكلمة غلط بيرجع <code>401</code> بنفس رسالة البريد الغلط.',
        'الدخول الصح بيرجع توكن بيبدأ بـ <code>ey</code>.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو الرد بيرجع كائن المستخدم كامل وفيه <code>passwordHash</code>، شيله من أي رد. حتى التجزئة مش حاجة تطلع للعميل، ومش محتاجها في أي واجهة.' },
      { type: 'cheer', text: 'بقى عندك تسجيل ودخول شغالين بأكواد صح. فاضل التوكن يتقرا ويحمي مسارات.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'جرّب كل حالة.',
      steps: [
        'سجّل مستخدم جديد وشوف الرد.',
        'سجّل بنفس البريد وشوف <code>409</code>.',
        'ادخل بكلمة غلط وشوف <code>401</code>.',
        'ادخل صح واحفظ التوكن في متغير للطلبات الجاية.',
      ],
      hint: 'لو <code>409</code> مش بيطلع، يبقى البحث عن البريد بيقارن حروف كبيرة وصغيرة كأنهم مختلفين. وحّد البريد لصيغة واحدة قبل الحفظ.',
    },
    next: { title: 'JWT: التوكن والتحقق', state: 'open' },
  },

  'express-27': {
    id: 'express-27',
    kicker: 'Express · الدرس 27',
    title: 'JWT: التوكن والتحقق',
    lead: 'التوكن تلات أجزاء: رؤوس وبيانات وتوقيع. التوقيع هو اللي بيمنع التلاعب.',
    minutes: 14,
    starterCode: `// middlewares/auth.js
// 1) اقرا Authorization
// 2) تحقق من التوكن
// 3) حط المستخدم على req

// TODO: اكتب middleware الحماية
`,
    blocks: [
      { type: 'p', text: 'JWT نص من تلات أجزاء بينهم نقط: الرؤوس، والبيانات (payload)، والتوقيع. الرؤوس والبيانات مجرد Base64، يعني أي حد يقدر يقراهم. الجزء التالت هو توقيع محسوب بمفتاح سري، وهو اللي بيمنع حد يعدّل البيانات ويعيد إرسالها.' },
      { type: 'p', text: 'عشان كده قاعدة أساسية: متحطش في التوكن أي حاجة سرية. حط معرّف المستخدم ودوره ووقت الانتهاء، ومش أكتر. لو حطيت رقم قومي أو تفاصيل شخصية، افتكر إن أي حد عنده التوكن يقدر يقراها من غير أي مفتاح.' },
      { type: 'code', code: `import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function requireAuth(req, res, next) {
  const header = req.get("authorization") ?? "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "محتاج تسجيل دخول" } });
  }

  try {
    req.user = jwt.verify(token, env.jwtSecret);
    next();
  } catch {
    res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "التوكن غير صالح أو منتهي" } });
  }
}`, caption: 'middleware بتحمي أي مسار تحطها عليه' },
      { type: 'p', text: '<code>jwt.verify</code> بترمي استثناء لو التوقيع غلط أو التوكن منتهي، وبترجّع البيانات لو سليم. عشان كده الـ <code>try/catch</code> ضروري. لو استخدمت <code>jwt.decode</code> بدلها، انت بتقرا البيانات من غير ما تتحقق من التوقيع، وده معناه إن أي حد يقدر يزوّر توكن ويبقى أي مستخدم يعيبه.' },
      { type: 'p', text: '<code>expiresIn: "1h"</code> بتخلي التوكن ينتهي بعد ساعة، و<code>verify</code> بترفضه بعد كده. مدة قصيرة آمن أكتر بس بتزعج المستخدم. الحل العملي في المشاريع: توكن وصول قصير (15 دقيقة لساعة) وتوكن تحديث طويل، والفرونت بيجيب توكن جديد لما القديم ينتهي.' },
      { type: 'list', items: [
        'التوكن بيتبعت في رأس <code>Authorization: Bearer &lt;token&gt;</code>.',
        'المفتاح السري في متغيرات البيئة، ومفيش نسخة منه في الكود.',
        'التوكن stateless: السيرفر مش بيحفظه، فمفيش إلغاء فوري بدون قايمة إضافية.',
        'لو غيرت المفتاح السري، كل التوكنات القديمة بتبقى غير صالحة فورًا.',
      ] },
      { type: 'p', text: 'لما تحمي مسار، ركّب <code>requireAuth</code> قبله: <code>router.get("/me", requireAuth, getMe)</code>. الطلب بيعدّي على الحماية الأول، ولما توصل للدالة <code>req.user</code> موجود. ومفيش دالة محمية بتقرا المستخدم من جسم الطلب، لأن أي حد يقدر يبعت أي <code>id</code> في الجسم.' },
      { type: 'p', text: 'فيه حاجة اسمها <code>sub</code> في الـ payload، وهي الاختصار القياسي لمعرّف المستخدم. استخدمها بدل اسم مخترع زي <code>userId</code>، لأن أي مكتبة بتتعامل مع JWT بتفهمها. وباقي الحقول القياسية: <code>iat</code> وقت الإصدار، و<code>exp</code> وقت الانتهاء، و<code>iss</code> المُصدر.' },
      { type: 'run', code: 'TOKEN=$(curl -s -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\\"email\\":\\"a@b.com\\",\\"password\\":\\"12345678\\"}" | jq -r ".data.token")\ncurl -s http://localhost:3000/auth/me -H "Authorization: Bearer $TOKEN" | jq\ncurl -s http://localhost:3000/auth/me -H "Authorization: Bearer xxx" | jq' },
      { type: 'check', items: [
        'طلب من غير رأس رجع <code>401</code>.',
        'توكن صالح وصل للدالة و<code>req.user</code> موجود.',
        'توكن متعدّل رجع <code>401</code> من <code>verify</code> مش من <code>decode</code>.',
        'التوكن فيه <code>sub</code> و<code>exp</code>، ومفيهوش أي بيانات حساسة.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو التوكن الصالح بيرجع <code>401</code>، اتأكد إن المفتاح السري واحد في التوقيع والتحقق. تغييره بين التشغيلين بيلغي كل التوكنات، وده أشهر سبب لـ 401 مش مفهوم.' },
      { type: 'cheer', text: 'بقى عندك مسارات محمية بتوكن، والمستخدم بيوصل للدالة من غير ما يبعته في الجسم.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'احمي مسار واختبره.',
      steps: [
        'اعمل <code>middlewares/auth.js</code> بـ <code>requireAuth</code>.',
        'اعمل مسار <code>GET /auth/me</code> بيرجّع بيانات <code>req.user</code>.',
        'اختبره بتوكن صالح ومن غيره وبتوكن معدّل.',
        'جرّب توكن منتهي بـ <code>expiresIn: "1s"</code> واستنى ثانية.',
      ],
      hint: 'لو <code>req.user</code> <code>undefined</code> في المسار، يبقى <code>requireAuth</code> مش متركّب قبل الدالة أو بيرد قبل <code>next()</code>.',
    },
    next: { title: 'الأدوار والصلاحيات', state: 'open' },
  },

  'express-28': {
    id: 'express-28',
    kicker: 'Express · الدرس 28',
    title: 'الأدوار والصلاحيات',
    lead: 'التوكن بيقول مين انت، والدور بيقول مسموح لك بإيه. الاتنين مش نفس الحاجة.',
    minutes: 13,
    starterCode: `// middlewares/require-role.js
// 1) اتأكد إن المستخدم موجود
// 2) شوف دوره
// 3) اسمح أو ارفض

// TODO: اكتب middleware الدور
`,
    blocks: [
      { type: 'p', text: 'بعد ما عرفت مين المستخدم بالتوكن، السؤال التاني: هل مسموح له يعمل الحاجة دي؟ الأدوار أبسط طريقة: المستخدم ليه <code>role</code> زي <code>user</code> أو <code>admin</code>، والمسارات الحساسة بتشترط دور معين. الفكرة بسيطة، والتفاصيل هي اللي بتفرق.' },
      { type: 'p', text: 'القاعدة اللي بتحل معظم اللخبطة: <code>401</code> لما مش عارفين مين انت، و<code>403</code> لما عارفين ومش مسموح. لو المستخدم مسجّل وعنده توكن سليم بس بيحاول يمسح مقال مش بتاعه، ده <code>403</code> مش <code>401</code>. الرد بـ <code>401</code> هنا بيخلي الفرونت يطلّعه من الحساب ويحاول يسجّل دخول تاني، وده مش اللي محتاجه.' },
      { type: 'code', code: `export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "محتاج تسجيل دخول" } });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: { code: "FORBIDDEN", message: "مش مسموح لك بالإجراء ده" } });
    }
    next();
  };
}

// في المسارات
router.delete("/:id", requireAuth, requireRole("admin"), deleteArticle);`, caption: 'middleware بيرجع middleware' },
      { type: 'p', text: 'لاحظ الشكل: <code>requireRole</code> بترجّع دالة، مش إنها دالة middleware نفسها. السبب إنك محتاج تمرّر الأدوار المسموحة. الشكل ده اسمه higher-order function، وبتستخدمه في كل middleware ليها إعدادات.' },
      { type: 'p', text: 'فيه نوع صلاحية تاني غير الدور، وهو الملكية: المستخدم عادي بس صاحب المقال. الدور مش بيكفي هنا، لأن كل المستخدمين ليهم نفس الدور. التحقق بيحصل جوه الدالة: بتقرا المقال، وتقارن <code>article.authorId</code> بـ <code>req.user.sub</code>.' },
      { type: 'list', items: [
        'الدور بيوصف نوع المستخدم، والملكية بتوصف علاقته بالمورد.',
        'متعتمدش على <code>role</code> جاي في جسم الطلب، خده من التوكن بس.',
        'التحقق من الملكية بعد ما تجيب المورد، وقبل أي تعديل.',
        'لو المورد مش موجود، <code>404</code> أول، وبعدين فكّر في الصلاحية.',
      ] },
      { type: 'p', text: 'فيه تفصيلة أمنية صغيرة بتفرق: لو مورد مش بتاع المستخدم، ترجّع <code>404</code> ولا <code>403</code>؟ <code>403</code> بيقول له إن المورد موجود بس مش من حقه، وده بيكشف وجود عناصر مش بتاعته. لو ده يفرق في مشروعك، استخدم <code>404</code> للملكية و<code>403</code> للأدوار. الاتنين مقبولين، بس اختار بوعي.' },
      { type: 'p', text: 'وأخيرًا، الأدوار بتتغير مع الوقت: مشروع بيبدأ بـ <code>user</code> و<code>admin</code>، وبعدين بيحتاج <code>editor</code> و<code>moderator</code>. خلي الأدوار في مكان واحد كقايمة ثابتة، واستخدمها في الكود بدل نصوص مكتوبة في كل مسار. لما تضيف دور جديد، هتضيفه في مكان واحد.' },
      { type: 'run', code: 'TOKEN=$(curl -s -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\\"email\\":\\"a@b.com\\",\\"password\\":\\"12345678\\"}" | jq -r ".data.token")\ncurl -s -o /dev/null -w "%{http_code}\\n" -X DELETE http://localhost:3000/api/articles/1 -H "Authorization: Bearer $TOKEN"' },
      { type: 'check', items: [
        'مستخدم عادي بياخد <code>403</code> على مسار الأدمن.',
        'مستخدم من غير توكن بياخد <code>401</code> على نفس المسار.',
        'الملكية بتتحقق من <code>req.user.sub</code> مش من الجسم.',
        'الأدوار مكتوبة في مكان واحد ومستخدمة في المسارات.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو الأدمن بياخد <code>403</code>، يبقى الدور في التوكن مش موجود أو اسمه مختلف عن اللي في <code>requireRole</code>. اطبع <code>req.user</code> مرة في المسار وشوف الحقول الحقيقية.' },
      { type: 'cheer', text: 'بقى عندك تحكم حقيقي في مين يعمل إيه، بأكواد HTTP صح.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'ضيف أدوار وصلاحيات.',
      steps: [
        'اعمل <code>requireRole</code> بالأدوار المسموحة.',
        'احمي مسار الحذف بالأدمن.',
        'ضيف تحقق ملكية لمقال عادي.',
        'اختبر بالحالتين وسجّل الأكواد.',
      ],
      hint: 'لو <code>requireRole</code> بترمي خطأ عند التركيب، يبقى بترجّع دالة لكن مركّبها بالشكل الغلط. الصح <code>requireRole("admin")</code> مش <code>requireRole</code>.',
    },
    next: { title: 'helmet، rate limit', state: 'open' },
  },

  'express-29': {
    id: 'express-29',
    kicker: 'Express · الدرس 29',
    title: 'helmet، rate limit',
    lead: 'رؤوس بتقلل سطح الهجوم، وحد للطلبات بيمنع الإغراق.',
    minutes: 13,
    starterCode: `// app.js
// 1) ركّب helmet
// 2) ركّب limiter على /auth
// 3) اختبر 429

// TODO: اضبط الأمان
`,
    blocks: [
      { type: 'p', text: 'helmet مكتبة بتضبط مجموعة رؤوس HTTP بحيث تقلل هجمات معروفة. بتشيل <code>x-powered-by</code> اللي بيقول للناس إنك على Express، وبتضيف رؤوس زي <code>X-Content-Type-Options: nosniff</code> و<code>X-Frame-Options</code> و<code>Referrer-Policy</code>. سطر واحد بيغطي حاجات كنت هتنسى نصها.' },
      { type: 'p', text: 'helmet بتضيف كمان سياسة أمان المحتوى (CSP) في نسخها الحديثة، وهي أهم حاجة في المتصفح لمنع سكربتات غريبة. لكن لو عندك فرونت بيستخدم مكتبات خارجية، السياسة الافتراضية ممكن تمنعها. ابدأ بالافتراضي، وشوف الأخطاء في المتصفح، وعدّل السياسة على قد اللي محتاجه فعلًا.' },
      { type: 'code', code: `import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

app.use(helmet());

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: { code: "TOO_MANY_REQUESTS", message: "حاول بعد شوية" } },
});

app.use("/auth", authLimiter);`, caption: 'أمان عام، وحد على مسارات الدخول' },
      { type: 'p', text: 'الـ limiter بيعدّ الطلبات لكل عنوان IP في نافذة زمنية، ولما تتجاوزها بيرد <code>429</code>. القيمة <code>10</code> في ربع ساعة مناسبة لمسارات الدخول، ومش مناسبة لمسارات القراءة العامة. حط limiter عامًا واسعًا، وlimiter ضيق على المسارات الحساسة زي الدخول والتسجيل.' },
      { type: 'p', text: 'لو سيرفرك ورا بروكسي أو CDN، <code>req.ip</code> هيبقى عنوان البروكسي مش عنوان المستخدم، وكل المستخدمين هيبقوا في نفس العدّاد. الحل <code>app.set("trust proxy", 1)</code> لما يكون قدامك بروكسي واحد. متخليهاش <code>true</code> على طول، لأن أي حد يقدر يزوّر الرأس ويغيّر الـ IP اللي بيتحسب.' },
      { type: 'list', items: [
        '<code>helmet()</code> قبل المسارات، عشان الرؤوس تتحط على كل رد.',
        'العدّاد في الذاكرة بيتصفّر مع إعادة التشغيل، ومش مشترك بين نسختين من السيرفر.',
        'لو عندك أكتر من نسخة، محتاج مخزن مشترك زي Redis عشان العدّ يبقى واحد.',
        'التحديد مش بديل عن مصادقة قوية، هو طبقة تقلل المحاولات المتكررة.',
      ] },
      { type: 'p', text: 'فيه تفصيلة على الرؤوس: بعضها بيأثر على المتصفح بس، زي CSP وX-Frame-Options، وبعضها بيأثر على أي عميل. عشان كده اختبارك بـ curl مش هيوريك كل حاجة. استخدم تبويب الشبكة في المتصفح، وشوف الرؤوس الفعلية على الرد، وممكن تلاقي تحذيرات في الـ Console.' },
      { type: 'p', text: 'وأخيرًا: متعتمدش على رؤوس الأمان في إنها تحمي الـ API من الاستخدام الغلط. هي بتحمي المتصفح من حاجات معينة، لكن طلب من سكربت مش متأثر بيها. الحماية الحقيقية بتيجي من المصادقة والتحقق من المدخلات وحدود المعدل.' },
      { type: 'run', code: 'curl -sI http://localhost:3000/api/articles | grep -i -E "x-frame|x-content|x-powered"\nfor i in $(seq 1 12); do curl -s -o /dev/null -w "%{http_code} " -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{}"; done; echo' },
      { type: 'check', items: [
        'الردود فيها رؤوس helmet، و<code>x-powered-by</code> مش موجود.',
        'بعد 10 محاولات دخول، الرد بقى <code>429</code>.',
        'الرسالة في الرد 429 بنفس شكل أخطاءك.',
        'عرفت إن <code>trust proxy</code> لازم يتظبط لو ورا بروكسي.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو الـ limiter بيعدّ كل المستخدمين كأنهم واحد، يبقى كلهم بيمروا من نفس البروكسي و<code>req.ip</code> واحد. ظبط <code>trust proxy</code> بالقيمة الصح لعدد البروكسيات عندك.' },
      { type: 'cheer', text: 'بقى عندك طبقتين أمان بسطرين. الحاجات دي في المشاريع الحقيقية بتتنسى، وانت عملتها من الأول.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'جرّب الأمان بعينك.',
      steps: [
        'ركّب helmet وشوف الرؤوس قبل وبعد.',
        'ركّب limiter على <code>/auth</code> بحد 5.',
        'جرّب 7 طلبات وسجّل الأكواد.',
        'ضيف limiter عامًا بحد 100 واختبر إنه مش بيأثر على القراءة.',
      ],
      hint: 'لو الـ limiter مش بيفعّل، اتأكد إنه متركّب قبل الراوتر اللي بيحميه، مش بعده.',
    },
    next: { title: 'الاختبارات بـ supertest', state: 'open' },
  },

  'express-30': {
    id: 'express-30',
    kicker: 'Express · الدرس 30',
    title: 'الاختبارات بـ supertest',
    lead: 'اختبر الـ API كدالة: من غير منفذ، ومن غير سيرفر شغال في الخلفية.',
    minutes: 14,
    starterCode: `// tests/articles.test.js
// 1) استورد app
// 2) اطلب endpoint
// 3) اتأكد من الكود والجسم

// TODO: اكتب أول اختبار
`,
    blocks: [
      { type: 'p', text: 'لما فصلت <code>app</code> عن <code>server</code> في الدرس 4، كنت بتجهّز للحظة دي. <code>supertest</code> بتاخد كائن <code>app</code> كدالة وبتنده عليها بطلب وهمي، من غير شبكة ولا منفذ. يعني اختباراتك بتشتغل في أجزاء من الثانية، ومش بتتصادم على المنفذ مع سيرفر شغال.' },
      { type: 'p', text: 'Node فيه مشغّل اختبارات جاهز من غير أي حزمة: <code>node:test</code>. بيكتب <code>test("اسم", async () => {})</code>، وبيشتغل بأمر <code>node --test</code>. لو ضفت <code>supertest</code> بس، عندك اختبارات API كاملة من غير إطار كبير.' },
      { type: 'code', code: `import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../src/app.js";

test("GET /api/articles بيرجع 200 وقايمة", async () => {
  const res = await request(app).get("/api/articles").expect(200);
  assert.ok(Array.isArray(res.body.data));
});

test("POST /api/articles بجسم ناقص بيرجع 400", async () => {
  const res = await request(app)
    .post("/api/articles")
    .send({})
    .expect(400);
  assert.equal(res.body.error.code, "VALIDATION_FAILED");
});

test("مسار مش موجود بيرجع 404", async () => {
  await request(app).get("/nope").expect(404);
});`, caption: 'تلات اختبارات بتغطي الحالات المهمة' },
      { type: 'p', text: '<code>.expect(200)</code> بتفشل الاختبار لو الكود مختلف، ومش محتاج <code>assert</code> عليها. لكن الجسم لازم تتأكد منه بنفسك: <code>res.body</code> هو JSON متحلل. لو الرد مش JSON، <code>res.body</code> بيبقى كائن فاضي، وهنا بتحتاج <code>res.text</code> عشان تشوف اللي رجع فعلًا.' },
      { type: 'list', items: [
        'اختبار لكل مسار: حالة ناجحة، وحالة فاشلة واحدة على الأقل.',
        'اختبر كود الحالة وشكل الجسم، مش الكود بس.',
        'اختبر المسارات المحمية من غير توكن، وبتوكن غلط، وبتوكن صالح.',
        'كل اختبار يبدأ من حالة معروفة، مش معتمد على اللي قبله.',
      ] },
      { type: 'p', text: 'أهم تفصيلة في الاختبارات هي العزل. لو الـ <code>app</code> بيستورد بيانات في الذاكرة من ملف، كل الاختبارات بتشتغل على نفس المصفوفة، واختبار بيضيف عنصر بيأثر على اختبار تاني. الحل إنك تعمل دالة <code>reset</code> في الخدمة بتصفّر البيانات، وتناديها قبل كل اختبار.' },
      { type: 'p', text: 'ولما تختبر مسار محمي، محتاج توكن. طريقتين: تعمل توكن بـ <code>jwt.sign</code> جوه الاختبار بمفتاح الاختبار، أو تعمل تسجيل دخول حقيقي في بداية الاختبار وتستخدم التوكن. التانية أقرب للواقع، والأولى أسرع. في المشروع الصغير، التانية بتغطي مسار الدخول نفسه كمان.' },
      { type: 'run', code: 'npm test\nnode --test tests/' },
      { type: 'check', items: [
        'الاختبارات بتشتغل من غير ما تشغّل سيرفر في ترمنال تاني.',
        'عندك اختبار لكل حالة فشل أساسية: 400 و404 و401.',
        'الاختبارات مستقلة، وتشغيلها مرتين متتاليتين بيعطي نفس النتيجة.',
        '<code>npm test</code> بيشغّلهم كلهم بأمر واحد.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو اختبار بيفشل مرة وينجح مرة، غالبًا الاختبارات بتشتغل على نفس البيانات. أضف <code>reset</code> في <code>beforeEach</code>، ومتخليش اختبار يعتمد على ترتيب تشغيل اختبار تاني.' },
      { type: 'cheer', text: 'بقى عندك اختبارات بتشتغل في ثواني. من هنا أي تعديل بتعمله بتتأكد منه قبل ما تكسره.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'غطّي الـ API باختبارات.',
      steps: [
        'اكتب اختبارًا لكل مسار في مشروعك.',
        'ضيف اختبار للمسار المحمي من غير توكن.',
        'ضيف <code>reset</code> للبيانات قبل كل اختبار.',
        'شغّل الاختبارات مرتين وتأكد إن النتيجة ثابتة.',
      ],
      hint: 'لو <code>request is not a function</code>، يبقى بتستورد <code>supertest</code> بشكل غلط. في ESM: <code>import request from "supertest"</code>.',
    },
    next: { title: 'سجلات الطلبات', state: 'open' },
  },

  'express-31': {
    id: 'express-31',
    kicker: 'Express · الدرس 31',
    title: 'سجلات الطلبات',
    lead: 'السجل هو اللي بيحكي لك اللي حصل وانت مش قدام السيرفر.',
    minutes: 12,
    starterCode: `// app.js
// 1) ركّب morgan
// 2) ضيف معرّف الطلب للتنسيق
// 3) شوف سطر لكل طلب

// TODO: اضبط السجلات
`,
    blocks: [
      { type: 'p', text: 'في التطوير انت شايف الترمنال، وفي الإنتاج مفيش حد قاعد. السجل هو اللي بيقول لك: الطلب ده وصل، ورد بكام، وخد كام مللي. من غيره، أول شكوى من مستخدم هتبقى تخمين، وهتضيّع ساعة في سؤال ملوش إجابة.' },
      { type: 'p', text: '<code>morgan</code> هو middleware السجلات الأشهر في Express. فيه تنسيقات جاهزة: <code>dev</code> ملوّن ومختصر للتطوير، و<code>combined</code> فيه تفاصيل كاملة للإنتاج. التنسيق بيتحدد بسطر واحد، وباقي الشغل بيحصل لوحده.' },
      { type: 'code', code: `import morgan from "morgan";

morgan.token("id", (req) => req.id ?? "-");
app.use(morgan(":id :method :url :status :response-time ms"));

// أو في الإنتاج
if (env.nodeEnv === "production") {
  app.use(morgan("combined"));
}`, caption: 'سجل فيه معرّف الطلب' },
      { type: 'p', text: 'لاحظ <code>morgan.token</code>: بيعرّف حقل جديد تقدر تستخدمه في التنسيق. لو ضفت <code>req.id</code> من الدرس 10، بقى كل سطر سجل فيه المعرّف اللي بيرجّع للعميل في الرؤوس. لما حد يبعت لك معرّف طلب، بتدور بيه وتلاقي السطر في ثانية.' },
      { type: 'list', items: [
        'سجّل الـ method والمسار وكود الحالة والزمن في كل سطر.',
        'متحطش رأس <code>authorization</code> ولا جسم الطلب في السجل.',
        'في الإنتاج، السجلات بتتكتب في ملف أو خدمة تجميع، مش في الترمنال.',
        'سجل الأخطاء منفصل عن سجل الطلبات: الاتنين بيكملوا بعض.',
      ] },
      { type: 'p', text: 'فيه تفصيلة في تنسيق <code>combined</code>: بيسجّل عنوان IP والـ User-Agent. لو السيرفر ورا بروكسي، الـ IP هيتسجل غلط إلا لو ظبطت <code>trust proxy</code>، وساعتها هتشوف هجوم من عنوان واحد وهو في الحقيقة من مية عنوان. ولما تقرا السجل بجد، ابدأ من المعرّف مش من التاريخ: <code>grep "abc-123" app.log</code> بيوريك كل سطور الطلب ده بالترتيب، ولو مفيش معرّف هتقرأ ألف سطر وتخمّن.' },
      { type: 'p', text: 'لما المشروع يكبر، السجلات النصية بتبقى صعبة البحث. الحل تسجيل JSON: كل سطر كائن فيه الحقول اللي محتاجها. بعد كده أي أداة تجميع تقدر تفلتر وتجمع. الفكرة نفسها: الحقول ثابتة ومعروفة، والقيم بتتغير.' },
      { type: 'p', text: 'حجم السجل بيكبر بسرعة: ألف طلب في الساعة معناه ألف سطر. لو خليته في الترمنال، بيضيع أول ما العملية تقف. لو خليته في ملف من غير دوران، بياكل القرص. الحل إن الملف بيتقسم كل يوم أو كل حجم معين، والقديم بيتشال بعد مدة تحددها انت. ده إعداد سطرين في الأداة اللي بتسجل بيه.' },
      { type: 'p', text: 'وفي الآخر، السجل مش للزينة: هو اللي بيثبت إن الطلب وصل، وبيرد بكام، وفي كام مللي. لما حد يقول لك الموقع بطيء، السجل بيقول لك أنهي endpoint، ولو فيه خطأ متكرر بيقول لك عدده. الأرقام دي هي اللي بتوجه الشغل، مش الإحساس.' },
      { type: 'run', code: 'curl -s http://localhost:3000/api/articles > /dev/null\n# وبص على الترمنال: سطر فيه المعرّف والكود والزمن' },
      { type: 'check', items: [
        'كل طلب بيسيب سطر واحد على الأقل.',
        'السطر فيه معرّف الطلب اللي رجع في الرؤوس.',
        'مفيش رؤوس حساسة ولا أجسام في السجل.',
        'السجل في الإنتاج بيتكتب في مكان دائم مش في الترمنال.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'لو السجل بيطبع جسم الطلب كامل، شيله. الأجسام فيها كلمات مرور وبيانات شخصية، والسجل بيتقرا من ناس مش من حقها تشوفها.' },
      { type: 'cheer', text: 'بقى عندك سجل بيحكي قصة كل طلب. ده اللي بيفرق بين تصليح سريع وتخمين طويل.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'ظبط السجل على مشروعك.',
      steps: [
        'ركّب <code>morgan</code> بتنسيق <code>dev</code> في التطوير.',
        'ضيف <code>morgan.token("id")</code> واستخدمه.',
        'شغّل تنسيق <code>combined</code> وشوف الفرق.',
        'سجّل سطر خطأ في معالج الأخطاء بنفس المعرّف.',
      ],
      hint: 'لو المعرّف بيطلع <code>-</code>، يبقى السجل متركّب قبل middleware المعرّف. رتّبهم: المعرّف الأول.',
    },
    next: { title: 'الأداء: الكاش والضغط', state: 'open' },
  },

  'express-32': {
    id: 'express-32',
    kicker: 'Express · الدرس 32',
    title: 'الأداء: الكاش والضغط',
    lead: 'رد أصغر وشغل أقل: الضغط بيقلل الحجم، والكاش بيمنع الطلب أصلًا.',
    minutes: 13,
    starterCode: `// app.js
// 1) ركّب compression
// 2) شوف الفرق في الحجم
// 3) اضبط الكاش للملفات الثابتة

// TODO: اضبط الأداء
`,
    blocks: [
      { type: 'p', text: 'الضغط بيقلل حجم الرد قبل ما يتبعت، والمتصفح بيفكّه. لـ JSON كبير الفرق واضح: نص متكرر بيتضغط لنسبة صغيرة من حجمه. <code>compression</code> middleware بتعمل ده لوحده، بشرط إن العميل يبعت <code>Accept-Encoding</code>، وده أي متصفح بيعمله.' },
      { type: 'p', text: 'فيه تفصيلة صغيرة بتوفر وقت: الضغط مش مجاني، بياخد معالج. عشان كده <code>compression</code> فيها <code>threshold</code>، والافتراضي بيضغط الردود فوق حجم معين بس. ضغط رد صغير بحجم 200 بايت بيخلي الرد أكبر مش أصغر، لأن رؤوس الضغط بتزيد الحجم.' },
      { type: 'code', code: `import compression from "compression";

app.use(compression({ threshold: 1024 }));

app.use("/files", express.static("uploads", { maxAge: "7d" }));

app.get("/api/articles", (req, res) => {
  res.set("Cache-Control", "public, max-age=60");
  res.json({ data: service.list() });
});`, caption: 'ضغط وكاش بمستويات مختلفة' },
      { type: 'p', text: 'الكاش نوعين: كاش المتصفح وكاش البروكسي. <code>Cache-Control: public, max-age=60</code> بتقول للاتنين إن الرد صالح دقيقة. الملفات الثابتة زي الصور بتاخد مدة طويلة، لأنها بتتغيرش. ردود الـ API اللي فيها بيانات مستخدم متتخزّنش أبدًا، وساعتها <code>no-store</code> هي الصح.' },
      { type: 'list', items: [
        '<code>ETag</code> بيتضاف تلقائيًا، وبيخلي المتصفح يسأل وياخد <code>304</code> لو الرد متغيرش.',
        '<code>max-age</code> بالثواني، و<code>s-maxage</code> للبروكسي المشترك.',
        'أي رد محمي بتوكن ياخد <code>no-store</code>، وإلا ممكن يتخزن في مكان مش المفروض.',
        'الملفات اللي اسمها بيتغير مع كل نسخة بتاخد كاش طويل بأمان.',
      ] },
      { type: 'p', text: 'القياس قبل التحسين. أمر واحد بيوريك الزمن والحجم: <code>curl -s -o /dev/null -w "%{time_total} %{size_download}\\n" URL</code>. قيس قبل وبعد الضغط، وبعد الكاش. لو الرقم مش اتحسن، الضغط مش هو المشكلة، ووقتك في مكان تاني. التحسين من غير قياس غالبًا بيضيف تعقيد من غير فايدة.' },
      { type: 'p', text: 'وآخر نقطة مهمة: <code>express.json</code> و<code>express.urlencoded</code> في Express 5 بيفكّوا ضغط brotli (<code>br</code>) في الأجسام الداخلة، مش gzip وdeflate بس. ده بيفرق لو عميل بيبعت أجسام مضغوطة. الأجسام المضغوطة بتوفر شبكة، بس خد بالك من حد الحجم، لأن الحجم بعد الفك ممكن يبقى أكبر بكتير من اللي اتبعت.' },
      { type: 'run', code: 'curl -s -o /dev/null -w "بدون ضغط: %{size_download} بايت في %{time_total}s\\n" http://localhost:3000/api/articles\ncurl -s -o /dev/null -H "Accept-Encoding: gzip" -w "بضغط: %{size_download} بايت في %{time_total}s\\n" http://localhost:3000/api/articles' },
      { type: 'check', items: [
        'الرد المضغوط أصغر من غير المضغوط بنسبة واضحة.',
        'الملفات الثابتة بترجع رأس <code>Cache-Control</code> بمدة.',
        'الردود المحمية بترجع <code>no-store</code>.',
        'عندك رقم قبل ورقم بعد، مش إحساس.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو الرد بيطلع <code>304</code> والعميل بيقول البيانات قديمة، يبقى <code>max-age</code> طويل على رد بيتغير. الكاش بيخلي العميل يشوف نسخة قديمة، وده مش خطأ في السيرفر.' },
      { type: 'cheer', text: 'بقى ردك أخف، والعميل بياخده أسرع. الحاجات دي بتتنسى في المشاريع الحقيقية وبتفرق كتير.' },
    ],
    exercise: {
      title: 'تمرين الدرس',
      intro: 'قيس وحسّن.',
      steps: [
        'قيس حجم الرد قبل الضغط.',
        'ركّب <code>compression</code> وقيس تاني بنفس الأمر.',
        'ضيف <code>Cache-Control</code> للملفات الثابتة.',
        'ضيف <code>no-store</code> للمسار المحمي.',
      ],
      hint: 'لو الرد مش مضغوط، اتأكد إنك بعت <code>Accept-Encoding</code>، وإن الرد أكبر من <code>threshold</code>.',
    },
    next: { title: 'مشروع 1: API مقالات (CRUD)', state: 'open' },
  },

  'express-33': {
    id: 'express-33',
    kicker: 'Express · الدرس 33',
    title: 'مشروع 1: API مقالات (CRUD)',
    lead: 'أول مشروع كامل: قايمة وإضافة وتعديل وحذف على مورد واحد، بكل التفاصيل الصح.',
    minutes: 16,
    starterCode: `// مشروع 1
// routes/articles.routes.js
// controllers/articles.controller.js
// services/articles.service.js

// TODO: ابنِ الخمس مسارات
`,
    blocks: [
      { type: 'p', text: 'المشروع ده بيجمع اللي اتعلمته في الأبواب الأربعة الأولى: راوتر، كونترولر، خدمة، تحقق، وردود بأكواد صح. المورد مقال فيه <code>id</code> و<code>title</code> و<code>body</code> و<code>createdAt</code>. التخزين في الذاكرة، واللي جاي بعد القسم ده هيحل ده بقاعدة بيانات.' },
      { type: 'code', code: `// services/articles.service.js
const articles = [];
let nextId = 1;

export const list = () => articles;
export const count = () => articles.length;

export function getById(id) {
  const found = articles.find((a) => a.id === id);
  if (!found) throw new ApiError(404, "NOT_FOUND", "المقال مش موجود");
  return found;
}

export function create({ title, body }) {
  const article = { id: nextId++, title, body, createdAt: new Date().toISOString() };
  articles.push(article);
  return article;
}

export function update(id, patch) {
  const article = getById(id);
  Object.assign(article, patch);
  return article;
}

export function remove(id) {
  const index = articles.findIndex((a) => a.id === id);
  if (index === -1) throw new ApiError(404, "NOT_FOUND", "المقال مش موجود");
  articles.splice(index, 1);
}

export function reset() {
  articles.length = 0;
  nextId = 1;
}`, caption: 'الخدمة: كل التعامل مع البيانات' },
      { type: 'code', code: `// routes/articles.routes.js
const router = Router();

router.get("/", listArticles);
router.post("/", createArticle);
router.get("/:id", getArticle);
router.patch("/:id", updateArticle);
router.delete("/:id", deleteArticle);

export default router;

// app.js
app.use("/api/articles", articlesRouter);`, caption: 'خمس مسارات بسطور واضحة' },
      { type: 'p', text: 'لاحظ إن <code>update</code> بتستخدم <code>Object.assign</code> على الكائن الموجود. ده تعديل جزئي: الحقول اللي بعتها بس بتتغير، والباقي بيفضل زي ما هو. لو ده <code>PUT</code> كان المفروض تستبدل الكائن كله. الفرق بين الأفعال بيتطبق في الخدمة مش في المسار بس.' },
      { type: 'p', text: 'دالة <code>reset</code> مش زينة. الاختبارات في الدرس 35 محتاجة تبدأ من حالة نظيفة كل مرة، ولو مفيش دالة تصفّر البيانات، الاختبارات هتشتغل على بقايا بعضها. في مشروع بقاعدة بيانات، الدالة دي بتتنفذ كحذف للجدول قبل كل اختبار.' },
      { type: 'list', items: [
        '<code>GET /api/articles</code> مع ترقيم و<code>meta</code>.',
        '<code>POST</code> بيرجع <code>201</code> و<code>Location</code>.',
        '<code>PATCH</code> بيعدّل جزئيًا وبيرجع المورد بعد التعديل.',
        '<code>DELETE</code> بيرجع <code>204</code>، ولو مش موجود <code>404</code>.',
        '<code>GET /:id</code> بترجّع <code>404</code> من الخدمة لو مش موجود.',
      ] },
      { type: 'p', text: 'قبل ما تعتبر المشروع خلص، جرّب السلسلة كاملة بالترتيب: أضف، اقرا، عدّل، احذف، اقرا تاني. الحالة الأخيرة هي اللي بتكشف لو الحذف شغال فعلًا. الطلبات دي بتتكتب مرة واحدة في ملف وتشتغل بعد كل تعديل، وده أرخص اختبار قبول عندك.' },
      { type: 'run', code: 'curl -s -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d "{\\"title\\":\\"أول مقال\\",\\"body\\":\\"نص طويل كفاية\\"}" | jq ".data"\ncurl -s http://localhost:3000/api/articles/1 | jq ".data.title"\ncurl -s -X PATCH http://localhost:3000/api/articles/1 -H "Content-Type: application/json" -d "{\\"title\\":\\"عنوان معدّل\\"}" | jq ".data"\ncurl -s -o /dev/null -w "%{http_code}\\n" -X DELETE http://localhost:3000/api/articles/1\ncurl -s -o /dev/null -w "%{http_code}\\n" http://localhost:3000/api/articles/1' },
      { type: 'check', items: [
        'الخمس عمليات شغالة على نفس المورد.',
        'التعديل الجزئي مش بيمسح باقي الحقول.',
        'الحذف بيرجع <code>204</code>، والقراءة بعده <code>404</code>.',
        'كل الردود بنفس الشكل: <code>data</code> للنجاح و<code>error</code> للفشل.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو التعديل بيمسح الحقول اللي مش مبعوتة، يبقى بتستبدل الكائن بدل ما تعدّل. استخدم <code>Object.assign(article, patch)</code> أو <code>{ ...article, ...patch }</code>.' },
      { type: 'cheer', text: 'خلصت أول مشروع كامل: CRUD حقيقي بأكواد صح وشكل موحّد. ده اللي هتبنيه في كل مشروع جاي.' },
    ],
    exercise: {
      title: 'المشروع',
      intro: 'ابنِ المورد كامل.',
      steps: [
        'اعمل الخدمة بخمس دوال و<code>reset</code>.',
        'اعمل الكونترولر لكل دالة.',
        'اعمل الراوتر وركّبه على <code>/api/articles</code>.',
        'جرّب السلسلة الكاملة بـ curl من الإضافة للحذف.',
      ],
      hint: 'لو <code>PATCH</code> بيرجع 404 لكل حاجة، اتأكد إنك بتحوّل <code>req.params.id</code> لرقم قبل البحث.',
    },
    next: { title: 'مشروع 2: تسجيل دخول كامل', state: 'open' },
  },

  'express-34': {
    id: 'express-34',
    kicker: 'Express · الدرس 34',
    title: 'مشروع 2: تسجيل دخول كامل',
    lead: 'تسجيل، دخول، ومسار محمي بيرجّع صاحب التوكن. الحلقة كاملة.',
    minutes: 16,
    starterCode: `// مشروع 2
// POST /auth/register
// POST /auth/login
// GET  /auth/me

// TODO: اربط التلاتة ببعض
`,
    blocks: [
      { type: 'p', text: 'المشروع ده بيربط دروس المصادقة التلاتة في حلقة واحدة: مستخدم بيسجّل، بيدخل، بياخد توكن، والتوكن بيفتح له مسار محمي. لو الحلقة دي شغالة عندك، أي مشروع فيه حسابات هتقدر تبنيه.' },
      { type: 'code', code: `// routes/auth.routes.js
router.post("/register", register);
router.post("/login", login);
router.get("/me", requireAuth, me);

// controllers/auth.controller.js
export async function me(req, res) {
  const user = users.find((u) => u.id === req.user.sub);
  if (!user) throw new ApiError(404, "NOT_FOUND", "المستخدم مش موجود");
  res.json({ data: { id: user.id, email: user.email, role: user.role } });
}`, caption: 'مسار محمي بيرجّع صاحب التوكن' },
      { type: 'p', text: 'لاحظ إن <code>/me</code> بتقرا المستخدم من <code>req.user.sub</code> مش من <code>req.params</code> ولا <code>req.body</code>. السبب إن ده المسار اللي بيقول لك مين انت حسب التوكن. لو خليت المستخدم يحدد المعرّف بنفسه، أي حد يقدر يقرا بيانات أي حد بمجرد تغيير رقم.' },
      { type: 'p', text: 'المستخدم اللي بيرجع من <code>/me</code> مفيهوش <code>passwordHash</code>. اعمل دالة <code>toPublicUser</code> بترجّع الحقول الآمنة، واستخدمها في كل مسار بيرجّع مستخدم. لما تضيف حقل جديد للمستخدم بعدين، هتقدر تقرر تدخّله للرد العام ولا لأ في مكان واحد.' },
      { type: 'list', items: [
        'التسجيل بيرفض البريد المكرر بـ <code>409</code>.',
        'الدخول بيرفض بـ <code>401</code> برسالة واحدة للحالتين.',
        'التوكن فيه <code>sub</code> و<code>role</code> و<code>exp</code>.',
        '<code>/me</code> محمي وبيقرا من التوكن بس.',
        'كل الردود بتمر من نفس شكل الأخطاء.',
      ] },
      { type: 'p', text: 'في مشروع حقيقي، المفتاح السري بيتغير بين البيئات، والتوكنات اللي اتعملت في التطوير مش صالحة في الإنتاج. وده سلوك مطلوب: لو حد عنده توكن تطوير، مش هيفتح بيه الإنتاج. الإعداد ده جاي من <code>config/env.js</code>، مش مكتوب في الكود.' },
      { type: 'p', text: 'اختبر الحلقة كاملة بالترتيب: سجّل، ادخل، خد التوكن، اطلب <code>/me</code>، ثم جرّب <code>/me</code> من غير توكن. لو التلاتة الأخيرة شغالين صح، المصادقة عندك سليمة، وأي مسار تحميه بعد كده هيشتغل بنفس المنطق.' },
      { type: 'run', code: 'curl -s -X POST http://localhost:3000/auth/register -H "Content-Type: application/json" -d "{\\"email\\":\\"x@y.com\\",\\"password\\":\\"12345678\\"}" | jq\nTOKEN=$(curl -s -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\\"email\\":\\"x@y.com\\",\\"password\\":\\"12345678\\"}" | jq -r ".data.token")\ncurl -s http://localhost:3000/auth/me -H "Authorization: Bearer $TOKEN" | jq\ncurl -s -o /dev/null -w "%{http_code}\\n" http://localhost:3000/auth/me' },
      { type: 'check', items: [
        'الحلقة كاملة شغالة من التسجيل لـ <code>/me</code>.',
        '<code>/me</code> من غير توكن بيرجع <code>401</code>.',
        'أي رد فيه مستخدم مفيهوش <code>passwordHash</code>.',
        'التوكن بيعمل انتهاء بعد المدة المحددة.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو <code>/me</code> بيرجع <code>404</code> مع توكن صالح، يبقى <code>sub</code> في التوكن نص والمقارنة بتحصل مع رقم. حوّل قبل المقارنة أو خزّن النوع نفسه في الاتنين.' },
      { type: 'cheer', text: 'بقى عندك مصادقة كاملة: تسجيل، دخول، ومسار محمي. ده نص أي مشروع حقيقي.' },
    ],
    exercise: {
      title: 'المشروع',
      intro: 'كمّل الحلقة.',
      steps: [
        'اربط المسارات التلاتة بالكونترولرز.',
        'اعمل <code>toPublicUser</code> واستخدمها في كل رد.',
        'حمي مسار إضافة مقال بـ <code>requireAuth</code>.',
        'اختبر الحلقة كاملة بـ curl وسجّل كل كود.',
      ],
      hint: 'لو التوكن بيرجع <code>undefined</code>، اطبع رد الدخول كامل وشوف شكل <code>data</code>. غالبًا المفتاح اسمه مختلف.',
    },
    next: { title: 'مشروع 3: API باختبارات', state: 'open' },
  },

  'express-35': {
    id: 'express-35',
    kicker: 'Express · الدرس 35',
    title: 'مشروع 3: API باختبارات',
    lead: 'نفس الـ API، بس هذه المرة كل مسار ليه اختبار بيثبت إنه شغال.',
    minutes: 15,
    starterCode: `// tests/
// articles.test.js
// auth.test.js

// TODO: غطّي المسارات
`,
    blocks: [
      { type: 'p', text: 'المشروع ده مش API جديد، هو نفس الـ API ومعاه اختبارات. الفايدة إنك تتعلم الشكل اللي بيتكتب بيه الاختبار في مشروع حقيقي: ملف لكل مورد، اختبار لكل حالة، وحالة معروفة قبل كل اختبار.' },
      { type: 'code', code: `import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../src/app.js";
import { reset } from "../src/services/articles.service.js";

beforeEach(() => reset());

test("إضافة مقال ثم قراءته", async () => {
  const created = await request(app)
    .post("/api/articles")
    .send({ title: "عنوان", body: "نص طويل كفاية" })
    .expect(201);

  const id = created.body.data.id;
  const found = await request(app).get("/api/articles/" + id).expect(200);
  assert.equal(found.body.data.title, "عنوان");
});`, caption: 'اختبار بيمشي على السلسلة' },
      { type: 'p', text: 'لاحظ <code>beforeEach(() => reset())</code>: كل اختبار بيبدأ من صفر مقالات. من غير السطر ده، اختبار بيضيف مقال بيأثر على اختبار بيعدّ المقالات، والنتيجة بتتغير حسب الترتيب. الاختبارات اللي بتعتمد على بعضها بتفشل في أسوأ وقت: لما تكون مستعجل.' },
      { type: 'p', text: 'للمسارات المحمية، محتاج توكن. أسهل طريقة داخل الاختبار: سجّل مستخدم وادخل، وخد التوكن، واستخدمه في الطلبات اللي بعده. ده بيغطي مسار التسجيل والدخول كمان، ومش محتاج تعرف تفاصيل التوقيع.' },
      { type: 'list', items: [
        'اختبار لكل مسار: نجاح + فشل واحد على الأقل.',
        'اختبر الجسم مش الكود بس: <code>res.body.data.title</code>.',
        'اختبر المسارات المحمية بتوكن ومن غيره.',
        'اختبار الحذف لازم يتأكد إن القراءة بعده بترجع <code>404</code>.',
      ] },
      { type: 'p', text: 'فيه حاجة بتحصل في المشاريع الحقيقية: الاختبار بيفشل بعد تعديل صغير، وانت مش فاهم ليه. غالبًا الاختبار بيعتمد على تفصيلة مش مهمة، زي صيغة تاريخ أو ترتيب حقول. اختبر الحاجات اللي بتفرق فعلًا: الكود، والحقول المهمة، ووجود الخطأ. الاختبار الهش بيتشال بعد شهر.' },
      { type: 'p', text: 'فيه حاجة مش محتاجة اختبار: الكود اللي مش بتاعك. مش هتختبر إن <code>bcrypt</code> بيجزّئ صح ولا إن <code>express.json</code> بيحلل JSON. اختبر الحد اللي انت كتبته: هل مسارك بيرفض الطلب الغلط، وبيحمي المسار المحمي، وبيرجع الشكل اللي وعدت بيه.' },
      { type: 'p', text: 'ولما تبقى الاختبارات كتير، <code>node --test</code> بيشغّلهم بالتوازي، وده بيكشف مشكلة تانية: اختبارات بتشتغل على نفس الذاكرة. لو لقيت فشل عشوائي، شغّلهم بأمر <code>node --test --test-concurrency=1</code> وقارن. لو الفشل اختفى، يبقى العزل ناقص.' },
      { type: 'run', code: 'npm test\nnode --test --test-concurrency=1' },
      { type: 'check', items: [
        'كل مسار عنده اختبار واحد على الأقل.',
        'الاختبارات بتشغّل بنفس النتيجة مرتين متتاليتين.',
        'اختبار المسار المحمي بيغطي الحالتين.',
        'مفيش اختبار بيعتمد على اختبار تاني في الترتيب.',
      ] },
      { type: 'tip', label: 'خطأ شائع', text: 'لو الاختبارات بتفشل لما تشتغل مع بعض وبتنجح لوحدها، يبقى البيانات مشتركة. ضيف <code>reset</code> في <code>beforeEach</code> مش في أول الملف بس.' },
      { type: 'cheer', text: 'بقى الـ API متغطي باختبارات. أي تعديل بعد كده بتعرف في ثانية لو كسرت حاجة.' },
    ],
    exercise: {
      title: 'المشروع',
      intro: 'غطّي المشروع كله.',
      steps: [
        'اعمل <code>tests/articles.test.js</code> لكل مسار.',
        'اعمل <code>tests/auth.test.js</code> للتسجيل والدخول.',
        'ضيف <code>beforeEach</code> بيصفّر البيانات.',
        'شغّل الاختبارات مرتين وتأكد إن النتيجة ثابتة.',
      ],
      hint: 'لو <code>reset</code> مش موجودة في الخدمة، ضيفها. الاختبار من غير حالة نظيفة مش اختبار، هو تخمين.',
    },
    next: { title: 'مشروع 4: التجهيز للتشغيل', state: 'open' },
  },

  'express-36': {
    id: 'express-36',
    kicker: 'Express · الدرس 36',
    title: 'مشروع 4: التجهيز للتشغيل',
    lead: 'الفرق بين مشروع شغال على جهازك وخدمة بتشتغل فعلًا: الإعدادات والإيقاف والمراقبة.',
    minutes: 15,
    starterCode: `// server.js
// 1) health check
// 2) إيقاف نظيف على SIGTERM
// 3) إعدادات من البيئة

// TODO: جهّز السيرفر للتشغيل
`,
    blocks: [
      { type: 'p', text: 'السيرفر في الإنتاج بيتشغّل ويتوقف من غيرك. بيتشغّل بعد نشر، وبيتوقف لما تنشر نسخة جديدة. لو الإيقاف مش نظيف، الطلبات اللي في النص بتتقطع، والمستخدمين بيشوفوا أخطاء في كل نشر. السطور اللي هتكتبها هنا هي الفرق.' },
      { type: 'p', text: 'أول حاجة: <code>health</code> endpoint بسيط بيرد <code>200</code> بسرعة. منصات النشر بتستخدمه تعرف إن النسخة بقت جاهزة، ولو مردّش في وقت محدد بتعتبر التشغيل فاشل وترجع النسخة القديمة. خليه خفيف: من غير قاعدة بيانات ومن غير أي شغل تقيل.' },
      { type: 'code', code: `import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.port, (error) => {
  if (error) {
    console.error("فشل التشغيل:", error.code || error.message);
    process.exitCode = 1;
    return;
  }
  console.log("شغال على " + env.port);
});

function shutdown(signal) {
  console.log("استقبلت", signal, "- بقفل السيرفر");
  server.close(() => {
    console.log("اتقفل بنظافة");
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));`, caption: 'تشغيل وإيقاف نظيف' },
      { type: 'p', text: '<code>server.close</code> بيوقف استقبال طلبات جديدة، وبيستنى الطلبات اللي شغالة تخلص. لو حاجة علّقت، السيرفر مش هيقفل أبدًا. عشان كده فيه مؤقت بيقفل بالقوة بعد 10 ثواني، و<code>unref()</code> بتخلي المؤقت نفسه ميمنعش الخروج. الرقم ده قرار: أكبر من أطول طلب متوقع.' },
      { type: 'list', items: [
        'الإعدادات كلها من البيئة، ومفيش سر في الكود.',
        '<code>NODE_ENV=production</code> بيخلي المكتبات تخفف التفاصيل اللي بتطبعها.',
        '<code>trust proxy</code> لو السيرفر ورا بروكسي أو منصة نشر.',
        'أخطاء <code>unhandledRejection</code> تتسجل، وإلا العملية بتقع من غير أثر.',
      ] },
      { type: 'p', text: 'فيه خطأ شائع في النشر: السيرفر بيشتغل بـ <code>nodemon</code> أو <code>--watch</code>. في الإنتاج ده معناه إن أي تغيير في ملف بيعيد التشغيل، وسيرفرك بيقطع الطلبات من غير سبب. سكربت <code>start</code> لازم يكون <code>node src/server.js</code> بس.' },
      { type: 'p', text: 'وآخر حاجة: متسجّلش <code>console.log</code> في كل مكان وتعتبره مراقبة. في الإنتاج محتاج تعرف معدل الأخطاء وزمن الرد، وده بيجي من السجلات اللي عملتها في الدرس 31. خدمة بتشتغل من غير سجلات هي خدمة بتشتغل بالحظ.' },
      { type: 'run', code: 'NODE_ENV=production npm start\ncurl -s http://localhost:3000/health | jq\n# وبعدها ابعته إشارة إيقاف وشوف السجل\nkill -TERM $(pgrep -f "node src/server.js")' },
      { type: 'check', items: [
        '<code>/health</code> بيرد بسرعة ومن غير أي اعتماد خارجي.',
        'السيرفر بيقفل بنظافة على <code>SIGTERM</code> وبيسجل السبب.',
        '<code>start</code> مش فيه <code>--watch</code> ولا <code>nodemon</code>.',
        'مفيش سر مكتوب في الكود، وكل الإعدادات من البيئة.',
      ] },
      { type: 'tip', label: 'ملاحظة', text: 'لو المنصة بتقفل السيرفر بعد 30 ثانية والطلبات عندك بتاخد أطول، الإيقاف النظيف مش هيكفي. قلل زمن الطلبات أو زوّد المهلة في إعدادات المنصة.' },
      { type: 'cheer', text: 'خلصت قسم Express كامل: 9 أبواب و36 درس وأربع مشاريع. الـ API بقى جاهز، واللي جاي MongoDB هيخلي البيانات تتحفظ فعلًا.' },
    ],
    exercise: {
      title: 'المشروع',
      intro: 'جهّز للتشغيل.',
      steps: [
        'ضيف <code>/health</code> بيرد بسرعة.',
        'اقرا كل الإعدادات من <code>config/env.js</code>.',
        'ضيف إيقاف نظيف على <code>SIGTERM</code> و<code>SIGINT</code>.',
        'جرّب تشغيل بإنتاجية وأرسل إشارة إيقاف وشوف السجل.',
      ],
      hint: 'لو الإيقاف بياخد وقت طويل، فيه اتصالات مفتوحة مش بتتقفل. راجع أي stream أو اتصال خارجي سايبه مفتوح.',
    },
    next: { title: 'القسم التالي: MongoDB', state: 'soon' },
  },
};
