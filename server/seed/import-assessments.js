// استيراد التقييمات الأسبوعية من seed/assessments/<grade>/<term>/week-NN.assessment.json
// آمن للتشغيل أكتر من مرة: upsert بمفتاح (grade + term + week)، والحذف محصور في نفس الصف والترم
// الاستخدام: node server/seed/import-assessments.js [grade] [term]
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import Assessment from '../src/models/Assessment.js';

const base = path.join(path.dirname(fileURLToPath(import.meta.url)), 'assessments');
const onlyGrade = process.argv[2] || '';
const onlyTerm = process.argv[3] ? Number(process.argv[3]) : null;

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  let total = 0;
  const grades = fs.existsSync(base) ? fs.readdirSync(base).filter((d) => fs.statSync(path.join(base, d)).isDirectory()).sort() : [];
  for (const grade of grades) {
    if (onlyGrade && grade !== onlyGrade) continue;
    const terms = fs.readdirSync(path.join(base, grade)).filter((d) => fs.statSync(path.join(base, grade, d)).isDirectory()).sort();
    for (const termDir of terms) {
      const term = Number(termDir.replace(/\D/g, ''));
      if (!term) continue;
      if (onlyTerm && term !== onlyTerm) continue;
      const root = path.join(base, grade, termDir);
      const files = fs.readdirSync(root).filter((f) => /^week-\d+\.assessment\.json$/.test(f)).sort();
      const weeks = [];
      for (const f of files) {
        const d = JSON.parse(fs.readFileSync(path.join(root, f), 'utf-8'));
        const week = Number(d.week);
        if (!week) { console.warn(`! ملف من غير رقم أسبوع: ${grade}/${termDir}/${f}`); continue; }
        weeks.push(week);
        const questions = (d.questions || []).map((q) => ({
          qid: q.id, number: q.number || '', section: q.section, type: q.type, unit: q.unit ?? null,
          lesson: q.lesson || '', level: q.level || '', prompt: q.prompt, options: q.options || [],
          correctIndex: q.correctIndex ?? null, explanation: q.explanation || '',
          marks: q.marks || 0, modelAnswer: q.modelAnswer || '', officialRef: q.officialRef || '',
        }));
        await Assessment.findOneAndUpdate(
          { grade: d.grade || grade, term: Number(d.term) || term, week },
          {
            grade: d.grade || grade, term: Number(d.term) || term, week,
            title: d.weekTitle || `الأسبوع ${week}`, kind: d.kind || '', reviewStatus: d.reviewStatus || '',
            note: d.note || '', sections: d.sections || [], questions, stats: d.stats || {},
            officialSource: d.officialSource || {}, textbook: d.textbook || {},
          },
          { upsert: true }
        );
        total += questions.length;
      }
      // الحذف محصور في نفس الصف والترم: أي أسبوع اتشال من الملفات بيتشال من القاعدة
      const removed = await Assessment.deleteMany({ grade, term, week: { $nin: weeks } });
      console.log(`✓ ${grade} ترم ${term}: ${weeks.length} أسبوعاً (حُذف ${removed.deletedCount})`);
    }
  }
  console.log(`تم: ${total} سؤالاً في التقييمات`);
  await mongoose.disconnect();
}
run().catch((e) => { console.error(e); process.exit(1); });
