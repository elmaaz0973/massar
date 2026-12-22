// بنية المسار: 8 أقسام بالترتيب.
// قسم HTML كامل: 10 أبواب و43 درس، الفهرس في learn-html-chapters.js والشروح في learn-html-1..4.js.

import { htmlChapters } from './learn-html-chapters.js';
import { htmlBodies1 } from './learn-html-1.js';
import { htmlBodies2 } from './learn-html-2.js';
import { htmlBodies3 } from './learn-html-3.js';
import { htmlBodies4 } from './learn-html-4.js';
import { cssChapters } from './learn-css-chapters.js';
import { cssBodies1 } from './learn-css-1.js';
import { cssBodies2 } from './learn-css-2.js';
import { cssBodies3 } from './learn-css-3.js';
import { cssBodies4 } from './learn-css-4.js';
import { jsChapters } from './learn-js-chapters.js';
import { jsBodies1 } from './learn-js-1.js';
import { jsBodies2 } from './learn-js-2.js';
import { jsBodies3 } from './learn-js-3.js';
import { jsBodies4 } from './learn-js-4.js';
import { reactChapters } from './learn-react-chapters.js';
import { reactBodies1 } from './learn-react-1.js';
import { reactBodies2 } from './learn-react-2.js';
import { reactBodies3 } from './learn-react-3.js';
import { reactBodies4 } from './learn-react-4.js';
import { nodeChapters } from './learn-node-chapters.js';
import { nodeBodies1 } from './learn-node-1.js';
import { nodeBodies2 } from './learn-node-2.js';
import { nodeBodies3 } from './learn-node-3.js';
import { nodeBodies4 } from './learn-node-4.js';
import { nodeBodies5 } from './learn-node-5.js';
import { nodeBodies6 } from './learn-node-6.js';
import { expressChapters } from './learn-express-chapters.js';
import { expressBodies1 } from './learn-express-1.js';
import { expressBodies2 } from './learn-express-2.js';
import { expressBodies3 } from './learn-express-3.js';

export const learnChapters = htmlChapters;

export const learnLessons = learnChapters.flatMap((chapter) => chapter.lessons);

// كل أبواب المسار (HTML وCSS لحد دلوقتي) — صفحة الدرس بتستخدمهم للفهرس والتنقل
export { cssChapters, jsChapters, reactChapters, nodeChapters, expressChapters };

export const allChapters = [...htmlChapters, ...cssChapters, ...jsChapters, ...reactChapters, ...nodeChapters, ...expressChapters];
export const allLessons = allChapters.flatMap((chapter) => chapter.lessons);

export const learnSections = [
  {
    id: 'html',
    order: '01',
    name: 'HTML',
    state: 'open',
    project: null,
    topics: [
      { items: ['Structure، Semantic tags، Forms'] },
    ],
    chapters: learnChapters,
  },
  {
    id: 'css',
    order: '02',
    name: 'CSS',
    state: 'open',
    project: null,
    topics: [
      { items: ['Flexbox، Grid، Responsive، Media Query'] },
    ],
    chapters: cssChapters,
  },
  {
    id: 'javascript',
    order: '03',
    name: 'JavaScript',
    state: 'open',
    project: 'صفحة Portfolio شخصية + To-Do List بـ JS',
    topics: [
      { items: ['Variables، Functions، Arrays، Objects', 'DOM، Events', 'ES6: Arrow Functions، Destructuring، Spread', 'Promises، Async-Await، Fetch API', 'Array Methods: map، filter، reduce'] },
    ],
    chapters: jsChapters,
  },
  {
    id: 'react',
    order: '04',
    name: 'React',
    state: 'open',
    project: 'متجر إلكتروني بسيط، أو موقع أفلام بيعرض بيانات من API مجاني',
    topics: [
      { label: 'الأساسيات', items: ['Components، Props، State، useState، useEffect'] },
      { label: 'المتوسط', items: ['React Router، Forms، Conditional Rendering'] },
      { label: 'المتقدم', items: ['Context API، Custom Hooks، useReducer'] },
      { label: 'الأدوات', items: ['Vite، Tailwind CSS، Axios'] },
    ],
    chapters: reactChapters,
  },
  {
    id: 'node',
    order: '05',
    name: 'Node.js',
    state: 'open',
    project: null,
    topics: [
      { items: ['Modules، File System، NPM'] },
    ],
    chapters: nodeChapters,
  },
  {
    id: 'express',
    order: '06',
    name: 'Express',
    state: 'open',
    project: 'API كامل لموقع مقالات فيه تسجيل دخول وإضافة وتعديل وحذف',
    topics: [
      { items: ['Routing، Middleware، REST API'] },
      { label: 'الأمان', items: ['JWT، bcrypt، Validation، helmet، rate limit'] },
      { label: 'الأدوات', items: ['Postman، dotenv، CORS، nodemon، supertest'] },
    ],
    chapters: expressChapters,
  },
  {
    id: 'mongodb',
    order: '07',
    name: 'MongoDB',
    state: 'soon',
    project: null,
    topics: [
      { items: ['Collections، Documents، CRUD', 'MongoDB Atlas'] },
    ],
    lessons: [
      { title: 'مقدمة في MongoDB', desc: 'الفرق بينها وبين الداتابيز الجدولية.' },
      { title: 'Collections & Documents', desc: 'شكل البيانات جوه MongoDB.' },
      { title: 'إضافة وقراءة البيانات', desc: 'insert، find من الـ shell.' },
      { title: 'تعديل وحذف البيانات', desc: 'update، delete.' },
      { title: 'MongoDB Atlas', desc: 'تعمل cluster على السحابة وتربطه بمشروعك.' },
    ],
  },
  {
    id: 'mongoose',
    order: '08',
    name: 'Mongoose',
    state: 'soon',
    project: 'ربط الـ API بالداتابيز',
    topics: [
      { items: ['Schemas، Models، Relations'] },
    ],
    lessons: [
      { title: 'مقدمة في Mongoose', desc: 'ليه بنستخدم ODM فوق MongoDB.' },
      { title: 'الـ Schema', desc: 'تعرّف شكل البيانات وشروطها.' },
      { title: 'الـ Models', desc: 'تتعامل مع الـ collection من الكود.' },
      { title: 'الـ Relations', desc: 'تربط المستندات ببعض وpopulate.' },
      { title: 'تطبيق: ربط الـ API بالداتابيز', desc: 'توصّل Express بـ MongoDB عن طريق Mongoose.' },
    ],
  },
]

export const learnLessonBodies = {
  ...htmlBodies1,
  ...htmlBodies2,
  ...htmlBodies3,
  ...htmlBodies4,
  ...cssBodies1,
  ...cssBodies2,
  ...cssBodies3,
  ...cssBodies4,
  ...jsBodies1,
  ...jsBodies2,
  ...jsBodies3,
  ...jsBodies4,
  ...reactBodies1,
  ...reactBodies2,
  ...reactBodies3,
  ...reactBodies4,
  ...nodeBodies1,
  ...nodeBodies2,
  ...nodeBodies3,
  ...nodeBodies4,
  ...nodeBodies5,
  ...nodeBodies6,
  ...expressBodies1,
  ...expressBodies2,
  ...expressBodies3,
};
