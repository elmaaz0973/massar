// تصحيح ترم وحدات الصف الأول: 1–7 ترم أول، 8–13 ترم ثاني (مطابق لخريطة المنهج)
// يُشغَّل مرة واحدة من خط البناء، وما يمسّش أي مرحلة تانية.
import 'dotenv/config';
import mongoose from 'mongoose';
import Stage from '../src/models/Stage.js';
import Unit from '../src/models/Unit.js';

const SPLIT = { 1: [1, 2, 3, 4, 5, 6, 7], 2: [8, 9, 10, 11, 12, 13] };

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const stage = await Stage.findOne({ slug: 'grade-1' }).lean();
  if (!stage) { console.error('! مرحلة grade-1 غير موجودة'); process.exit(1); }
  let changed = 0;
  for (const [term, numbers] of Object.entries(SPLIT)) {
    const res = await Unit.updateMany(
      { stage: stage._id, number: { $in: numbers }, term: { $ne: Number(term) } },
      { $set: { term: Number(term) } }
    );
    changed += res.modifiedCount;
    console.log(`ترم ${term}: ${numbers.length} وحدة، اتعدّل ${res.modifiedCount}`);
  }
  const all = await Unit.find({ stage: stage._id }).select('number term').sort({ number: 1 }).lean();
  console.log('بعد التصحيح: ' + all.map((u) => `${u.number}:${u.term}`).join(' '));
  console.log(`إجمالي المعدّل: ${changed}`);
  await mongoose.disconnect();
}
run().catch((e) => { console.error(e); process.exit(1); });
