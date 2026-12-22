// استيراد بنك الأسئلة من seed/bank/<stage-slug>/<term>/*.bank.json إلى MongoDB
// بيلف على كل مجلدات المراحل والترمات، والحذف محصور في نفس (المرحلة + الترم + الوحدة)
// الاستخدام:  npm run import:bank      (يضيف/يحدّث بالـ id ويحذف الأسئلة التي أُزيلت من الملف)
// شغّل npm run check:bank أولاً. الأسئلة تُخزَّن في القاعدة فقط ولا تُقدَّم كملفات عامة.
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import BankQuestion from '../src/models/BankQuestion.js';

const base = path.join(path.dirname(fileURLToPath(import.meta.url)), 'bank');
// اختياري: استيراد صف وترم واحدين بس (بيستخدمه خط البناء عشان ما يعيدش استيراد البنوك الأربعة كلها)
const onlyGrade = process.argv[2] || '';
const onlyTerm = process.argv[3] ? Number(process.argv[3]) : null;

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const gradeDirs = fs.existsSync(base) ? fs.readdirSync(base).filter((d) => fs.statSync(path.join(base, d)).isDirectory()).sort() : [];
  let total = 0;
  for (const grade of gradeDirs) {
    if (onlyGrade && grade !== onlyGrade) continue;
    const termDirs = fs.readdirSync(path.join(base, grade)).filter((d) => fs.statSync(path.join(base, grade, d)).isDirectory()).sort();
    for (const termDir of termDirs) {
      const term = Number(termDir.replace(/\D/g, ''));
      if (!term) { console.warn(`! ترم غير معروف: ${grade}/${termDir}`); continue; }
      if (onlyTerm && term !== onlyTerm) continue;
      const root = path.join(base, grade, termDir);
      for (const f of fs.readdirSync(root).filter((x) => x.endsWith('.bank.json')).sort()) {
        const bank = JSON.parse(fs.readFileSync(path.join(root, f), 'utf-8'));
        const g = bank.grade || grade;
        const t = Number(bank.term) || term;
        const ids = [];
        for (const [i, q] of bank.questions.entries()) {
          ids.push(q.id);
          await BankQuestion.findOneAndUpdate(
            { grade: g, term: t, qid: q.id },
            { qid: q.id, grade: g, term: t, unit: bank.unit, lesson: q.lesson, type: q.type, level: q.level, prompt: q.prompt,
              options: q.options || [], correctIndex: q.correctIndex ?? null, explanation: q.explanation || '',
              marks: q.marks || 0, modelAnswer: q.modelAnswer || '', source: q.source || '', order: i, addedInReview: Boolean(q.addedInReview) },
            { upsert: true }
          );
        }
        // الحذف محصور في نفس المرحلة والترم والوحدة — ما يمسّش وحدة رقمها نفسه في مرحلة تانية
        const removed = await BankQuestion.deleteMany({ grade: g, term: t, unit: bank.unit, qid: { $nin: ids } });
        console.log(`✓ ${g} ترم ${t} الوحدة ${bank.unit}: ${ids.length} سؤالاً (حُذف ${removed.deletedCount})`);
        total += ids.length;
      }
    }
  }
  console.log(`تم: ${total} سؤالاً`);
  await mongoose.disconnect();
}
run().catch((e) => { console.error(e); process.exit(1); });
