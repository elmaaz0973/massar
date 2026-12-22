// فحص وقت البناء: كل رابط «الدرس التالي» لازم يشاور على درس موجود فعلاً في نفس القسم
import { learnSections } from '../src/data/learn.js';

const problems = [];
const seen = new Set();
for (const section of learnSections) {
  const chapters = section.chapters || [];
  const lessons = chapters.length ? chapters.flatMap((c) => c.lessons) : section.lessons || [];
  const ids = new Set(lessons.map((l) => l.id));
  for (const lesson of lessons) {
    if (!lesson.id) { if (chapters.length) problems.push(`درس بدون معرّف في ${section.id}`); continue; }
    if (seen.has(lesson.id)) problems.push(`معرّف مكرر: ${lesson.id}`);
    seen.add(lesson.id);
    if (!/^[a-z0-9-]+$/.test(lesson.id)) problems.push(`معرّف غير صالح: ${lesson.id}`);
  }
  // أي درس بيبني رابط للدرس اللي بعده: لازم يكون موجود في نفس القسم
  lessons.forEach((lesson, i) => {
    const next = lessons[i + 1];
    if (next && !ids.has(next.id)) problems.push(`الدرس التالي غير موجود: ${section.id}/${next.id}`);
    if (next && `/learn/mern/${section.id}/${next.id}`.includes('/html/') && section.id !== 'html') {
      problems.push(`رابط تالي ثابت على html: ${section.id}/${next.id}`);
    }
  });
}

if (problems.length) {
  console.error('✗ فحص روابط المسار فشل:');
  for (const p of problems.slice(0, 20)) console.error('  - ' + p);
  process.exit(1);
}
console.log(`✓ فحص روابط المسار: ${seen.size} درس في ${learnSections.length} أقسام`);
