import { Router } from 'express';
import Assessment from '../models/Assessment.js';
import { authOptional } from '../middleware/auth.js';

const router = Router();
const OBJECTIVE = ['tf', 'mcq'];
const termNum = (v) => Number(String(v).replace(/\D/g, ''));

const cache = (res, seconds = 300) => {
  res.set('Cache-Control', `public, max-age=0, s-maxage=${seconds}, stale-while-revalidate=${seconds * 2}`);
};

// تصحيح سؤال موضوعي واحد
function gradeOne(q, choice) {
  const correct = choice === q.correctIndex;
  return { correct, correctIndex: q.correctIndex, explanation: q.explanation || '' };
}

// قائمة الأسابيع لصف وترم
router.get('/:stageSlug/:term', authOptional, async (req, res, next) => {
  try {
    const term = termNum(req.params.term);
    const weeks = await Assessment.find({ grade: req.params.stageSlug, term })
      .select('week title stats questions.type')
      .sort({ week: 1 })
      .lean();
    cache(res, 600);
    res.json({
      grade: req.params.stageSlug,
      term,
      weeks: weeks.map((w) => ({
        week: w.week,
        title: w.title,
        total: w.questions.length,
        objective: w.questions.filter((q) => OBJECTIVE.includes(q.type)).length,
        essay: w.questions.filter((q) => q.type === 'essay').length,
        marks: w.stats?.marks ?? 0,
      })),
    });
  } catch (e) { next(e); }
});

// أسئلة أسبوع واحد — من غير إجابات ولا شرح
router.get('/:stageSlug/:term/week/:n', authOptional, async (req, res, next) => {
  try {
    const term = termNum(req.params.term);
    const week = Number(req.params.n);
    const a = await Assessment.findOne({ grade: req.params.stageSlug, term, week }).lean();
    if (!a) return res.status(404).json({ message: 'التقييم غير موجود' });
    cache(res, 300);
    res.json({
      grade: a.grade, term: a.term, week: a.week, title: a.title,
      sections: a.sections,
      questions: a.questions.map((q) => ({
        id: q.qid, number: q.number, section: q.section, type: q.type, prompt: q.prompt,
        options: q.options, marks: q.type === 'essay' ? q.marks : undefined,
      })),
    });
  } catch (e) { next(e); }
});

// تصحيح فوري لسؤال
router.post('/:stageSlug/:term/week/:n/check', async (req, res, next) => {
  try {
    const { id, choice } = req.body || {};
    if (typeof id !== 'string' || !Number.isInteger(choice)) return res.status(400).json({ message: 'بيانات غير صالحة' });
    const a = await Assessment.findOne({ grade: req.params.stageSlug, term: termNum(req.params.term), week: Number(req.params.n) }).lean();
    if (!a) return res.status(404).json({ message: 'التقييم غير موجود' });
    const q = a.questions.find((x) => x.qid === id && OBJECTIVE.includes(x.type));
    if (!q) return res.status(404).json({ message: 'السؤال غير موجود' });
    res.json(gradeOne(q, choice));
  } catch (e) { next(e); }
});

// الإجابة النموذجية لسؤال مقالي
router.post('/:stageSlug/:term/week/:n/reveal', async (req, res, next) => {
  try {
    const { id } = req.body || {};
    if (typeof id !== 'string') return res.status(400).json({ message: 'بيانات غير صالحة' });
    const a = await Assessment.findOne({ grade: req.params.stageSlug, term: termNum(req.params.term), week: Number(req.params.n) }).lean();
    if (!a) return res.status(404).json({ message: 'التقييم غير موجود' });
    const q = a.questions.find((x) => x.qid === id && x.type === 'essay');
    if (!q) return res.status(404).json({ message: 'السؤال غير موجود' });
    res.json({ modelAnswer: q.modelAnswer, marks: q.marks, ref: q.officialRef || '' });
  } catch (e) { next(e); }
});

// حساب النتيجة: الموضوعي بس، والمقالي بيتقال صريح إنه برّه النسبة
router.post('/:stageSlug/:term/week/:n/finish', async (req, res, next) => {
  try {
    const answers = Array.isArray(req.body?.answers) ? req.body.answers.slice(0, 200) : null;
    if (!answers) return res.status(400).json({ message: 'بيانات غير صالحة' });
    const a = await Assessment.findOne({ grade: req.params.stageSlug, term: termNum(req.params.term), week: Number(req.params.n) }).lean();
    if (!a) return res.status(404).json({ message: 'التقييم غير موجود' });
    const objective = a.questions.filter((q) => OBJECTIVE.includes(q.type));
    const chosen = new Map(answers.filter((x) => x && typeof x.id === 'string').map((x) => [x.id, x.choice]));
    const wrongIds = [];
    let correct = 0;
    for (const q of objective) (chosen.get(q.qid) === q.correctIndex ? correct++ : wrongIds.push(q.qid));
    const total = objective.length;
    res.json({
      correct, total,
      percent: total ? Math.round((correct / total) * 100) : 0,
      wrongIds,
      essayCount: a.questions.filter((q) => q.type === 'essay').length,
      marks: a.stats?.marks ?? 0,
    });
  } catch (e) { next(e); }
});

export default router;
