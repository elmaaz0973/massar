import { Router } from 'express';
import Stage from '../models/Stage.js';
import Unit from '../models/Unit.js';
import Lesson from '../models/Lesson.js';
import Quiz from '../models/Quiz.js';

const router = Router();

// محتوى القراءة فقط: كاش على حافة Vercel، فالصفحة ما تستناش الدالة في كل زيارة
const cache = (res, seconds = 300) => {
  res.set('Cache-Control', `public, max-age=0, s-maxage=${seconds}, stale-while-revalidate=${seconds * 2}`);
};

// المنصة تضم الصف الأول والثاني فقط (أُزيل الصف الثالث)
const ACTIVE_STAGES = ['grade-1', 'grade-2'];

// قائمة المراحل مع عدد الدروس
router.get('/stages', async (_req, res, next) => {
  try {
    const [stages, counts] = await Promise.all([
      Stage.find({ slug: { $in: ACTIVE_STAGES } }).sort({ order: 1 }).lean(),
      Lesson.aggregate([
        { $group: { _id: '$stage', total: { $sum: 1 }, published: { $sum: { $cond: [{ $eq: ['$status', 'published'] }, 1, 0] } } } },
      ]),
    ]);
    cache(res, 600);
    const byStage = new Map(counts.map((c) => [String(c._id), c]));
    res.json(
      stages.map((s) => ({
        ...s,
        lessonsCount: byStage.get(String(s._id))?.total ?? 0,
        publishedCount: byStage.get(String(s._id))?.published ?? 0,
      }))
    );
  } catch (e) { next(e); }
});

// مرحلة واحدة بوحداتها ودروسها (بدون المحتوى الكامل)
router.get('/stages/:slug', async (req, res, next) => {
  try {
    const stage = ACTIVE_STAGES.includes(req.params.slug) ? await Stage.findOne({ slug: req.params.slug }).lean() : null;
    if (!stage) return res.status(404).json({ message: 'المرحلة غير موجودة' });

    const [units, lessons] = await Promise.all([
      Unit.find({ stage: stage._id }).sort({ term: 1, order: 1 }).lean(),
      Lesson.find({ stage: stage._id }).sort({ order: 1 }).select('-content').lean(),
    ]);

    const lessonsByUnit = new Map();
    for (const l of lessons) {
      const key = String(l.unit);
      if (!lessonsByUnit.has(key)) lessonsByUnit.set(key, []);
      lessonsByUnit.get(key).push(l);
    }

    cache(res, 300);
    res.json({
      stage,
      units: units.map((u) => ({ ...u, lessons: lessonsByUnit.get(String(u._id)) ?? [] })),
    });
  } catch (e) { next(e); }
});

// درس واحد مع الدرس السابق والتالي
router.get('/stages/:stageSlug/lessons/:lessonSlug', async (req, res, next) => {
  try {
    const stage = await Stage.findOne({ slug: req.params.stageSlug }).lean();
    if (!stage) return res.status(404).json({ message: 'المرحلة غير موجودة' });

    const lesson = await Lesson.findOne({ stage: stage._id, slug: req.params.lessonSlug }).lean();
    if (!lesson) return res.status(404).json({ message: 'الدرس غير موجود' });

    // ترتيب الدروس: الوحدة الأول وبعدين الدرس جواها — عشان «الدرس التالي» ما يتنقّلش بين وحدات
    const [unit, unitsAll, stageLessons] = await Promise.all([
      Unit.findById(lesson.unit).lean(),
      Unit.find({ stage: stage._id }).sort({ term: 1, order: 1 }).select('_id').lean(),
      Lesson.find({ stage: stage._id }).select('title slug number unit order').lean(),
    ]);
    const unitPos = new Map(unitsAll.map((u, i) => [String(u._id), i]));
    const ordered = stageLessons.sort((a, b) => {
      const ua = unitPos.get(String(a.unit)) ?? 0;
      const ub = unitPos.get(String(b.unit)) ?? 0;
      return ua - ub || (a.order ?? 0) - (b.order ?? 0);
    });
    const at = ordered.findIndex((l) => String(l._id) === String(lesson._id));
    const prev = at > 0 ? ordered[at - 1] : null;
    const next_ = at >= 0 && at < ordered.length - 1 ? ordered[at + 1] : null;

    // لا نُرسل محتوى المسودات للعامة
    if (lesson.status !== 'published') lesson.content = '';

    const hasQuiz = lesson.status === 'published' && Boolean(await Quiz.exists({ lesson: lesson._id }));

    cache(res, 300);
    res.json({ stage, unit, lesson, prev, next: next_, hasQuiz });
  } catch (e) { next(e); }
});

export default router;
